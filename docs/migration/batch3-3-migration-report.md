# Batch 3.3 批量迁移报告：低风险模块清理与子系统验证（T16~T21）

- 日期：2026-12-24
- 范围：转正 + 统一分类 + 低风险批量迁移（4 个新模块 210 符号）+ 语义映射 + 统一回归
- 执行方式：Pi Agent 自动执行，人工干预 0 次

## 1. T16 上批成果转正

- brand/nickname 已标记 `sealed: true`（storage 此前已封存），重跑 Generator 三模块全部「封存跳过」且**字节不变**（SHA 校验）。
- 普通（无 --force）生成流程确认无法触碰正式源码；`--force` 显式重生成时自动备份 `.bak`。
- Skip 确认：layer-guard 的 1 个 skip 是「packages/ 无源码」的预期空表跳过，非关键路径。
- 正式源码归属：storage → Batch 3.1；brand/nickname → Batch 3.2；文件头已补「正式源码」标注。

## 2. T17 候选统一分类（`candidate-classification-3.3.json`）

**分类器两轮修正（重要）**：
1. 出边过滤修正：引擎区符号参与语义传播但不列批次——PureFunction 从 199 修正为 133，再经引擎依赖传递检查降级 12 个 EngineDependent，最终 **PureFunction 121**。
2. **别名符号盲区**：`xu=bu`（literal-Identifier 别名，2 字节）被误判 Immutable——别名语义必须跟随引用目标。修正后 xu 正确降级 StateDependent。

**最终分布**（业务区候选 429，已迁 24 不在列）：

| 语义 | 数量 | 字节 | 批次 |
|---|---|---|---|
| Immutable | 89 | 6.9KB | A |
| PureFunction | 121 | 30.9KB | A |
| EngineDependent | 12 | 9.9KB | B（引擎冻结阻塞） |
| OwnedState | 40 | 0.2KB | B（与所有者系统级迁移） |
| StateDependent | 122 | 232.6KB | B |
| SharedState | 22 | 0.1KB | C（禁迁，标注所有者） |
| SideEffect | 18 | 6.5KB | C |

四种可变情况区分已落实：绑定重赋值（write 边，禁迁）、对象属性修改（引用稳定，迁移安全，已注明）、初始化状态变化（SideEffect/顶层 call-init，单独验证）、跨系统共享（SharedState，禁迁）。14 个伪常量标记为「禁直接迁移」，保留系统级重评估路径（OwnedState 中包含 gp/Cp/Rp 等，归属 gameplay/ui 时可随系统迁移）。

## 3. T18 批量迁移：4 个新模块 210 符号

| 模块 | 符号 | 内容 |
|---|---|---|
| `src/config/constants.js` | 83 | 业务区全部 Immutable 字面量 |
| `src/shared/helpers.js` | 107 | 散装纯函数 + DOM 查询包装 Z + DOM 绑定元素（rp/ip/…） |
| `src/services/api.js` | 12 | Tf/Af/jf/Mf/Nf/$f/wf/Ef + 4 个 localStorage key |
| `src/ui/share.js` | 8 | 分享文案/链接/画布生成链 + 标题动画辅助 |

- Generator 新增：**模块间 import 自动推导**（share→helpers/brand/services、services→storage 链路自动生成）；**顶层函数声明**切割（hf/gf）。
- 工作副本净移除 **40.9KB**（651141→611417B，缩减 6.3%），字符守恒 + babel 解析 + 零残留断言全过。
- sealed 模块零触碰；rp（DOM 元素，初始化敏感）保守留 bundle。

### 过程中发现并修复的两个正确性问题（如实记录）

