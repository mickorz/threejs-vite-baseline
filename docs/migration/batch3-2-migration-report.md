# Batch 3.2 批量模块迁移报告（T11~T15）

- 日期：2026-12-24
- 范围：生成器语义冻结 + 生产环境验证 + Config 候选分组 + 批量迁移实验（brand + nickname 两组）
- 执行方式：Pi Agent 自动执行，人工干预 0 次

## 1. 生成器语义冻结（T11）——正式源码独立可编辑

三层文件模型落地（详见 `generator-semantics.md`）：

| 层 | 文件 | Generator 行为 |
|---|---|---|
| L1 原始事实源 | game.bundle.js（SHA 冻结） | 只读；运行前校验 `sourceSha256`，不符拒绝执行 |
| L2 工作副本 | game.bundle.app.js | 全量重建、幂等（同输入字节级同输出） |
| L3 正式源码 | sealed 模块（storage/records.js） | **不覆盖**；`--force` 时先备份 `.bak.js` |

**隔离测试通过**：向 records.js 追加开发者注释 → 重跑 Generator → 注释保留（「封存跳过」日志）、app 副本重建且两次生成 SHA 一致（幂等）。manifest v2 校验生效：符号重名 / 跨模块重复迁移 / 切割区间重叠全部 fail-fast。

**回答评审核心问题**：修改 records.js 后再迁移新模块，修改**不会被覆盖**——sealed 模块被 Generator 明确跳过，且新批次的切割在 L1 原文上进行，与已迁模块无交集。当前 `src/storage/records.js` 已是真正的可维护源码，不再是生成物。

## 2. 生产环境验证（T12）——补齐 Dev-only 缺口

- `npm run build` + `vite preview`（4173 落在 Windows 排除端口段 4168-4267，EACCES；改用 5273）
- dist 场景全过：启动无 error/warn、预置存档 → 「个人最佳 73.2%」渲染（storage 新模块生产路径）、rf 清理生效、**0/30 资源失败**

## 3. Config 候选分组（T13，`config-classification.md`）

业务区 config 标签 36 符号的最终分类：**MUTABLE-STATE 14（禁迁）**、static-constant 18、data-table 4、函数 2（gf/hf）。

**关键发现（印证评审预警）**：初版分类未检查 write 边，gp/Cp/Rp/Up 等 14 个**可变运行时状态**被误标为常量——若迁移，bundle 内的重新赋值（`gp=performance.now()` 等）会因 ESM 只读绑定直接 TypeError 崩溃。修正：依赖图必须按 read/write 边类型做迁移判定。本批未强行凑满任何数字。

## 4. 批量迁移实验（T14）

**一次迁移 15 符号 2 个新模块**（对照 3.1 的 9 符号 1 模块）：

| 模块 | 符号 | 类型 | 验证目的 |
|---|---|---|---|
| `src/config/brand.js` | Bf/Vf/Gf/Kf/qf/Jf/Yf/Xf/Zf（9） | 纯字面量 | A 类：基础声明批量迁移 |
| `src/config/nickname.js` | df/ff/pf/mf/hf/gf（6） | 常量+正则+纯函数，**模块内闭包完整**（gf→df,ff,hf→pf,mf） | B 类：函数模块独立化；C 类：模块内引用与初始化顺序 |

机制复用证明：仅扩展了 Generator 对**顶层函数声明**的支持（hf/gf 是 FunctionDeclaration，原实现只认 var 声明），manifest 驱动流程、守恒校验、sealed 保护全部原样生效。工作副本净移除 1656B，import 头 3 行（bundle 同时引用 3 个模块 = 跨模块引用验证），字符守恒 + babel 解析 + 零残留断言全过。

**storage 零触碰**（sealed 跳过 + git diff 确认）；Scope 外模块未修改。

## 5. 验收（T15，10/10 通过）

| 验收项 | 结果 |
|---|---|
| 原始 Bundle SHA-256 不变 | PASS（`d8dfea...db9848`） |
| 已迁正式源码不被覆盖 | PASS（sealed 隔离测试 + git diff 零改动） |
| 迁移生成可重复 | PASS（幂等性字节级验证） |
| Storage 回归测试 | PASS（9/9） |
| 新模块单元测试 | PASS（brand 9 断言 + nickname 10 用例，含屏蔽词/豁免/规范化路径） |
| 新模块运行时调用证据 | PASS（dev 页面 vite 模块图内 `gf('豆腐剑士')→'豆腐剑士'`、`gf('fuck')→null`、`df→'无名'`） |
| Dev 浏览器回归 | PASS（启动/最佳成绩/console 干净） |
| Dist 浏览器回归 | PASS（同场景全过，0/30 资源失败） |
| Build | PASS（2.54s） |
| 零范围外修改 | PASS |

## 6. 效率对比（评审关注）

| 指标 | Batch 3.1 | Batch 3.2 | 变化 |
|---|---|---|---|
| 迁移符号数 | 9 | 15 | +67% |
| 实际用时 | ~70 分钟（含依赖图重大修复） | ~50 分钟 | -29% |
| 人工干预 | 0 | 0 | 持平 |
| 新增工具开发 | 迁移脚本全套 | 仅扩展函数声明支持（~20 行） | 边际成本大幅下降 |
| 阻塞符号 | Xd→j（1 组） | 无（候选组按闭包完整性选择） | — |

**效率结论**：单符号分钟数从 ~7.8 降至 ~3.3，核心原因是依赖图修复后闭包判定可信 + 生成器机制泛化。下批（3.3 services/音频）预计继续下降。

## 7. 遗留与下一步

1. brand/nickname 两组本批为 `sealed: false` 生成物——**验收转正建议**：若本报告通过评审，下批启动时在 manifest 中标记 `sealed: true`（流程自动完成转正）。
2. data-table 4 符号（bs/Qs/$s/Xu）引用面未核验，留后续批次。
3. `Xd→j` 阻塞未解除（按评审要求不强行处理）。
4. Windows 排除端口段导致 preview 4173 不可用（环境问题，用 5273；如需修复可 `netsh int ipv4 add excludedportrange` 管理或调整 vite.config preview 端口——建议后续把 preview 端口改出排除段并更新文档）。

**按停止条件：本批完成，停止执行，未提前启动 Rendering/Gameplay/引擎独立化。**
