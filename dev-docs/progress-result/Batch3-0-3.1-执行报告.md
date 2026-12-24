# Batch 3.0~3.1 执行报告：迁移机制与 Storage Golden Sample（2026-12-24）

## 范围声明

严格限定于迁移机制验证 + storage 首批迁移；未触碰 config/audio/UI/gameplay/引擎独立化/TS 化。验收后停止，等待评审。

## 交付清单

| 交付物 | 位置 |
|---|---|
| 模块分类核对 | docs/analysis/module-classification-check.md（T05：453vs499 差异 = 46 个引擎区特征标签；12vs9 = 口径差异；primaryModule 唯一已验证） |
| 运行基线 | docs/validation/runtime-baseline.md（T06：迁移前启动/交互/console/localStorage/刷新全记录） |
| 迁移清单 | docs/migration/migration-manifest.json（9 切出 + 6 项阻塞原因 + 4 条不变式） |
| 迁移工具 | scripts/migrate-bundle.mjs（清单驱动、守恒校验、审计 diff 输出） |
| Storage 模块 | src/storage/records.js（9 导出，init 逐字节同源） |
| 工作副本 | src/legacy/game.bundle.app.js（生成物，原文 0 处定义残留 + import 头） |
| 单元测试 | tests/storage-records.test.mjs（9 用例 9 PASS） |
| 迁移报告 | docs/migration/storage-migration-report.md |
| 审计存档 | dev-examples/batch3-storage/（migrate-diff.txt、基线/迁移后截图） |

## 关键决策记录

1. **依赖图漏边修复（评审问题 2 证实）**：declarator 位置反查因 `name=` 前缀偏移丢边 962→修复为绑定名映射后 4206 边；修复后才敢做迁移闭包判定。
2. **生成式工作副本机制**：冻结原文 + 清单驱动生成 app 副本，同时满足 SHA 不变 / check 全绿 / 新模块真实运行 / 一行回滚 / 批次复用五项要求。
3. **闭包划界**：`Xd→j`（gameplay 区域表）为硬阻塞，最大独立闭包 9 符号；$d/nf 留 bundle（bundle 内经 import 引用新模块，调用链仍走新代码）。

## 验收结果（T10 全过）

SHA-256 不变 / check PASS / build PASS（2.2s）/ 单测 9/9 / 浏览器集成（73.2% 个人最佳渲染走新模块链路 + rf 清理生效 + console 无 error）/ 静态+运行双重调用证据 / 无范围外修改 / 一行可回滚。

## 指标（用户最关注三项）

- 迁移正确性：成立（双重证据）
- 迁移可复用性：高（下批 = 改清单 → 重跑脚本 → 同构测试）
- 人工干预：0 次

## 遗留

1. Xd→j 阻塞 storage 完整化（待 3.6 或显式注入）
2. minify 原名可读性（建议 3.2+ 引入语义名 re-export 映射）
3. 工作副本为生成物入库，随批次推进体积递减

**按停止条件：验收完成，停止执行，等待评审。未进入 Batch 3.2。**
