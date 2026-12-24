# 配置参考

运行配置集中在 `vite.config.js`；Node.js 版本要求声明在 `package.json`。

## 配置项

### `vite.config.js`

| 字段 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `base` | string | `'/'` | 站点根目录；资源以绝对路径产出，需部署在站点根 |
| `build.minify` | boolean | `false` | 刻意关闭，保持既有 Bundle 可读性 |
| `build.sourcemap` | boolean | `true` | 产出 Source Map（映射到现有构建产物，非原始 TS 源码） |
| `build.emptyOutDir` | boolean | `true` | 每次构建前清空 `dist/` |
| `build.assetsInlineLimit` | number | `0` | 资源一律不内联，保持产物字节忠实 |
| `server.host` | string | `'127.0.0.1'` | Dev 服务器仅绑定本机 |
| `server.port` | number | `5173` | Dev 端口，`strictPort` 被占用时启动失败 |
| `preview.port` | number | `4173` | `vite preview` 端口，同样 `strictPort` |

### `package.json`

| 字段 | 值 | 说明 |
|---|---|---|
| `type` | `module` | ESM 项目 |
| `engines.node` | `>=22.12.0` | 最低 Node.js 版本 |
| `scripts.dev` | `vite --host 127.0.0.1` | 开发服务器 |
| `scripts.check` | `node scripts/check-baseline.mjs` | 基线一致性检查 |

## 生效与验证

修改 `vite.config.js` 后需重启 dev 服务器（停止后重新 `npm run dev`）。验证方式：`npm run check`（确认基线未变）与 `npm run build`（确认配置仍然有效）。

## 升级

1. 更新 `package.json` 中的依赖版本，运行 `npm install` 刷新 `package-lock.json`。
2. 重跑 `npm run check` — 33 个基线输入必须保持字节一致；若 Vite 升级改变了构建产物，需确认既有 Bundle 本身未被改动。

## 卸载

删除 `node_modules/` 与 `dist/` 即可，两者均可重新生成且已被 git 忽略；不产生任何全局状态。
