# Bundle 代码结构分析报告（T03/T04）

- 日期：2026-12-24
- 分析对象：`src/legacy/game.bundle.js`（游戏「斩击豆腐」zangeki-tofu）
- 方法：@babel/parser + @babel/traverse 静态分析（脚本：`dev-examples/bundle-unpack/analysis/ast/analyze.mjs`）
- 数据文件：`symbol-index.json`（901 符号）、`dependency-graph.json`（962 边）、`module-map.json`
- 标注约定：所有「职责」「模块」均为**启发式推断，非原始开发者命名**；证据字段随符号记录

## 1. 产物元数据（已确认事实）

| 项 | 值 |
|---|---|
| 大小 | 654255 字节 / 3876 行 |
| SHA-256 | `d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848` |
| 构建链 | Vite 7 (Rollup) 打包 + esbuild minify（`build.minify: false` 指 Vite 不再压缩，但 Bundle 本身已是 minified 产物） |
| 顶层结构 | 325 个顶层语句 → 901 个顶层符号（多声明符拆分后） |
| 作用域绑定 | 868 个程序级绑定，4209 条引用路径，其中跨符号依赖 962 条 |
| 特征 | 头部 Vite modulepreload polyfill（S0001）；`D(this,…)` 为 esbuild 提取的 class-field 辅助函数（被 287 个符号引用） |

## 2. 引擎与业务的边界（核心结论）

顶层符号起始行呈**双峰分布**，中间行（L41~L3578）无任何顶层符号起始——它们是巨型声明（如 L40 起 134.1KB 的 `q` 对象，推断为 Three.js 着色器/常量库）的内部行：

| 区段 | 符号数 | 字节量 | 特征证据 |
|---|---|---|---|
| 引擎区 L1~L3578 | 448 | 336.1KB | three-math 26、webgl-renderer 2、resource-loading 12；类群（K 数学类 126 in 等） |
| 业务区 L3579~L3876 | 453 | 297.1KB | webgl-renderer 12、audio/storage/ranking/ui/input 特征**全部**落在此段 |

**分界线：L3579。** 引擎 = Three.js r180（README 记录，与 `Zl`/渲染特征吻合）+ 引擎侧支撑；业务 = 游戏全部逻辑。

## 3. 模块地图摘要（module-map.json）

| 推断模块 | 符号数 | 主要内容（代表符号） |
|---|---|---|
| engine-three | 172 | Three.js 核心：数学类 K、场景/材质/几何类群、着色器库 q(134.1KB) |
| engine-support | 229 | 引擎区无特征命中的支撑函数/常量 |
| rendering | 67 | 渲染视图：cu 游戏视图类(30.1KB)、Ql 渲染逻辑(26.9KB)、Ed/ou 等 |
| loaders | 57 | 资源加载：Ld 主加载器类(17.0KB，hp=new Ld)、Gu(14.3KB)、Al/Zl/Pl |
| gameplay | 176 | 游戏状态 Se、关卡/波次逻辑、豆腐/厨师实体、60fps 固定步长循环 |
| config | 149 | 字面量常量：时间 O=3600、速度/颜色/区间阈值 |
| ui | 26 | DOM UI：zf 标题切分动画(3.0KB)、Um 排行榜弹窗、um 结算、Zp 开局 |
| storage | 11 | localStorage 存档：Zd/Qd/Tf 读写、Kd/qd/Jd key、Xd/Yd 校验、nf/tf/rf 增查删 |
| services | 5 | 排行榜网络：Lf 上报服务类(4.4KB)、Af fetch 封装、kf 设备号 |
| audio | 2 | Ud 音乐播放类(2.9KB)、Gd 音效合成器(5.5KB，WebAudio 全程序化合成) |
| input | 6 | 指针/键盘监听语句、Km 暂停、qm 震动反馈 |
| infra | 1 | Vite modulepreload polyfill |

## 4. 全局共享热点（迁移风险点）

| 符号 | 引用入度 | 说明 |
|---|---|---|
| `D` | 287 | esbuild class-field 辅助函数，所有 class 都依赖；迁移 class 时必须一并带走 |
| `R` / `H` | 37 / 32 | 高频工具函数（引擎区），引擎业务两侧共用 |
| `hp` | 25 | 主渲染器实例（`new Ld`），UI/循环/渲染的枢纽 |
| `E` 等短名工具 | — | 字符串转义等 helper，D 内部也引用 |

## 5. 值得注意的架构事实

1. **音频系统全程序化合成**：Gd 用 WebAudio 振荡器/噪声实时合成全部音效（clink/soup/slice/crash 等 20+ 方法），仅背景音乐用 mp3 文件——迁移时可独立成模块，无资源文件依赖。
2. **排行榜服务含反作弊**：Lf 实现了 ticket 预取、SHA-256 操作日志摘要（`crypto.subtle`）、重试与多标签页 storage 事件同步——与 `/api/*` 服务端耦合，本项目约束不重建服务端，**该模块只整理不激活**。
3. **游戏循环**：`rh`（requestAnimationFrame 主循环）+ `Ym`（1/60 固定步长更新）+ `eh`（帧率自适应降质）为最核心业务链路，最后迁移。
4. **中文内容占比高**：文案、屏蔽词、提示语均内嵌 bundle，工具链已验证对其无影响（Babel 全量解析通过）。

## 6. 事实与推断的边界

- **已确认**（AST/字符串直接证据）：符号位置与区间、引用边、localStorage key 前缀 `zangeki-tofu:`、Three.js 渲染特征方法名、`D` 的函数体内容。
- **推断**（启发式打标）：模块归属（confidence 字段：high 6 / medium 16 / low 111 / position 类 605）、L3579 分界线（基于双峰分布 + 特征段落一致性）。
- **未知**：原始文件名、原始变量名、模块原始划分——esbuild minify 已不可逆丢失。
