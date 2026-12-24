# 贡献者指南

开发过程文档统一放 `dev-docs/`（随仓库入库）；本文件只讲环境与约定。

## 环境与常用命令

Node.js >= 22.12.0。命令见 `package.json`：

| 命令 | 用途 |
|---|---|
| `npm run dev` | 开发服务器 http://127.0.0.1:5173/ |
| `npm run build` | 生产构建，输出到 `dist/` |
| `npm run preview` | 预览 `dist/`，地址 http://127.0.0.1:4173/ |
| `npm run check` | 基线一致性检查（33 个输入，字节级） |

## 架构速览

```text
index.html                  HTML 入口，仅调整了 JS/CSS 引用
src/main.js                 开发工程入口
src/legacy/game.bundle.js   既有客户端 Bundle，未修改（内含 Three.js r180）
src/legacy/game.css         既有 CSS，未修改
public/a/                   既有本地资源（贴图、模型、音频）
public/assets/              字体
scripts/check-baseline.mjs  对照 docs/baseline-integrity.json 做字节级检查
scripts/check-http.mjs      对运行中的服务器做 HTTP 冒烟检查
docs/                       采集记录、清单、SHA-256 基线、冒烟日志
```

关键约束：游戏继续使用 Bundle 内的 Three.js r180 — 不引入第二个 Three.js 实例。`src/legacy/` 与 `public/a/` 禁止修改；实验代码写在 `src/main.js` 与新增模块中。

## 测试

- `npm run check` — 任何触及 `src/legacy/` 或 `public/a/` 的提交前必跑。
- `node scripts/check-http.mjs` — 验证 dev/preview 服务器响应正常。
- 浏览器手动冒烟 — 见 [testing.md](testing.md)。

## 本地开发流程

1. `npm run dev`，打开 http://127.0.0.1:5173/。
2. 修改 `src/` 下的代码（入口实验），Vite 热更新。
3. 提交前：`npm run check` + 浏览器实测受影响 UI。
4. 过程文档进 `dev-docs/`，读者向文档进 `docs/`（规范见 `CLAUDE.md`）。

## 发布

```sh
npm run build
npm run preview
```

部署时将整个 `dist/` 放在站点根目录 — 资源路径是绝对路径（`base: '/'`）。