1. **TDZ 初始化顺序**：首版 helpers 符号顺序错乱（Z 被 concat 到末尾，而 rp=Z(...) 在前）→ `Cannot access 'Z' before initialization` 页面失败。修复：**所有新模块符号按原文位置排序**（保持原初始化顺序）；generator 对已存在未封存文件的跳过保护拦截了坏产物扩散，`--force` 重新生成后浏览器验证通过。
2. **--force 覆盖 sealed 模块头注释**：--force 重写 sealed 模块时丢失「正式源码」标注（导出内容无损）——从 .bak 恢复 + generator 头注释逻辑修正。教训已沉淀：--force 对 sealed 模块虽显式但仍应保留其标注语义。

## 4. T19 语义名称映射

新模块尾部生成「符号语义映射表」（原始名 → 推断语义名，39 个重点符号已命名：如 `Tf→readWriteLocalStorage`、`Af→fetchApiJson`、`Hf→buildShareResultText`、`af→formatTofuPercent`、`Z→querySelector`），其余标注待命名。原始符号导出名不变（bundle 引用零修改），全部标注「AI 推断，非原始开发者命名」。

## 5. T20 统一回归（10/10）

| 验收项 | 结果 |
|---|---|
| 原始 Bundle SHA-256 | PASS（`d8dfea...db9848`） |
| Generator 幂等性 | PASS（重复生成字节一致） |
| Sealed 模块保护 | PASS（3 模块封存跳过 + 隔离测试） |
| Storage/Config 已有模块回归 | PASS（9/9 + 10/10） |
| 新模块单测 | PASS（batch3-3 共 11 用例：constants 抽查/helpers 纯函数/services fetch mock/share 文本与链接） |
| 新模块真实调用证据 | PASS（dev 页面 73.2% 渲染 + 游戏运行 + 记录弹窗，全部走新模块链路） |
| Dev 浏览器回归 | PASS（开始游戏 → run 视图/HUD 100.0%/289cm、练习弹窗 5 区间、console 干净） |
| Dist 浏览器回归 | PASS（73.2% + 标题 + 0/30 资源失败 + console 干净） |
| Build | PASS（2.57s） |
| 单批回滚验证 | **PASS（字节级）**：main.js 切回原始 bundle → build 产物 `index-CGlqwIAO.js` 与迁移前基线哈希完全一致；已恢复工作副本入口 |

测试总账：`node --test` 30 tests / **29 pass / 0 fail** / 1 预期 skip。

## 6. T21 工程化进度统计（字节口径：已迁符号 init 文本在原文中的字节数，不含 import 头/注释/生成器辅助代码）

| 指标 | 值 |
|---|---|
| 累计已迁移业务符号 | 234 / 453（51.7%） |
| 累计已迁移业务代码 | **39.4KB / 297.1KB（13.2%）** |
| 剩余业务代码 | 257.7KB（多为 StateDependent 大类：渲染/加载/游戏核心） |
| 正式源码模块 | 3 sealed + 4 本批（验收后转正） |
| 未解决阻塞 | `Xd→j`（storage 完整化）、EngineDependent 12 符号（引擎批次） |
| 本批耗时 | ~60 分钟，人工干预 0 次 |
| 工作副本体积 | 597.1KB（原始 635.9KB，-6.1%） |

**效率**：本批 210 符号 / ~60 分钟 ≈ **210 符号/小时**（3.1：7.7 → 3.2：18 → 3.3：210，批量闭包迁移模式生效）。符号数量与字节占比的差距（51.7% vs 13.2%）如实反映：已迁部分以常量与小函数为主，Rendering/Gameplay 大类（StateDependent 232.6KB）是后续主战场。

## 7. 已知语义盲区（如实申报）

helpers.js 含 34 个顶层浏览器初始化符号（DOM 绑定 rp/ip/…、`Jp=matchMedia(...)`）——求值时机与原 bundle 等价（module defer 下浏览器 API 就绪），dev/dist 实测无回归；但语义上属应用装配层而非工具函数，建议下批拆出 `src/ui/dom-bindings.js` 或随 ui 子系统重组。分类器已补「顶层浏览器调用」检测建议记录。

**按停止条件：低风险批量迁移完成，停止执行。未进入 Rendering/Gameplay/引擎替换/TS 转换。**
