# 渐进式模块迁移计划（T04）

- 日期：2026-12-24
- 前置：`bundle-analysis.md`（结构地图）、`module-map.json`（符号→模块归属）
- 原则：由低风险到高风险分五批；**每迁移一个模块立即构建 + 运行验证**；不一次性重写

## 迁移总策略

从 Bundle（`src/legacy/game.bundle.js`）中**按符号区间切出**代码，放入独立模块文件，`src/main.js` 引入。切分单位 = symbol-index.json 中的符号（字节区间精确）。每批完成后：

```bash
npm run check      # 基线一致性（33 输入不变）
npm run build      # 构建通过
npm run dev        # 浏览器实测核心流程（开局→游玩→结算）
```

## 第一批（低风险验证）：storage 本地存储模块

**目标符号**（module-map: storage，11 个，全部位于 L3875）：
`Kd/qd/Jd`（key 常量）、`Zd`（读）、`Qd`（写）、`Tf`（安全读写）、`Xd/Yd`（校验）、`$d/nf/tf/rf`（日志增查删）、`af`（格式化辅助，如被引用则一并带走或参数化）

**选型理由**：
1. 纯 localStorage + JSON 序列化，无游戏状态、无 DOM、无引擎依赖；
2. 引用边界清晰（入度最高的 `Qd` 仅 16 个引用方，全部在业务区尾部）；
3. 体量小（合计 < 1KB），失败易回滚；
4. 行为可验证：开局→结算后刷新页面，记录/最佳成绩应保留。

**产出**：`src/storage/records.js`（命名可议），原 bundle 中符号以 import 替代——**注意**：此步会修改 legacy 产物的引用方式，属 Batch 3 正式开工的第一刀，验证通过后再继续。

## 第二批：config 常量 + audio 音频

- config（149 个字面量常量）：按引用归属拆 `src/config/`（游戏时长 O=3600、阈值、颜色表）；引擎区常量不动。
- audio（Ud 音乐类 + Gd 音效合成器，8.4KB）：零资源依赖（除 title/run.mp3 路径常量），可整体搬 `src/audio/`。

## 第三批：ui + input

- input：指针/键盘监听语句群（L3875，~2KB）→ `src/input/`。
- ui：zf 切分动画、Um/um/Bm 弹窗与结算 → `src/ui/`。注意 ui 引用 hp（主渲染实例）与服务 Lf，接口以参数传入，避免全局 import 顺序问题。

## 第四批：loaders + rendering + gameplay（高风险）

- loaders：Ld/Gu/Al/Zl/Pl 资源加载链 → `src/loaders/`。
- rendering：cu 视图类(30.1KB)、Ql(26.9KB) → `src/rendering/`。
- gameplay 最后：Se 游戏状态机、波次/关卡、主循环 rh/Ym/eh → `src/gameplay/`。此批触碰 D(287 引用) class-field helper 与引擎交互面，需逐符号迁移+每步验证。

## 第五批：TypeScript 化（可选，行为稳定后）

仅在四批完成且无回归后进行，`checkJs` 渐进补类型；不强制全量 TS。

## 风险清单

| 风险 | 影响 | 缓解 |
|---|---|---|
| esbuild 执行顺序依赖 | 顶层语句有隐式先后依赖（如 helper D 置顶） | 迁移时保持原相对顺序；import hoisting 天然保证定义先于使用 |
| 多声明符巨型语句拆分 | L3870 一条语句含 31 个 declarator（43.4KB），拆散易漏 | 按符号字节区间机械切分，切后 `node --check` + diff 字符数守恒校验 |
| 循环引用 | storage↔services、ui↔gameplay 存在双向引用 | ESM 允许循环 import，但初始化顺序敏感——迁移后必须实测运行 |
| 引擎区误动 | 448 个引擎符号中 229 个 engine-support 归属为推断 | 前四批只动业务区（L3579+），引擎区不碰 |

## 循环依赖与共享热点

- `D`（287 引用）随第一批 class 迁移时复制到 `src/core/class-field.js`，不做去重优化。
- hp 主渲染实例为全局单例，迁移期保留在 main.js 组装层，模块经参数接收。
- services（Lf 排行榜）依赖未重建的服务端——迁移为独立模块但保持可禁用（fetch 失败静默，现状即如此）。

## 今日已完成（Batch 1~2）

- [x] T01 基线：commit f0308f8、SHA-256 记录、check/build 验证
- [x] T02 工具评估：webcrack/wakaru/deunbundle 对比（`tool-evaluation.md`）
- [x] T03 AST 分析：901 符号 / 962 依赖边（`symbol-index.json`、`dependency-graph.json`）
- [x] T04 结构规划：`module-map.json` + 本计划
- [ ] 第一批 storage 迁移执行（待用户评审本计划后启动 Batch 3）
