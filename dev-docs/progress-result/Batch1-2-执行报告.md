# Batch 1~2 执行报告：Bundle 结构分析（2026-12-24）

## 目标达成情况

| 任务 | 结果 |
|---|---|
| T01 建立基线 | 完成：初始化产物 + 需求文档已提交（f0308f8）；Bundle SHA-256 `d8dfea...db9848` 已记录；`npm run check` 33 输入 PASS；`npm run build` 1.41s 通过 |
| T02 工具验证 | 完成：三工具独立对比，`docs/analysis/tool-evaluation.md`；结论——自研 Babel AST 为主路径，webcrack 输出作可读参考，wakaru chunk 佐证引擎边界 |
| T03 AST 分析 | 完成：901 顶层符号 / 868 绑定 / 962 跨符号依赖边；`symbol-index.json`、`dependency-graph.json`；每个符号含位置、类型、引用、推断职责、置信度与证据 |
| T04 结构规划 | 完成：`module-map.json`（12 个候选模块）、`bundle-analysis.md`、`module-migration-plan.md`（五批迁移，首批 storage） |

## 核心结论

1. **引擎/业务分界线 L3579**：引擎区 448 符号/336KB（Three.js r180 + 支撑），业务区 453 符号/297KB（gameplay 176、config 149、rendering 67、loaders 57、ui 26、storage 11、services 5、input 6、audio 2）。
2. Rollup scope-hoisting 使成熟工具无法完整拆模块；本 bundle 主体是 325 个顶层语句的单作用域平铺，AST 符号索引是唯一可靠的模块化依据。
3. 首批迁移推荐 **storage 模块**（11 符号，纯 localStorage 封装，<1KB，边界清晰，易验证易回滚）。

## 交付物清单

- docs/analysis/tool-evaluation.md
- docs/analysis/symbol-index.json（901 符号）
- docs/analysis/dependency-graph.json（962 边）
- docs/analysis/module-map.json
- docs/analysis/bundle-analysis.md
- docs/analysis/module-migration-plan.md
- dev-examples/bundle-unpack/（原始副本 + 三工具输出 + 分析脚本 + 语法验证报告）
- dev-docs/experience/bundle-ast-analysis-pitfalls.md（4 个坑与解法）

## 未解决问题

1. `rendering`/`loaders` 模块若干大类的入度为 0/1（如 cu 30.1KB in=0）——引用主要发生在多声明符语句内部，符号粒度尚不能完全反映真实耦合，迁移时需人工核对。
2. engine-support 229 个符号归属为纯位置推断（无特征证据），精度有限——但前四批迁移不触碰引擎区，不影响执行。
3. deunbundle split 模式中文 panic 为上游 bug，已记录未修复（不在本项目范围）。

## 遗留与下一步

- Batch 3 启动前需用户评审模块划分与迁移计划（首批 storage → config/audio → ui/input → loaders/rendering/gameplay）。
- 每批迁移后立即 check + build + 浏览器实测，防止回归不可定位。
