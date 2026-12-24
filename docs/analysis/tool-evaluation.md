# 工具选型报告：Bundle 结构分析工具对比（T02）

- 日期：2026-12-24
- 测试对象：`src/legacy/game.bundle.js`（654255 B，SHA-256 `d8dfea...db9848`，Vite/Rollup + esbuild minify）
- 原则：三工具独立运行、输出隔离、不覆盖原始文件；时间盒限定，不做长期工具研究
- 原始输出存档：`dev-examples/bundle-unpack/analysis/{webcrack,wakaru,deunbundle}/`

## 结论先行

**主路径选定 Babel AST 自研分析**（已产出 901 符号索引），webcrack 输出作为 Batch 3 阶段的可读参考文本，wakaru 的 chunk 拆分用于 Three.js 边界佐证。三个工具都无法完整恢复 Rollup scope-hoisting 后的原始模块结构——这是产物形态决定的，不是工具缺陷。

## 对比结果

| 指标 | webcrack 2.16.0 | wakaru 1.18.0 (Rust) | deunbundle 0.2.0 (Rust/OXC) |
|---|---|---|---|
| 耗时 | 11.4s | 24.8s | split: panic / --no-split: ~10s |
| 输出 | 单文件 deobfuscated.js（32970 行 / 896.6KB） | 9 文件（8 chunk + entry，共 35403 行） | --no-split 单文件（19061 行 / 759.9KB） |
| 语法正确性 | PASS（babel 全量解析） | 9/9 PASS | PASS（仅 --no-split） |
| 可读性 | 最好：结构还原 15014 处（序列表达式→语句、控制流平整化） | 中：仅格式化 + 拆分，变量仍是单字母名 | 中：OXC codegen 纯格式化，无结构还原 |
| 模块识别 | 无（未发现模块边界，整体单文件输出） | **有效但有限**：拆出 8 个独立 chunk；entry 仍 34746 行 | split 模式崩溃；无从评估 |
| 语义正确性 | 未发现明显改写（无 evaluate 类激进变换生效） | 未发现 | 未发现 |
| 自动化能力 | CLI/API 均可（npx webcrack in -o out） | CLI（npx @wakaru/cli in --unpack -o out） | CLI（cargo 安装） |

## 关键发现

1. **Rollup scope-hoisting 是拆分的根本障碍**：产物把所有模块平铺进单一作用域（325 个顶层语句），没有 webpack 式模块注册表。wakaru 的启发式只能拆出独立 chunk（如动态导入块、共享块），主体 34746 行仍挤在 entry。
2. **wakaru 拆分结果有分析价值**：`chunk_He.js` 是 Three.js 的导出聚合（含 `glslVersion`、`depthPacking`、`format`、`minFilter` 等引擎特征导出名），`chunk_df.js` 是游戏业务常量（昵称正则、屏蔽词表）——佐证了引擎/业务的边界位置。
3. **deunbundle 存在中文内容 bug**：`thread 'main' panicked at src\splitter\mod.rs:908:24: end byte index 300 is not a char boundary; it is inside '快'`——Rust 按字节切片切进多字节 UTF-8 字符，对本 bundle（含大量中文文案）确定性崩溃。`--no-split` 路径绕过该代码可用。
4. **无工具恢复语义命名**：esbuild minify 后原始标识符已丢失，三工具输出的变量名仍是单字母；可读性提升仅来自格式化与结构还原。真正的命名恢复只能靠人工/语义分析（Batch 3 的工作）。

## 对后续 Batch 的建议

- **阅读代码用 webcrack 输出**（结构还原后最易读），Batch 3 迁移时对照原 bundle 逐段核对。
- **引擎边界确认用 wakaru chunk**，不再重复分析。
- **一切量化结论以自研 AST 分析为准**（`docs/analysis/symbol-index.json`、`dependency-graph.json`）。
- deunbundle 本项目不再投入（崩溃 bug 上游问题，收益不高于 webcrack）。

## 复现命令

```bash
# webcrack
npx webcrack dev-examples/bundle-unpack/original/game.bundle.js -o dev-examples/bundle-unpack/analysis/webcrack -f
# wakaru
npx @wakaru/cli dev-examples/bundle-unpack/original/game.bundle.js --unpack -o dev-examples/bundle-unpack/analysis/wakaru
# deunbundle（cargo install --git https://github.com/xgg-2/deunbundle）
deunbundle dev-examples/bundle-unpack/original/game.bundle.js --out dev-examples/bundle-unpack/analysis/deunbundle --no-split
# 语法验证
node dev-examples/bundle-unpack/analysis/ast/validate-outputs.mjs
```
