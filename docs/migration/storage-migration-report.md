# Storage 模块迁移报告（Batch 3.0~3.1，T07~T10）

- 日期：2026-12-24
- 范围：仅 storage 首批迁移（Golden Sample），未触碰 config/audio/UI/gameplay/引擎/TS 化
- 执行方式：Pi Agent 自动执行，人工干预 0 次（评审裁决即本批输入）

## 1. 局部依赖审计（T07）

依赖图漏边修复（见 `docs/analysis/module-classification-check.md` 修订记录）后，对 16 个 storage 相邻符号做逐个闭包复核：

| 符号 | 外部依赖（refsOut） | 判定 |
|---|---|---|
| Kd/qd/Jd（key 常量） | 无 | 迁出 |
| Yd（数值校验） | 无 | 迁出 |
| Zd（安全读取） | 无 | 迁出 |
| Qd（安全写入） | 无 | 迁出 |
| ef（成绩比较） | 无 | 迁出 |
| tf（读最佳） | qd,Yd,Zd（集合内） | 迁出 |
| rf（清理） | Kd,qd,Jd（集合内） | 迁出 |
| **Xd（记录校验）** | **j（gameplay 区域表）+ Yd** | **留 bundle（阻塞）** |
| $d（读日志） | Kd,Xd,Zd（经 Xd 间接依赖 j） | 留 bundle |
| nf（写日志） | Kd,qd,Qd,$d,ef,tf | 留 bundle |
| af/of/sf/cf（格式化） | j 或跨模块共享 | 留 bundle |

**审计结论**：最大可独立闭包 = 9 个符号（Kd/qd/Jd/Yd/Zd/Qd/ef/tf/rf）。`Xd→j` 是硬阻塞：j 为 gameplay 区域配置，若迁 j 则范围失控，若参数化 Xd 则修改行为路径，均违背 Golden Sample 原则。被切符号全部满足：零 constantViolations（无共享可变状态）、顶层声明无副作用、多声明符语句内位置已由 AST 精确定位。

## 2. 迁移机制（Batch 3.0 核心产出）

**生成式工作副本**机制，同时满足「原 Bundle SHA 不变 / check 全绿 / 新模块真实参与运行 / 可回滚 / 可复用」：

```text
docs/migration/migration-manifest.json   迁移清单（符号名+职责+阻塞原因+不变式）
        ↓ node scripts/migrate-bundle.mjs
src/legacy/game.bundle.app.js            工作副本 = 冻结原文 − 切出声明 + import 头（生成物，入库）
src/storage/records.js                   独立模块 = 切出声明逐字节复制 + export const 前缀
src/main.js                              改为 import 工作副本（回滚 = 此行改回原 bundle）
```

关键设计：
1. **冻结原文不修改**：`src/legacy/game.bundle.js` 字节不变，`npm run check`（33 输入含 bundle SHA）继续全绿——原 Bundle 完整性基线无损。
2. **同名绑定零改引用**：切出符号保留 minify 原名，bundle 内其余引用处（$d/nf/tf/按钮 handler 等）通过 import 同名绑定自动指向新模块，一行未改。
3. **机械可审计**：脚本输出切割 diff（`dev-examples/batch3-storage/migrate-diff.txt`）+ 字符守恒校验（654255 − 651141 原文：净移除 609B + import 76B）+ babel 解析校验；records.js 的 init 文本与原文逐字节一致。
4. **批次可复用**：Batch 3.2+ 只改 manifest 清单重跑脚本，无需新工具。

**模块接口**（`src/storage/records.js`）：`Kd/qd/Jd`（key 常量）、`Yd`（校验）、`Zd/Qd`（读写）、`ef`（比较）、`tf`（读最佳）、`rf`（清理）。职责注释为 AI 推断，已标注。

## 3. 验证结果（T09）

### 单元测试（`tests/storage-records.test.mjs`，node:test，mock localStorage）

| 场景 | 结果 |
|---|---|
| 导出清单完整性（9 符号类型断言） | PASS |
| 无存档读取 → null | PASS |
| 正常读写 round-trip | PASS |
| 已有存档兼容（真实格式 + 非法字段校验路径） | PASS |
| 损坏 JSON → 静默 null | PASS |
| 写入失败（setItem 抛异常）→ 静默无外泄 | PASS |
| ef 比较语义（4 断言） | PASS |
| rf 清理（主 key + 遗留 key，不误伤他人） | PASS |
| 无内存状态（刷新一致性结构保证） | PASS |

