// 侦察脚本：打印 bundle 顶层 AST 结构分布
import { parse } from "@babel/parser";
import fs from "node:fs";

const code = fs.readFileSync("dev-examples/bundle-unpack/original/game.bundle.js", "utf8");
const ast = parse(code, { sourceType: "module", allowReturnOutsideFunction: true });

const body = ast.program.body;
console.log("顶层节点总数:", body.length);

const byType = {};
for (const node of body) byType[node.type] = (byType[node.type] || 0) + 1;
console.log("按类型分布:", byType);

// 打印最大的 10 个顶层节点（按字符跨度）
const start = (n) => code.slice(0, n.start).split("\n").length;
const items = body.map((n) => ({
  type: n.type,
  name:
    n.id?.name ??
    n.declarations?.map((d) => d.id?.name).join(",") ??
    (n.expression?.type === "CallExpression" ? "(IIFE)" : "-"),
  startLine: start(n),
  span: n.end - n.start,
}));
items.sort((a, b) => b.span - a.span);
console.log("最大的 10 个顶层节点:");
for (const it of items.slice(0, 10)) console.log(` ${it.type} ${it.name} L${it.startLine} span=${(it.span / 1024).toFixed(1)}KB`);
console.log("最小的 5 个顶层节点:");
for (const it of items.slice(-5)) console.log(` ${it.type} ${it.name} L${it.startLine} span=${it.span}B`);
