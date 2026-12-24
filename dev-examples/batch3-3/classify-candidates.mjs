// T17：剩余候选统一分类 —— A/B/C 迁移批次 + 五种迁移语义
// 输入：symbol-index / dependency-graph / module-map（依赖图 4206 边，含 read/write）
// 输出：docs/analysis/candidate-classification-3.3.json + 控制台摘要
// 语义定义（评审 T17）：
//   Immutable    真正不可变（字面量，绑定无 write；object/array 引用稳定，属性修改合法不影响迁移）
//   PureFunction 无外部可变状态依赖的函数（闭包全部指向 Immutable/PureFunction）
//   OwnedState   绑定被重赋值且读写方集中于单一功能域（与所有者一起系统级迁移）
//   SharedState  绑定被重赋值且读写方跨多个功能域（禁迁）
//   SideEffect   顶层执行语句（IIFE 等），初始化顺序敏感，不迁
import fs from "node:fs";

const idx = JSON.parse(fs.readFileSync("docs/analysis/symbol-index.json", "utf8"));
const dep = JSON.parse(fs.readFileSync("docs/analysis/dependency-graph.json", "utf8"));
const mm = JSON.parse(fs.readFileSync("docs/analysis/module-map.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("docs/migration/migration-manifest.json", "utf8"));

const byId = new Map(idx.symbols.map((s) => [s.id, s]));
const MIGRATED = new Set(manifest.modules.flatMap((m) => m.symbols.map((s) => s.name)));
const ENGINE_LINE = 3579;

const outEdges = new Map(), inEdges = new Map(), writers = new Map();
for (const e of dep.edges) {
  (outEdges.get(e.from) ?? outEdges.set(e.from, []).get(e.from)).push(e);
  (inEdges.get(e.to) ?? inEdges.set(e.to, []).get(e.to)).push(e);
  if (e.kind === "write") (writers.get(e.to) ?? writers.set(e.to, []).get(e.to)).push(e.from);
}

// 候选全集：全部未迁符号（含引擎区——引擎区参与语义判定以保证闭包传播正确，但批次标签仅业务区）
const candidates = mm.symbols.filter((s) => !MIGRATED.has(s.name));
const candById = new Map(candidates.map((s) => [s.id, s]));

// 功能域归属（用于 Shared/Owned 判定）：引用方的 module-map primaryModule
const domainOf = (id) => mm.symbols.find((x) => x.id === id)?.module ?? "unknown";

// 第一步：静态语义标注
const semantic = new Map();
for (const s of candidates) {
  const hasWrite = writers.has(s.id);
  if (s.kind === "expression-statement" || s.kind === "statement") {
    semantic.set(s.id, { semantic: "SideEffect", note: "顶层执行语句，初始化顺序敏感" });
    continue;
  }
  if (hasWrite) {
    const wDomains = [...new Set(writers.get(s.id).map(domainOf))];
    semantic.set(s.id, {
      semantic: wDomains.length > 1 ? "SharedState" : "OwnedState",
      note: `绑定被重赋值，写方域: ${wDomains.join(",")}`,
    });
    continue;
  }
  if ((/^literal/.test(s.kind) && s.kind !== "literal-Identifier") || /^(object|array)$/.test(s.kind)) {
    semantic.set(s.id, { semantic: "Immutable", note: s.kind.startsWith("literal") ? "纯字面量" : "对象/数组字面量（绑定无重赋值；属性修改走同一引用，迁移安全）" });
    continue;
  }
  // literal-Identifier / member-alias（别名声明）：语义跟随引用目标，参与闭包传播判定
  // 函数类：待闭包传播后定 PureFunction / StateDependent
  semantic.set(s.id, { semantic: "PENDING-FN", note: "" });
}

// 第二步：闭包传播（函数的语义取决于其出边目标的语义；迭代至不动点）
const outNames = (id) => (outEdges.get(id) ?? []).map((e) => e.to).filter((t) => candById.has(t));
let changed = true;
while (changed) {
  changed = false;
  for (const s of candidates) {
    if (semantic.get(s.id).semantic !== "PENDING-FN") continue;
    const outs = outNames(s.id);
    const targetSem = outs.map((t) => semantic.get(t)?.semantic);
    if (targetSem.some((t) => t === "SharedState" || t === "OwnedState" || t === "SideEffect" || t === undefined)) {
      semantic.set(s.id, { semantic: "StateDependent", note: `出边依赖未定/有状态符号: ${outs.filter((t) => ["SharedState","OwnedState","SideEffect","StateDependent"].includes(semantic.get(t)?.semantic)).map((t) => candById.get(t).name).join(",")}` });
      changed = true;
    } else if (outs.every((t) => ["Immutable", "PureFunction", "MigratedRef"].includes(semantic.get(t)?.semantic)) || outs.length === 0) {
      semantic.set(s.id, { semantic: "PureFunction", note: "闭包全部指向 Immutable/PureFunction" });
      changed = true;
    }
  }
}
for (const s of candidates) {
  const sem = semantic.get(s.id);
  if (sem.semantic === "PENDING-FN") semantic.set(s.id, { semantic: "StateDependent", note: "闭包含未定依赖" });
}

// 第三步：引擎依赖检查（引擎区冻结，业务区符号的传递闭包若引用引擎区符号则本批阻塞）
// PureFunction 且闭包内无引擎出边 → 可迁；否则降级 EngineDependent（批次 B，待引擎边界处理）
const bizIds = new Set(candidates.filter((s) => s.start.line >= ENGINE_LINE).map((s) => s.id));
function hasEngineDep(id, seen = new Set()) {
  if (seen.has(id)) return false;
  seen.add(id);
  for (const e of outEdges.get(id) ?? []) {
    if (!candById.has(e.to)) continue; // 已迁符号或 Program 级：无阻塞
    const target = candById.get(e.to);
    if (target.start.line < ENGINE_LINE) return true; // 直接引用引擎区未迁符号
    if (bizIds.has(e.to) && hasEngineDep(e.to, seen)) return true;
  }
  return false;
}
for (const s of candidates) {
  if (s.start.line < ENGINE_LINE) continue;
  const sem = semantic.get(s.id);
  if ((sem.semantic === "PureFunction" || sem.semantic === "Immutable") && hasEngineDep(s.id)) {
    semantic.set(s.id, { semantic: "EngineDependent", note: "传递闭包引用引擎区符号（引擎区冻结，随引擎批次解除）" });
  }
}

// 第四步：ABC 批次归属
const BATCH = {
  Immutable: "A", PureFunction: "A",
  OwnedState: "B", StateDependent: "B", EngineDependent: "B",
  SharedState: "C", SideEffect: "C",
};

const result = candidates.map((s) => ({
  id: s.id, name: s.name, kind: s.kind, line: s.start.line, column: s.start.column,
  spanBytes: s.spanBytes, module: s.module,
  zone: s.start.line >= ENGINE_LINE ? "business" : "engine",
  semantic: semantic.get(s.id).semantic, note: semantic.get(s.id).note,
  batch: s.start.line >= ENGINE_LINE ? BATCH[semantic.get(s.id).semantic] : "engine(future)",
  refsInCount: s.refsInCount, refsOutCount: s.refsOutCount,
}));

const bySem = {};
for (const r of result) if (r.zone === "business") (bySem[r.semantic] ??= []).push(r);
console.log("=== 剩余业务符号统一分类（引擎区参与闭包传播但不列入批次）===");
const bizList = result.filter((r) => r.zone === "business");
console.log("业务区候选总数:", bizList.length, "（已迁", MIGRATED.size, "个不在列）");
for (const [sem, list] of Object.entries(bySem)) {
  const bytes = list.reduce((a, s) => a + s.spanBytes, 0);
  console.log(`${sem}: ${list.length} 个 / ${(bytes / 1024).toFixed(1)}KB  [批次 ${BATCH[sem]}]`);
  console.log("   ", list.map((s) => s.name).join(", ").slice(0, 400));
}
fs.writeFileSync("docs/analysis/candidate-classification-3.3.json", JSON.stringify({
  meta: { generatedAt: new Date().toISOString(), migratedCount: MIGRATED.size, candidateCount: result.length },
  bySemantic: Object.fromEntries(Object.entries(bySem).map(([k, v]) => [k, v.map((s) => s.name)])),
  symbols: result,
}, null, 2));
console.log("已写 docs/analysis/candidate-classification-3.3.json");
