// Batch 3.x 清单驱动的生成式迁移脚本 v2
// 用法：node scripts/migrate-bundle.mjs [--force]
// 语义（docs/migration/generator-semantics.md）：
//   - source 永远只读：运行前校验 SHA 与 manifest.sourceSha256 一致，不符即拒绝
//   - sealed=true 的模块是正式源码：文件已存在时不覆盖（--force 显式覆盖且留 .bak 备份）
//   - appBundle 是工作副本：每次全量重新生成，幂等（同输入同输出）
//   - manifest 校验：符号重名、跨模块重复迁移、切割区间重叠一律拒绝
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { parse } from "@babel/parser";

const FORCE = process.argv.includes("--force");
const manifest = JSON.parse(readFileSync("docs/migration/migration-manifest.json", "utf8"));
const source = readFileSync(manifest.source, "utf8");
// 模块间 import 生成所需：符号 id 映射与依赖边（分析产物随仓库入库）
const symIndex = JSON.parse(readFileSync("docs/analysis/symbol-index.json", "utf8"));
const depGraph = JSON.parse(readFileSync("docs/analysis/dependency-graph.json", "utf8"));
const idByName = new Map(symIndex.symbols.map((s) => [s.id, s.name]));
const nameToId = new Map(symIndex.symbols.map((s) => [s.name, s.id]));
const t0 = Date.now();
const audit = [];
const log = (s) => { audit.push(s); console.log(s); };
const fail = (s) => { console.error("拒绝执行: " + s); process.exit(1); };

// ---------- 0. manifest 与冻结校验 ----------
const allSymbols = []; // { name, module, role }
for (const m of manifest.modules) {
  const seen = new Set();
  for (const s of m.symbols) {
    if (seen.has(s.name)) fail(`模块 ${m.path} 内符号重名: ${s.name}`);
    seen.add(s.name);
    if (allSymbols.some((x) => x.name === s.name)) fail(`符号跨模块重复迁移: ${s.name}`);
    allSymbols.push({ ...s, module: m });
  }
}
const sourceSha = createHash("sha256").update(source).digest("hex");
if (sourceSha !== manifest.sourceSha256) {
  fail(`source 文件哈希与 manifest 记录不符（${manifest.sourceSha256} -> ${sourceSha}），冻结约束被破坏`);
}
log(`[0] manifest 校验通过：${manifest.modules.length} 个模块 / ${allSymbols.length} 个符号，source SHA 冻结一致`);

// ---------- 1. 解析原文，按名字定位待切符号的 declarator ----------
const ast = parse(source, { sourceType: "module", allowReturnOutsideFunction: true });
const wanted = new Map(allSymbols.map((s) => [s.name, s]));
const found = new Map();
for (const stmt of ast.program.body) {
  if (stmt.type === "VariableDeclaration") {
    for (let i = 0; i < stmt.declarations.length; i++) {
      const d = stmt.declarations[i];
      if (d.id.type === "Identifier" && wanted.has(d.id.name)) {
        if (found.has(d.id.name)) fail(`符号在原文中重复声明: ${d.id.name}`);
        found.set(d.id.name, { declarator: d, stmt, index: i });
      }
    }
  } else if (stmt.type === "FunctionDeclaration" && stmt.id && wanted.has(stmt.id.name)) {
    // 顶层函数声明：declarator 视角 = 整句（切割即整句移除，导出用 export function 原文）
    if (found.has(stmt.id.name)) fail(`符号在原文中重复声明: ${stmt.id.name}`);
    found.set(stmt.id.name, { declarator: stmt, stmt, index: 0, isFnDecl: true });
  }
}
const missing = [...wanted.keys()].filter((n) => !found.has(n));
if (missing.length > 0) fail(`清单符号在原文中未找到: ${missing.join(", ")}`);
// 切割区间重叠检测（同一语句内多个待切符号的 declarator 区间不得交叉）
{
  const ivs = [...found.values()].map((f) => ({ n: f.declarator.id.name, s: f.declarator.start, e: f.declarator.end })).sort((a, b) => a.s - b.s);
  for (let i = 1; i < ivs.length; i++) {
    if (ivs[i].s < ivs[i - 1].e) fail(`切割区间重叠: ${ivs[i - 1].n} [${ivs[i - 1].s},${ivs[i - 1].e}) 与 ${ivs[i].n} [${ivs[i].s},${ivs[i].e})`);
  }
}
log(`[1] 定位 ${found.size}/${wanted.size} 个待切符号，切割区间无重叠`);

