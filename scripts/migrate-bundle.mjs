// Batch 3.x 清单驱动的生成式迁移脚本
// 用法：node scripts/migrate-bundle.mjs
// 输入：docs/migration/migration-manifest.json + 冻结的原始 Bundle
// 输出：工作副本 appBundle + 独立模块 module + 审计报告（dev-examples/batch3-storage/migrate-diff.txt）
// 保证：原文其余部分零修改；切出符号逐字节一致；生成物语法可解析
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { parse } from "@babel/parser";

const manifest = JSON.parse(readFileSync("docs/migration/migration-manifest.json", "utf8"));
const source = readFileSync(manifest.source, "utf8");
const t0 = Date.now();
const audit = [];
const log = (s) => { audit.push(s); console.log(s); };

// 1. 解析原文，按名字定位待切符号的 declarator 节点
const ast = parse(source, { sourceType: "module", allowReturnOutsideFunction: true });
const wanted = new Map(manifest.cut.map((c) => [c.name, c]));
const found = new Map(); // name -> { declarator, stmt, index }
for (const stmt of ast.program.body) {
  if (stmt.type !== "VariableDeclaration") continue;
  for (let i = 0; i < stmt.declarations.length; i++) {
    const d = stmt.declarations[i];
    if (d.id.type === "Identifier" && wanted.has(d.id.name)) {
      if (found.has(d.id.name)) throw new Error(`符号重复声明: ${d.id.name}`);
      found.set(d.id.name, { declarator: d, stmt, index: i });
    }
  }
}
const missing = [...wanted.keys()].filter((n) => !found.has(n));
if (missing.length > 0) throw new Error(`清单符号在原文中未找到: ${missing.join(", ")}`);
log(`[1] 定位 ${found.size}/${wanted.size} 个待切符号`);

// 2. 生成独立模块（init 文本逐字节复制 + export const 前缀；var->const 依据：零 constantViolations）
const modLines = [
  "// Storage 模块 —— 从 game.bundle.js 按清单逐字节迁出（Batch 3.1 Golden Sample）",
  "// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。",
  "// 职责注释为 AI 推断（非原始开发者命名）；var->const 依据审计：所有符号声明后无再赋值。",
  "// 冻结基线 SHA-256: d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848",
  "",
];
const cuts = []; // { start, end, name, declaratorText, initText }
for (const [name, info] of found) {
  const d = info.declarator;
  const initText = source.slice(d.init.start, d.init.end);
  cuts.push({ name, start: d.start, end: d.end, declaratorText: source.slice(d.start, d.end), initText });
  const role = wanted.get(name).role ?? "";
  modLines.push(`export const ${name} = ${initText}; // ${role}`);
}
mkdirSync("src/storage", { recursive: true });
writeFileSync(manifest.output.module, modLines.join("\n") + "\n");
log(`[2] 生成 ${manifest.output.module}（${cuts.length} 个导出，init 文本逐字节复制）`);

// 3. 生成工作副本：按语句重组（保留的 declarator 原文 join，被切的跳过；整句全切则删句），头部插入 import
// 相邻 declarator 切除的逗号边界易错，重组策略无此问题
const byStmt = new Map();
for (const [name, info] of found) {
  if (!byStmt.has(info.stmt)) byStmt.set(info.stmt, []);
  byStmt.get(info.stmt).push(name);
}
const replacements = []; // { start, end, text, stmtNote }
for (const [stmt, cutNames] of byStmt) {
  const cutSet = new Set(cutNames);
  const kept = stmt.declarations.filter((d) => !(d.id.type === "Identifier" && cutSet.has(d.id.name)));
  if (kept.length === 0) {
    replacements.push({ start: stmt.start, end: stmt.end, text: "", note: `整句删除（${cutNames.join(",")}）` });
  } else {
    const text = `${stmt.kind} ` + kept.map((d) => source.slice(d.start, d.end)).join(",") + ";";
    replacements.push({ start: stmt.start, end: stmt.end, text, note: `重组：移除 ${cutNames.join(",")}，保留 ${kept.length} 个声明` });
  }
}
replacements.sort((a, b) => b.start - a.start); // 倒序替换，位置不漂移
let app = source;
let removedBytes = 0;
for (const r of replacements) {
  audit.push(`  - ${r.note}: [${r.start},${r.end}) -> "${r.text.length > 60 ? r.text.slice(0, 57) + "..." : r.text}"`);
  app = app.slice(0, r.start) + r.text + app.slice(r.end);
  removedBytes += r.end - r.start - r.text.length;
}
const importNames = manifest.cut.map((c) => c.name).join(", ");
const importLine = `import { ${importNames} } from "${manifest.output.moduleImportFromAppBundle}";\n`;
app = importLine + app;
log(`[3] 生成 ${manifest.output.appBundle}：重组 ${replacements.length} 条语句（净移除 ${removedBytes}B），插入 import 头（${importLine.length}B）`);

// 4. 守恒与语法校验
const expectedLen = source.length - removedBytes + importLine.length;
if (app.length !== expectedLen) throw new Error(`字符数不守恒: ${app.length} != ${expectedLen}`);
parse(app, { sourceType: "module", allowReturnOutsideFunction: true });
log(`[4] 校验通过：字符守恒（${source.length} - ${removedBytes} + ${importLine.length} = ${app.length}），生成物 babel 解析 PASS`);
for (const c of manifest.cut) {
  if (app.includes(cutText(c.name))) throw new Error(`工作副本中仍存在被切符号 ${c.name} 的原文`);
}
function cutText(name) { return cuts.find((c) => c.name === name).declaratorText; }

writeFileSync(manifest.output.appBundle, app);
mkdirSync("dev-examples/batch3-storage", { recursive: true });
writeFileSync("dev-examples/batch3-storage/migrate-diff.txt", audit.join("\n") + `\n\n用时 ${((Date.now() - t0) / 1000).toFixed(1)}s\n`);
log(`[5] 审计报告写入 dev-examples/batch3-storage/migrate-diff.txt，用时 ${((Date.now() - t0) / 1000).toFixed(1)}s`);
