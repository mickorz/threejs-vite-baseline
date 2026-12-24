# Bundle AST 分析踩坑记录（2026-12-24）

## 问题现象

Batch 1~2 对 `game.bundle.js`（Vite/Rollup + esbuild minify 产物）做 AST 分析时连续遇到四类问题：工具崩溃、ESM 导入失败、行号全部错误、依赖边数量虚高。

## 排查过程与根因

### 1. deunbundle 对中文内容 panic

- 现象：split 模式启动即崩溃 `end byte index 300 is not a char boundary; it is inside '快'`（src\splitter\mod.rs:908）。
- 根因：Rust 侧按字节索引切片，切进了多字节 UTF-8 字符（本 bundle 含大量中文文案/屏蔽词表）。
- 解决：`--no-split` 走不同代码路径可用；split 模式为上游 bug，放弃该工具。

### 2. @babel/traverse ESM 导入 `traverse is not a function`

- 现象：`import _traverse from "@babel/traverse"` 后 `_traverse.default` 不是函数，但动态 `import()` 的 namespace.default 是函数。
- 根因：CJS->ESM 互操作在静态/动态导入下形态不一致。
- 解决：`const m = await import("@babel/traverse"); const traverse = typeof m.default === "function" ? m.default : m.default.default;` 兼容两种形态。

### 3. 符号行号全部等于总行数

- 现象：901 个符号的 `start.line` 全是 3876（文件总行数），column 为 null。
- 根因：`pos()` 函数按节点对象设计（内部取 `n.start`），调用处却传入了数字偏移，`数字.start` 为 undefined，`code.slice(0, undefined)` 返回全文。
- 解决：统一 `pos(数字偏移)` 契约；顺带把每符号一次的全文 `split("\n")` 换成预计算行偏移数组 + 二分，运行时间 2.9s 降至 1.1s。

### 4. 依赖边虚高（3228 条）与 hub 异常（Qd out=364）

- 现象：`var a=...,b=...,c=...` 多声明符语句里，所有引用被记到最后一个 declarator 头上；Qd（两行小函数）显示 out=364。
- 根因：用 `Map<顶层node, symbolId>` 做引用归属，同一 node 的多个 declarator 反复覆盖，只剩最后一个。
- 解决：改为「字节区间 + 起始位置排序 + 二分查找」的 `symbolOfPos(p)`；修复后依赖边回落到真实的 962 条，hub 榜变为 D(287)（esbuild class-field helper）等合理分布。

## 预防与注意事项

1. **分析 minified Rollup 产物**：顶层多为多声明符巨型语句，任何「按节点归属」的逻辑都要考虑一节点多符号，用位置区间而不是对象引用。
2. **优先验证数据物理合理性**：小函数 out=364、全部行号=总行数这类异常是 bug 信号，先查工具再信数据。
3. **含中文的 bundle 谨慎使用按字节切片的 Rust 工具**（deunbundle 类）；JS 生态工具（Babel/OXC 绑定层）无此问题。
4. 三个成熟工具（webcrack/wakaru/deunbundle）都不能拆 Rollup scope-hoisted 主体，自研 AST 分析是该类产物的正道。