// ---------- 2. 生成独立模块（sealed 已存在则跳过；--force 覆盖并留 .bak）----------
const cuts = []; // { name, initText, declaratorText }
for (const [name, info] of found) {
  const d = info.declarator;
  const isFn = !!info.isFnDecl;
  const initText = isFn ? source.slice(d.start, d.end) : source.slice(d.init.start, d.init.end);
  cuts.push({ name, declaratorText: source.slice(d.start, d.end), initText, isFn });
}
const importLines = [];
let moduleGen = 0, moduleSkip = 0;
for (const m of manifest.modules) {
  const lines = [
    `// ${m.path} —— 从 game.bundle.js 按清单逐字节迁出（Batch ${m.batch}）`,
    "// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。",
    m.sealed
      ? "// [正式源码] 本文件已封存（sealed）：可直接编辑开发，Generator 不会覆盖；--force 重生成会先备份为 .bak。"
      : "// [生成物] 本文件由迁移脚本生成，验收后将在 manifest 中标记 sealed=true 转为正式源码。",
    `// 冻结基线 SHA-256: ${manifest.sourceSha256}`,
    "",
  ];
  // 模块间 import：本模块符号引用的其他模块符号（含跨批次正式源码），按依赖边自动推导
  const localNames = new Set(m.symbols.map((s) => s.name));
  const neededByModule = new Map(); // targetModulePath -> Set<name>
  for (const s of m.symbols) {
    const sid = nameToId.get(s.name);
    for (const e of depGraph.edges.filter((x) => x.from === sid)) {
      const tn = idByName.get(e.to);
      if (!tn || localNames.has(tn)) continue;
      const tm = manifest.modules.find((x) => x.symbols.some((y) => y.name === tn));
      if (tm && tm.path !== m.path) {
        if (!neededByModule.has(tm.path)) neededByModule.set(tm.path, new Set());
        neededByModule.get(tm.path).add(tn);
      }
    }
  }
  const interImports = [...neededByModule].map(([p, names]) => `import { ${[...names].sort().join(", ")} } from "${p.replace(/^src\//, "../").replace(/\.js$/, ".js")}";`);
  const bodyStart = lines.length;
  for (const s of m.symbols) {
    const c = cuts.find((x) => x.name === s.name);
    lines.push(c.isFn ? `export ${c.initText} // ${s.role ?? ""}` : `export const ${s.name} = ${c.initText}; // ${s.role ?? ""}`);
  }
  // 语义映射表（T19）：原始符号 -> 推断语义名，保留原始名导出不变，避免命名冲突；全部标注为推断
  lines.push("", "// 符号语义映射表（原始名 -> 推断语义名；AI 推断，非原始开发者命名；证据见 docs/analysis/）:");
  for (const s of m.symbols) {
    const c = cuts.find((x) => x.name === s.name);
    lines.push(`//   ${s.name.padEnd(6)} -> ${s.semanticName ?? "(待命名)"}  // ${s.role ?? ""} | ${c.isFn ? "function" : "const"} | ${c.initText.length}B`);
  }
  // import 行插在文件说明注释之后、导出之前
  lines.splice(bodyStart, 0, ...interImports, "");
  const exists = existsSync(m.path);
  if (exists && m.sealed && !FORCE) {
    moduleSkip++;
    log(`  - [封存跳过] ${m.path}（正式源码不覆盖；重新生成请 --force，将备份 .bak）`);
  } else if (exists && !m.sealed && !FORCE) {
    moduleSkip++;
    log(`  - [未封存但已存在，跳过] ${m.path}（如需重生成请 --force）`);
  } else {
    if (exists && FORCE) {
      copyFileSync(m.path, m.path.replace(/\.js$/, ".bak.js"));
      log(`  - [--force 备份] ${m.path} -> ${m.path.replace(/\.js$/, ".bak.js")}`);
    }
    mkdirSync(m.path.split("/").slice(0, -1).join("/"), { recursive: true });
    writeFileSync(m.path, lines.join("\n") + "\n");
    moduleGen++;
    log(`  - [生成] ${m.path}（${m.symbols.length} 个导出，${interImports.length} 条模块间 import，init 文本逐字节复制）`);
  }
  importLines.push(`import { ${m.symbols.map((s) => s.name).join(", ")} } from "${m.path.replace(/^src\//, "../")}";`);
}
log(`[2] 模块处理完成：生成 ${moduleGen}，跳过 ${moduleSkip}`);

