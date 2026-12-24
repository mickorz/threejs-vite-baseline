// T04：模块地图分类 —— 基于直接证据 + 依赖图传播，生成 module-map.json
// 输入：docs/analysis/symbol-index.json、docs/analysis/dependency-graph.json
// 输出：docs/analysis/module-map.json
import fs from "node:fs";

const idx = JSON.parse(fs.readFileSync("docs/analysis/symbol-index.json", "utf8"));
const dep = JSON.parse(fs.readFileSync("docs/analysis/dependency-graph.json", "utf8"));

const ENGINE_LINE_MAX = 3579; // 引擎/业务分界线：顶层符号起始行证据（436 个引擎区符号 < 3579，465 个业务区符号 >= 3579）
const byId = new Map(idx.symbols.map((s) => [s.id, { ...s, module: s.candidateModule, role: s.inferredRole, source: s.candidateModule ? "direct-evidence" : "unknown" }]));

// 引擎区判定：位于引擎行段 + 有 Three.js 信号，或被引擎区符号引用
for (const s of byId.values()) {
  if (s.module) continue;
  if (s.start.line < ENGINE_LINE_MAX) {
    if (s.threeSignals > 0 || /member-alias|new-init|class/.test(s.kind)) {
      s.module = "engine-three";
      s.role = s.role ?? "three-internal";
      s.source = "position+signal";
    } else {
      s.module = "engine-support";
      s.role = s.role ?? "engine-side-utility";
      s.source = "position";
    }
  }
}

// 业务区未识别：按引用者传播（被某业务模块符号引用 → 归为该模块的支撑符号）
const MODULE_BY_ROLE = {
  "audio": "audio", "storage-localstorage": "storage", "network-ranking": "services",
  "ui-dom": "ui", "input": "input", "gameplay-geometry": "gameplay",
  "resource-loading": "loaders", "webgl-renderer": "rendering", "three-math": "engine-three",
  "vite-modulepreload-polyfill": "infra",
};

// 邻接表（to -> froms）
const incoming = new Map();
for (const e of dep.edges) {
  if (!incoming.has(e.to)) incoming.set(e.to, []);
  incoming.get(e.to).push(e.from);
}

for (const s of byId.values()) {
  if (s.module) continue;
  const voters = (incoming.get(s.id) ?? [])
    .map((f) => byId.get(f))
    .filter((f) => f && f.module && f.module !== "engine-support" && f.start.line >= ENGINE_LINE_MAX);
  if (voters.length > 0) {
    const tally = {};
    for (const v of voters) tally[v.module] = (tally[v.module] ?? 0) + 1;
    const best = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
    s.module = best[0];
    s.role = s.role ?? `support-of-${best[0]}`;
    s.source = "reference-propagation";
  }
}

// 仍未分类的业务区符号：按位置 + 字面量类型弱归类
for (const s of byId.values()) {
  if (s.module) continue;
  if (s.start.line >= ENGINE_LINE_MAX) {
    s.module = /^literal|^object|^array/.test(s.kind) ? "config" : "gameplay";
    s.role = s.role ?? (/^literal/.test(s.kind) ? "constant" : "business-logic");
    s.source = "position-fallback";
  }
}

// 汇总
const result = [...byId.values()].map(({ _text, ...rest }) => rest);
const summary = {};
for (const s of result) summary[s.module] = (summary[s.module] ?? 0) + 1;
const bySource = {};
for (const s of result) bySource[s.source] = (bySource[s.source] ?? 0) + 1;

// 高风险/共享符号：被 >= 10 个不同模块符号引用
const shared = [...byId.values()]
  .map((s) => ({ id: s.id, name: s.name, refsIn: s.refsInCount, module: s.module }))
  .sort((a, b) => b.refsIn - a.refsIn)
  .slice(0, 20);

const out = {
  meta: {
    ...idx.meta,
    engineBusinessBoundaryLine: ENGINE_LINE_MAX,
    boundaryEvidence: "顶层符号起始行呈双峰分布：L1/L40 集中 436 个引擎区符号（Three.js 特征命中为主），L3579-L3876 集中 465 个业务区符号（audio/storage/ranking/ui/input 特征全部落在此段），中间行无顶层符号起始（属于巨型声明内部）",
    summary,
    bySource,
  },
  modules: summary,
  sharedHotspots: shared,
  symbols: result,
};

fs.writeFileSync("docs/analysis/module-map.json", JSON.stringify(out, null, 2));
console.log("模块分布:", JSON.stringify(summary));
console.log("分类来源:", JSON.stringify(bySource));
console.log("Top 共享热点:", shared.slice(0, 8).map((s) => `${s.name}(${s.refsIn})`).join(" "));