**9/9 PASS**（`node --test tests/storage-records.test.mjs`）。

### 浏览器集成（chrome-use 真实 Chrome，dev origin 隔离）

| 场景 | 结果 |
|---|---|
| 迁移后页面启动（工作副本入口） | PASS，console 无 error/warn |
| 预置合法存档（left:7321）→ 刷新 → 标题页 | **PASS：「个人最佳 73.2%」**——`Bm→tf→Zd→Yd` 全链路走新模块，数值精确吻合 |
| 游玩记录区 | 「还没有游玩记录」= Xd 校验正确拒绝伪造的不完整记录（预期行为，非回归；Xd 本刀未迁，仍在 bundle） |
| 删除记录两次确认 → rf | **PASS：zangeki-tofu:log:6 与 best:6 全部清除**；残留 `zangeki-tofu:me` 为排行榜服务 key，本不在 rf 清理范围（迁移前后一致） |

### 新模块调用证据

1. 静态：工作副本中被切符号定义 **0 处残留**（grep 断言），import 头存在；构建产物含模块代码。
2. 运行：73.2% 个人最佳渲染（tf/Zd/Yd 执行）与 rf 清理生效（rf 执行）均为运行时行为，仅能由新模块产生——工作副本中已无这些符号的任何定义副本。

## 4. 最终验收（T10）

| 验收项 | 结果 |
|---|---|
| 原始 Bundle SHA-256 不变 | PASS（`d8dfea...db9848`，迁移前后一致） |
| npm run check | PASS（33 输入） |
| npm run build | PASS（2.2s，产物 820.40KB） |
| 真实浏览器启动及核心交互 | PASS（启动/开始游戏/记录弹窗/删除记录/刷新恢复） |
| Storage 独立模块测试 | PASS（9/9） |
| 新模块调用证据 | PASS（静态 + 运行双重证据） |
| 范围外模块修改 | 无（records.js 9 符号 + main.js 入口行 + 生成物） |
| 独立回滚能力 | PASS（main.js 改回 `import './legacy/game.bundle.js'` 即回迁移前状态；工作副本与模块文件为生成物可随时重建） |

## 5. 复用性评估（三项核心指标）

| 指标 | 评估 |
|---|---|
| 迁移正确性 | 双重证据（静态 0 残留 + 运行数值吻合）成立；机制保证「同名绑定 + 逐字节切割」，人工判断集中在闭包划界 |
| 迁移可复用性 | 高：下批迁移 = 更新 manifest 清单 → 重跑 migrate-bundle.mjs → 跑同构测试模板 → 同构浏览器场景表。已验证的点：多声明符切割、import 头注入、守恒校验均已在脚本中泛化 |
| 人工干预成本 | 本批 0 次干预；闭包划界（如 Xd→j 阻塞识别）依赖依赖图质量，依赖图漏边修复后可信度已大幅提升 |

## 6. 阻塞与遗留

1. `Xd→j`（gameplay 区域表）阻塞 storage 模块完整化（$d/nf/tf 中 tf 已迁，$d/nf 留 bundle）——待 gameplay 迁移批（3.6）或引入显式注入接口后解决。
2. minify 原名（Kd/Zd 等）可读性差——按 Golden Sample 原则保留；建议 Batch 3.2+ 引入「旧名→语义名」映射表（在模块层 re-export 语义名，bundle 引用不变），本批未做以保持最小变更。
3. 工作副本 `game.bundle.app.js` 为生成物入库（651KB），Vite build 直接依赖它；后续批次重复生成后体积将逐步缩小。

## 7. 用时与工作量

- 实际用时：约 70 分钟（评审后单批，含依赖图漏边修复）
- 新增/修改文件：manifest 清单、migrate-bundle.mjs（迁移工具）、records.js（模块，生成）、game.bundle.app.js（生成）、main.js（1 行）、单测 9 用例、4 份文档
- 人工干预：0 次