// ---------- 3. 生成工作副本（全量重建，幂等）----------
const byStmt = new Map();
for (const [name, info] of found) {
  if (!byStmt.has(info.stmt)) byStmt.set(info.stmt, []);
  byStmt.get(info.stmt).push(name);
}
const replacements = [];
for (const [stmt, cutNames] of byStmt) {
  const cutSet = new Set(cutNames);
  if (stmt.type === "FunctionDeclaration") {
    // 顶层函数声明：整句删除（export 已由新模块提供）
    replacements.push({ start: stmt.start, end: stmt.end, text: "", note: `整句删除函数声明（${cutNames.join(",")}）` });
    continue;
  }
  const kept = stmt.declarations.filter((d) => !(d.id.type === "Identifier" && cutSet.has(d.id.name)));
  if (kept.length === 0) {
    replacements.push({ start: stmt.start, end: stmt.end, text: "", note: `整句删除（${cutNames.join(",")}）` });
  } else {
    const text = `${stmt.kind} ` + kept.map((d) => source.slice(d.start, d.end)).join(",") + ";";
    replacements.push({ start: stmt.start, end: stmt.end, text, note: `重组：移除 ${cutNames.join(",")}，保留 ${kept.length} 个声明` });
  }
}
replacements.sort((a, b) => b.start - a.start);
let app = source;
let removedBytes = 0;
for (const r of replacements) {
  audit.push(`  - ${r.note}: [${r.start},${r.end}) -> "${r.text.length > 60 ? r.text.slice(0, 57) + "..." : r.text}"`);
  app = app.slice(0, r.start) + r.text + app.slice(r.end);
  removedBytes += r.end - r.start - r.text.length;
}
const importHeader = importLines.join("\n") + "\n";
app = importHeader + app;
log(`[3] 工作副本重建：重组 ${replacements.length} 条语句（净移除 ${removedBytes}B），import 头 ${manifest.modules.length} 行`);

// ---------- 4. 守恒与语法校验 ----------
const expectedLen = source.length - removedBytes + importHeader.length;
if (app.length !== expectedLen) fail(`字符数不守恒: ${app.length} != ${expectedLen}`);
parse(app, { sourceType: "module", allowReturnOutsideFunction: true });
for (const c of cuts) {
  if (app.includes(c.declaratorText)) fail(`工作副本中仍存在被切符号 ${c.name} 的原文`);
}
log(`[4] 校验通过：字符守恒（${source.length} - ${removedBytes} + ${importHeader.length} = ${app.length}），生成物 babel 解析 PASS，无切出符号残留`);

writeFileSync(manifest.output.appBundle, app);
mkdirSync("dev-examples/batch3-config", { recursive: true });
writeFileSync("dev-examples/batch3-config/migrate-diff.txt", audit.join("\n") + `\n\n用时 ${((Date.now() - t0) / 1000).toFixed(1)}s\n`);
log(`[5] 完成，用时 ${((Date.now() - t0) / 1000).toFixed(1)}s；审计报告 dev-examples/batch3-config/migrate-diff.txt`);
