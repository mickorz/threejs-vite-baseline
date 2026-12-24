// T03：Bundle AST 结构分析 —— 生成 symbol-index.json 与 dependency-graph.json
// 用法：node dev-examples/bundle-unpack/analysis/ast/analyze.mjs
// 输入：dev-examples/bundle-unpack/original/game.bundle.js（只读，不修改原始文件）
// 输出：docs/analysis/symbol-index.json、docs/analysis/dependency-graph.json、analysis/ast/symbols-flat.json（中间产物）
import { parse } from "@babel/parser";
import fs from "node:fs";
import crypto from "node:crypto";

// @babel/traverse 的 ESM 互操作：兼容 default 为函数或含 default 的对象两种形态
const _traverseMod = await import("@babel/traverse");
const traverse = typeof _traverseMod.default === "function" ? _traverseMod.default : _traverseMod.default.default;

const IN = "dev-examples/bundle-unpack/original/game.bundle.js";
const OUT_DIR = "docs/analysis";

const code = fs.readFileSync(IN, "utf8");
const sha256 = crypto.createHash("sha256").update(code).digest("hex");
const t0 = Date.now();

console.log("[1/5] 解析 AST...");
const ast = parse(code, { sourceType: "module", allowReturnOutsideFunction: true });

// ---------- 1. 收集顶层符号 ----------
console.log("[2/5] 收集顶层符号...");
const topNodes = ast.program.body;
const symbols = [];
let seq = 0;

// 预计算每行起始偏移，行号用二分查找（避免 901 次 x 650KB 全量 split）
const lineOffsets = [0];
for (let i = 0; i < code.length; i++) if (code[i] === "\n") lineOffsets.push(i + 1);
const lineOf = (p) => {
  let lo = 0, hi = lineOffsets.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineOffsets[mid] <= p) lo = mid; else hi = mid - 1; }
  return lo + 1;
};
const colOf = (p) => p - lineOffsets[lineOf(p) - 1];
// 入参为字符偏移（数字）
const pos = (p) => ({ line: lineOf(p), column: colOf(p) });

for (const node of topNodes) {
  const decls = [];
  if (node.type === "VariableDeclaration") {
    for (const d of node.declarations) {
      if (d.id.type === "Identifier") decls.push({ name: d.id.name, declNode: d, init: d.init });
    }
  }
  if (decls.length > 0) {
    for (const { name, declNode, init } of decls) {
      const id = `S${String(++seq).padStart(4, "0")}`;
      // 单声明符节点直接用节点范围；多声明符用 init 的范围（若可定位）
      const spanNode = node.declarations.length === 1 ? node : init ?? declNode;
      const text = code.slice(spanNode.start, spanNode.end);
      symbols.push({
        id,
        name,
        kind: classifyKind(init, node.kind),
        kindLabel: node.kind,
        byteStart: spanNode.start,
        byteEnd: spanNode.end,
        start: pos(spanNode.start),
        end: pos(spanNode.end),
        spanBytes: spanNode.end - spanNode.start,
        _text: text.length > 200000 ? text.slice(0, 200000) : text,
        refsOut: [],
        refsIn: [],
      });
    }
  } else {
    const id = `S${String(++seq).padStart(4, "0")}`;
    const stmtName = node.id?.name
      ?? (node.type === "ExpressionStatement" && node.expression?.type === "CallExpression" ? "(IIFE)" : `(${node.type}@${seq})`);
    symbols.push({
      id,
      name: stmtName,
      kind: node.type === "FunctionDeclaration" ? "function"
        : node.type === "ExpressionStatement" ? "expression-statement" : "statement",
      kindLabel: node.type,
      byteStart: node.start,
      byteEnd: node.end,
      start: pos(node.start),
      end: pos(node.end),
      spanBytes: node.end - node.start,
      _text: code.slice(node.start, Math.min(node.end, node.start + 200000)),
      refsOut: [],
      refsIn: [],
    });
  }
}

