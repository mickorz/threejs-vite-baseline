# Config 候选模块分类报告（T13，Batch 3.2）

- 日期：2026-12-24
- 数据源：symbol-index / dependency-graph（4206 边，含 write 类型边）
- 范围：业务区 config 标签 36 符号（依赖图修复后的数字）；评审要求「不强行凑满 149 个」，本报告按符号证据分类

## 分类结果（write 边过滤后）

| 类别 | 数量 | 符号 | 迁移判定 |
|---|---|---|---|
| **MUTABLE-STATE（禁迁）** | 14 | jl, du, fu, gp, Cp, Rp, zp, Up, Wp, Kp, Cm, Mm, Gm, $m | **禁止迁移**：存在 write 引用（如 `gp=performance.now()`、`Up=++Wp`），是游戏运行时可变状态（计时器/标志位）。迁出后 ESM import 绑定只读，bundle 内重新赋值将直接 **TypeError 崩溃** |
| static-constant | 18 | Os, ks, Xc, _l, xl, Hu, Uu, qu, Ju, Yu, nd, df, ff, pf, mf, Ef, Bf, Vf | 纯字面量（数值/正则/字符串），零 write；按闭包分组后可迁 |
| data-table | 4 | bs, Qs, $s, Xu | 数组/对象字面量表；本批不动（引用面未逐一核验） |
| function-with-deps（config 标签外但闭包完整） | — | gf, hf | 函数，依赖全部在候选组内，见下方分组 |

**关键教训（印证评审 T13 预警）**：初版分类未检查 write 边时，14 个可变状态变量被误标为「静态常量」——若按初版分类迁移将导致运行时崩溃。依赖图必须使用 read/write 边类型做迁移判定。

## 本批进入迁移的候选组（闭包审计通过）

### 组 1：`src/config/brand.js` —— 分享与品牌展示常量（9 符号，A 类样本）

`Bf`（标题「斩击豆腐」）、`Vf`（分享 hashtag）、`Gf/Kf/qf`（分享画布尺寸 1080/1350/1050）、`Jf/Yf/Xf`（背景/前景/辅助色）、`Zf`（站点域名）

- 全部字面量；零外部依赖；零 write
- 引用方：`Qf/ep/Hf/zm`（分享图生成链，留在 bundle，经 import 引用）

### 组 2：`src/config/nickname.js` —— 昵称校验逻辑（6 符号，B+C 类样本）

`df`（默认名「无名」）、`ff`（昵称格式正则）、`pf/mf`（屏蔽词正则）、`hf`（屏蔽词检测，依赖 pf/mf）、`gf`（昵称清洗校验，依赖 df/ff/hf）

- **模块内闭包完整**（gf→df,ff,hf→pf,mf 全在组内），验证模块内部引用与初始化顺序（C 类）
- 纯函数 + 常量；零外部依赖；零 write
- 引用方：`Lf.post/bm/Um`（排行榜昵称提交，留在 bundle，经 import 引用；Lf 本批不动）

### 未进入本批的（按约束不动）

- Os/ks/Xc/_l/xl/Hu/Uu/qu/Ju/Yu/nd/Ef 等静态常量：引用方分散在 loaders/rendering/gameplay，等对应批次随闭包迁移
- data-table 4 个：引用面未逐符号核验，留待后续
- Ef（设备号正则）与 services 耦合，归 3.3
