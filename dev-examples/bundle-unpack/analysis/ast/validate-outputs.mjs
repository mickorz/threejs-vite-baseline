// T02 量化验证：三个工具输出的语法正确性检查（@babel/parser 全量解析）
// 用法：node dev-examples/bundle-unpack/analysis/ast/validate-outputs.mjs
import { parse } from "@babel/parser";
import fs from "node:fs";
import path from "node:path";

const TARGETS = [
  ["original", "dev-examples/bundle-unpack/original"],
  ["webcrack", "dev-examples/bundle-unpack/analysis/webcrack"],
  ["wakaru", "dev-examples/bundle-unpack/analysis/wakaru"],
  ["deunbundle", "dev-examples/bundle-unpack/analysis/deunbundle"],
];

const results = {};
for (const [name, dir] of TARGETS) {
  if (!fs.existsSync(dir)) { results[name] = { note: "目录不存在" }; continue; }
  const files = [];
  const walk = (d) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) walk(p);
      else if (/\.(m?js)$/.test(f.name)) files.push(p);
    }
  };
  walk(dir);
  let pass = 0, fail = 0, lines = 0, bytes = 0;
  const failures = [];
  for (const f of files) {
    const code = fs.readFileSync(f, "utf8");
    lines += code.split("\n").length;
    bytes += code.length;
    try {
      parse(code, { sourceType: "module", allowReturnOutsideFunction: true, errorRecovery: false });
      pass++;
    } catch (e) {
      fail++;
      failures.push(`${path.relative(dir, f)}: ${String(e.message).slice(0, 80)}`);
    }
  }
  results[name] = { files: files.length, pass, fail, totalLines: lines, totalKB: (bytes / 1024).toFixed(1), failures: failures.slice(0, 5) };
}
fs.writeFileSync("dev-examples/bundle-unpack/reports/syntax-validation.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 1));
