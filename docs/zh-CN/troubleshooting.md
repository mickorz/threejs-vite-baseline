# 常见问题排查

## 安装阶段

**`npm ci` 报 lockfile 错误** — `package-lock.json` 与 `package.json` 不同步。多见于手动改过依赖：运行一次 `npm install` 重新生成 lockfile，然后提交。

**Node 版本报错 / engines 警告** — 本项目要求 Node >= 22.12.0（Vite 7 的硬性要求）。用 `node --version` 确认并升级 Node。

## 运行阶段

**Dev 服务器启动即退出，提示 "Port 5173 is already in use"** — `server.port` 配置了 `strictPort`，Vite 拒绝自动换端口。找到占用进程（Windows 用 `netstat -ano | findstr 5173`）并停掉，或临时改 `vite.config.js` 端口供本机使用。

**部署后资源 404** — `base` 为 `'/'`，资源路径是绝对路径，站点必须部署在域名根目录，不能挂在子路径下。

**页面加载了但改动后游戏行为异常** — 注意边界：`src/legacy/` 与 `public/a/` 必须保持字节一致。先跑 `npm run check`，不一致的结果会指出漂移文件 — 先还原再继续排查。

**Three.js 冲突 / 重复实例报错** — Bundle 自带 Three.js r180。禁止 `npm install three` 后在实验代码里 import；要么复用 Bundle 暴露的对象，要么让实验保持隔离。

## 仍未解决

- 读者向文档：`docs/`
- 已知坑与解法：`dev-docs/experience/`（解决后请补一条记录）
- 采集记录与基线清单：`docs/_capture.json`、`docs/_manifest.json`、`docs/baseline-integrity.json`
