# 需求文档：Three.js 工程化实验 — Bundle 结构分析与模块化整理（Batch 1~2）

- 日期：2026-12-24
- 状态：已确认，执行中
- 上游输入：Vite 基线工程（已推送 https://github.com/mickorz/threejs-vite-baseline.git ）
- 目标 Bundle：`src/legacy/game.bundle.js`（654255 字节 / 3875 行，游戏「斩击豆腐」zangeki-tofu）

## 背景与目标

Vite 基线工程已跑通（dev / build / preview / check 全绿）。现在进入真正的工程化阶段：**不再开发通用解包器**，直接针对当前 Bundle 做代码结构分析与模块化整理，把 `src/legacy/game.bundle.js` 从大型混合文件逐步变成职责清晰的 Three.js 开发工程。

核心验收观：**不是能不能再次运行游戏，而是能不能在不破坏现有行为的前提下实现代码可维护化。**

## Batch 划分（总览）

| 阶段 | 任务 | 预计耗时 |
|---|---|---|
| Batch 1 | 第三方工具验证与代码结构分析 | 30~60 分钟 |
| Batch 2 | 识别引擎及业务代码边界 | 30~60 分钟 |
| Batch 3 | 业务模块化整理与依赖调整 | 2~3 小时 |
| Batch 4 | 工程质量与运行验收 | 30~60 分钟 |

本批执行 Batch 1~2（任务 T01~T04），Batch 3 执行方案待用户评审后启动。

## T01 建立基线

1. 确认当前代码已保存到 Git。
2. 记录原始 Bundle 的 SHA-256。
3. 验证当前工程的构建和启动。
4. 保留基准版本，不覆盖原始文件。

## T02 第三方工具验证

1. 调研并测试 Wakaru、deunbundle、webcrack。
2. 各工具输出放在独立目录。
3. 比较语法正确性、可读性和分析能力。
4. 输出工具选型报告。
5. 设置时间上限，不因工具无法完整恢复模块而长期停滞；若三个工具都无法有效识别 Vite/Rollup 模块边界，直接转 Babel AST 分析。

## T03 AST 结构分析

1. 使用 Babel Parser 和 Traverse 分析代码。
2. 建立顶层符号索引。
3. 分析作用域、引用关系和依赖关系。
4. 区分已确认事实与 AI 推断。
5. 识别第三方库代码和应用职责分类。

## T04 工程结构规划

1. 生成候选模块地图。
2. 标明模块间的依赖、共享状态和副作用。
3. 识别循环依赖和高风险模块。
4. 生成渐进式模块迁移执行计划。
5. 推荐一个边界清晰、低风险的首批迁移模块。

## 交付物

- `docs/analysis/tool-evaluation.md`
- `docs/analysis/symbol-index.json`
- `docs/analysis/dependency-graph.json`
- `docs/analysis/module-map.json`
- `docs/analysis/bundle-analysis.md`
- `docs/analysis/module-migration-plan.md`

## 约束

- 不修改原始 Bundle。
- 不一次性重构整个业务。
- 不强制转换全部代码为 TypeScript。
- 不引入新的渲染框架。
- 不重建缺失的服务端逻辑。
- 不添加未经授权的游戏素材。
- 所有结论必须附带可核查的分析依据。
- Batch 3 迁移原则：常量与独立工具 → 基础设施 → 应用表现层 → 游戏业务系统 → TS 化；每迁移一个模块立即构建与运行验证。

## 分析环境记录

- Node.js：v24.18.0
- npm registry：npmmirror
- Bundle SHA-256：`d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848`
- Bundle 特征：Vite/Rollup 构建（头部含 modulepreload polyfill）、esbuild minify（单字母变量名、方法名保留）、单 IIFE、内部含 Three.js r180 引擎与游戏业务代码

## Batch 3 目标结构（预定义，待评审）

```text
src/
├── main.js
├── legacy/
├── core/          通用工具与常量
├── rendering/     渲染与场景
├── gameplay/      游戏规则与状态
├── entities/      游戏实体
├── systems/       跨切面系统
├── loaders/       资源加载
├── input/         输入处理
├── audio/         音频
├── ui/            HTML UI
├── storage/       本地存储
├── services/      网络 / 排行榜服务
└── config/        配置常量
```

## 验收标准（今日 25% 里程碑）

- 原始工程仍然正常运行
- 完成第三方分析工具评估
- 形成完整的代码结构索引
- 明确引擎与业务模块的边界
- 至少完成一个低风险模块的独立化验证
- 模块迁移后没有运行回归
- `npm run build` 正常通过
- 工程结构文档完整
