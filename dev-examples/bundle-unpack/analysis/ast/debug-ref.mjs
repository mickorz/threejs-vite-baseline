// 调试：为何 $d -> Zd 的跨符号引用被判为自引用
import { parse } from "@babel/parser";
import fs from "node:fs";
const _t = await import("@babel/traverse");
const traverse = typeof _t.default === "function" ? _t.default : _t.default.default;

const code = fs.readFileSync("dev-examples/bundle-unpack/original/game.bundle.js", "utf8");
const ast = parse(code, { sourceType: "module", allowReturnOutsideFunction: true });

const lineOffsets = [0];
for (let i = 0; i < code.length; i++) if (code[i] === "\n") lineOffsets.push(i + 1);
const lineOf = (p) => { let lo = 0, hi = lineOffsets.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (lineOffsets[m] <= p) lo = m; else hi = m - 1; } return lo + 1; };

traverse(ast, {
  Program(programPath) {
    programPath.scope.crawl();
    for (const name of ["Zd", "Kd", "Qd", "$d"]) {
      const b = programPath.scope.bindings[name];
      if (!b) { console.log(name, ": 无绑定"); continue; }
      console.log(`\n=== ${name} === kind=${b.kind} path.type=${b.path.type}`);
      console.log(`  声明位置: L${lineOf(b.path.node.start ?? -1)} col?start=${b.path.node.start}`);
      console.log(`  referencePaths: ${b.referencePaths.length}, constantViolations: ${b.constantViolations.length}`);
      for (const rp of b.referencePaths.slice(0, 6)) {
        const anc = [];
        let cur = rp.parentPath;
        while (cur && cur.type !== "Program") { anc.push(cur.type); cur = cur.parentPath; }
        console.log(`    ref@L${lineOf(rp.node.start)} 链: ${anc.slice(0, 4).join(" < ")}`);
      }
    }
  },
});
