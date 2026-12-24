# 操作指南

面向任务的指南，每节结构：场景 -> 步骤 -> 预期结果。

## 运行基线一致性检查

场景：修改过或怀疑改动波及既有 Bundle、资源文件，想确认没有漂移。

1. 运行 `npm run check`。
2. 预期：33 个输入全部报告 SHA-256 匹配，命令退出码为 0。出现不一致时会指出漂移的文件名。

## 新增一个实验模块

场景：想在不碰既有 Bundle 的前提下试做行为提取或覆写。

1. 新建 `src/experiments/<你的主题>.js`（文件名 kebab-case）。
2. 在 `src/main.js` 中 import 它，让开发入口加载。
3. `npm run dev` 确认页面正常启动；`npm run check` 必须仍然通过。
4. 设计记录写进 `dev-docs/design/`，不要写进 `docs/`。

## 对运行中的服务器做 HTTP 冒烟

场景：快速确认 dev 或 preview 服务器能正常响应，不驱动浏览器。

1. 启动服务器：`npm run dev`（或 `npm run preview`）。
2. 运行 `node scripts/check-http.mjs`。
3. 预期：入口文档与关键资源均返回 200。

## 构建并预览发布产物

场景：确认生产构建行为与 dev 一致。

1. `npm run build` — 产物输出到 `dist/`。
2. `npm run preview` — 打开 http://127.0.0.1:4373/。
3. 预期：游戏运行表现与 dev 服务器一致。