// 字节区间归属：按起始位置排序，二分查找位置所属符号（多声明符拆分后同一节点含多符号，不能用 node 键映射）
const ranges = symbols.map((s) => ({ id: s.id, start: s.byteStart, end: s.byteEnd })).sort((a, b) => a.start - b.start);
function symbolOfPos(p) {
  let lo = 0, hi = ranges.length - 1, ans = -1;
  while (lo <= hi) { const mid = (lo + hi) >> 1; if (ranges[mid].start <= p) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
  if (ans === -1) return null;
  const r = ranges[ans];
  return p < r.end ? r.id : null;
}

// 声明归属：绑定名 -> 符号 id（minified 顶层名唯一；declarator 位置反查会因 "name=" 前缀偏移落入间隙返回 null）
const nameToSym = new Map();
const nameClash = [];
for (const s of symbols) {
  if (nameToSym.has(s.name)) nameClash.push(s.name);
  else nameToSym.set(s.name, s.id);
}
if (nameClash.length > 0) console.log(`  警告: 重名符号(取首个): ${[...new Set(nameClash)].join(",")}`);

function classifyKind(init, kind) {
  if (!init) return kind === "const" ? "const-empty" : `decl-${kind}`;
  switch (init.type) {
    case "ClassExpression": return "class";
    case "FunctionExpression": return "function";
    case "ArrowFunctionExpression": return "arrow-function";
    case "CallExpression": return "call-init";
    case "ObjectExpression": return "object";
    case "ArrayExpression": return "array";
    case "NewExpression": return "new-init";
    case "MemberExpression": return "member-alias";
    case "LogicalExpression":
    case "ConditionalExpression": return "conditional-init";
    default: return `literal-${init.type}`;
  }
}

// ---------- 2. 全局 crawl 后收集引用边 ----------
console.log("[3/5] 分析作用域与引用关系...");
traverse(ast, {
  Program(programPath) {
    programPath.scope.crawl();
    const bindings = programPath.scope.bindings;
    let refCount = 0, unmatched = 0;
    for (const [name, binding] of Object.entries(bindings)) {
      // 声明归属：直接按绑定名映射（避免 declarator 位置反查的 "name=" 前缀偏移问题）
      const declSymId = nameToSym.get(name) ?? null;
      const paths = [
        ...binding.referencePaths.map((p) => ({ p, kind: "read" })),
        ...binding.constantViolations.map((p) => ({ p, kind: "write" })),
      ];
      for (const { p, kind } of paths) {
        refCount++;
        const usePos = p.node.start;
        if (usePos == null) { unmatched++; continue; }
        const fromId = symbolOfPos(usePos);
        if (!fromId) { unmatched++; continue; }
        if (fromId === declSymId) continue; // 符号内部自引用
        const from = symbols.find((s) => s.id === fromId);
        const to = symbols.find((s) => s.id === declSymId);
        if (!from || !to) continue;
        from.refsOut.push({ to: declSymId, name, kind });
        to.refsIn.push({ from: fromId, name, kind });
      }
    }
    console.log(`  绑定数: ${Object.keys(bindings).length}, 引用路径数: ${refCount}, 未归属: ${unmatched}`);
  },
});

// ---------- 3. 职责启发式识别 ----------
console.log("[4/5] 职责推断（启发式，标注证据）...");
const EVIDENCE = [
  { role: "vite-modulepreload-polyfill", module: "infra", patterns: [/relList/, /modulepreload/] },
  { role: "webgl-renderer", module: "rendering", patterns: [/WebGLRenderer/, /getContext\(["'`]webgl/, /createProgram/, /shaderSource/, /drawElements/, /setRenderTarget/, /compressedTexImage2D/] },
  { role: "three-math", module: "rendering", patterns: [/multiplyMatrices/, /setFromEuler/, /makeRotationFromEuler/, /perspective\(/, /Matrix4/] },
  { role: "audio", module: "audio", patterns: [/AudioContext/, /createBufferSource/, /decodeAudioData/, /createStereoPanner/, /createDynamicsCompressor/] },
  { role: "storage-localstorage", module: "storage", patterns: [/localStorage/, /zangeki-tofu:/] },
  { role: "network-ranking", module: "services", patterns: [/fetch\(/, /\/api\//, /AbortController/, /crypto\.subtle/] },
  { role: "input", module: "input", patterns: [/pointerdown|pointermove|keydown/, /setPointerCapture/, /vibrate/] },
  { role: "ui-dom", module: "ui", patterns: [/querySelector/, /createElement\(["'`]canvas/, /animate\(/, /classList\./, /innerHTML/] },
  { role: "resource-loading", module: "loaders", patterns: [/\.bin|\.webp|\.mp3|ImageBitmap|createImageBitmap/, /texture/]},
  { role: "gameplay-geometry", module: "gameplay", patterns: [/soup|tofu|chef|blade/i] },
];
// Three.js 内部特征：片段着色器字符串、典型 uniforms 名
const THREE_SIG = [/gl_Position/, /varying/, /uniform /, /texture2D\(/, /fract\(/, /ENCODE/, /toneMapping/, /#define /];

function inferRole(sym, text) {
  const hits = [];
  for (const e of EVIDENCE) {
    const matched = e.patterns.filter((re) => re.test(text));
    if (matched.length > 0) hits.push({ role: e.role, module: e.module, matched: matched.length, samples: e.patterns.filter((re) => re.test(text)).slice(0, 3).map(String) });
  }
  hits.sort((a, b) => b.matched - a.matched);
  const threeHits = THREE_SIG.filter((re) => re.test(text)).length;
  return { hits, threeHits };
}

for (const sym of symbols) {
  const text = sym._text;
  const { hits, threeHits } = inferRole(sym, text);
  sym.threeSignals = threeHits;
  sym.evidence = hits.slice(0, 3).map((h) => `${h.role}(${h.matched})`);
  sym.inferredRole = hits[0]?.role ?? null;
  sym.candidateModule = hits[0]?.module ?? null;
  sym.confidence = hits[0] ? (hits[0].matched >= 3 ? "high" : hits[0].matched === 2 ? "medium" : "low") : "none";
}

// ---------- 4. 输出 ----------
console.log("[5/5] 写出文件...");
fs.mkdirSync(OUT_DIR, { recursive: true });

const symbolIndex = {
  meta: {
    file: "src/legacy/game.bundle.js",
    sha256,
    totalBytes: code.length,
    totalLines: lineOf(code.length),
    symbolCount: symbols.length,
    generatedAt: new Date().toISOString(),
    tool: "@babel/parser + @babel/traverse (dev-examples/bundle-unpack/analysis/ast/analyze.mjs)",
    note: "职责与模块名为启发式推断，非原始开发者命名；confidence 字段标注可信度",
  },
  symbols: symbols.map(({ refsOut, refsIn, ...rest }) => ({
    ...rest,
    refsOutCount: refsOut.length,
    refsInCount: refsIn.length,
  })),
};
// 完整引用列表放中间产物，供后续脚本复用
fs.writeFileSync(`${OUT_DIR}/symbol-index.json`, JSON.stringify(symbolIndex, null, 2));
fs.writeFileSync("dev-examples/bundle-unpack/analysis/ast/symbols-flat.json",
  JSON.stringify(symbols.map((s) => ({ id: s.id, name: s.name, kind: s.kind, start: s.start.line, span: s.spanBytes, role: s.inferredRole, module: s.candidateModule, conf: s.confidence, in: s.refsIn.length, out: s.refsOut.length, three: s.threeSignals })), null, 1));

const edges = [];
for (const s of symbols) for (const r of s.refsOut) edges.push({ from: s.id, to: r.to, refName: r.name, kind: r.kind });
const depGraph = {
  meta: { ...symbolIndex.meta, edgeCount: edges.length },
  nodes: symbols.map((s) => ({ id: s.id, name: s.name })),
  edges,
};
fs.writeFileSync(`${OUT_DIR}/dependency-graph.json`, JSON.stringify(depGraph, null, 2));

console.log(`完成，用时 ${((Date.now() - t0) / 1000).toFixed(1)}s`);
console.log(`符号: ${symbols.length}, 依赖边: ${edges.length}`);
const hub = [...symbols].sort((a, b) => b.refsIn.length - a.refsIn.length).slice(0, 10);
console.log("被引用最多的 10 个符号:", hub.map((s) => `${s.name}(${s.refsIn.length})`).join(" "));
