# Three.js Vite Baseline — 实验工程 V0.1

目的：将用户提交的已构建客户端整理到一个标准 Vite 开发项目中，保留现有运行逻辑，建立后续针对授权代码的模块化实验基线。

## Windows / macOS

需要 Node.js 22.12+（本环境使用 24.24.0）。

```sh
npm ci
npm run check
npm run dev
```

访问 http://127.0.0.1:5173/。

```sh
npm run build
npm run preview
```

访问 http://127.0.0.1:4173/。部署时应使用站点根目录，资源路径是绝对路径。

## 工程结构

- `index.html`：现有 HTML 入口，仅调整 JS/CSS 引用。
- `src/main.js`：开发工程入口。
- `src/legacy/game.bundle.js`：用户上传的既有 Bundle，未修改。
- `src/legacy/game.css`：用户上传的原样 CSS。
- `public/a/`：既有本地资源；`public/assets/`：字体。
- `docs/`：原采集记录、清单、SHA-256 基线和测试记录。
- `scripts/check-baseline.mjs`：33 个既有输入的字节级一致性检查。

## 实验边界

- 游戏仍使用 Bundle 内的 Three.js r180；未导入第二个 Three.js 实例。
- 尚未恢复原始 TypeScript、模块边界、或服务端源码。
- Vite 生成的 Source Map 只映射到现有构建产物，并非原始源码的 Source Map。
- 原始的在线接口、外链等未重建或替换；离线功能可能有限。建议实验保持本地、不要填写真实个人信息、不要提交远程排行。
- 现有资源未转换、未添加新素材或音乐。
- 完整性校验针对未修改的基线，后续有意修改文件需要建立新的基线，不能把失败静默当作通过。

## 后续验证建议

先用自有的同类 Vite/Three.js 源码样本验证模块化分析工具的准确性；再对有明确修改授权的代码逐步进行模块拆分。每次变更保留基线对照并独立运行构建、启动与行为验证。

### 本次测试结果

- npm install：通过。
- npm run check：33 个原始输入文件 SHA-256 校验通过。
- npm run build：通过。
- Vite dev 与 preview：入口及资源 HTTP 检查通过，见 docs/http-smoke.log。
- 实际 WebGL 画面与交互：未验证（当前环境 Chromium 可执行文件缺失），需要在你的 Windows Chrome 中确认。
