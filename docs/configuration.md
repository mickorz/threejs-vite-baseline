# Configuration Reference

All runtime configuration lives in `vite.config.js`; the Node.js requirement is declared in `package.json`.

## Configuration Fields

### `vite.config.js`

| Field | Type | Default | Description |
|---|---|---|---|
| `base` | string | `'/'` | Site root; assets are emitted with absolute paths, deploy at the site root |
| `build.minify` | boolean | `false` | Disabled on purpose to keep the legacy bundle readable |
| `build.sourcemap` | boolean | `true` | Emits source maps (maps to the existing build output, not original TS sources) |
| `build.emptyOutDir` | boolean | `true` | Cleans `dist/` before each build |
| `build.assetsInlineLimit` | number | `0` | Never inlines assets, keeps output byte-faithful |
| `server.host` | string | `'127.0.0.1'` | Dev server binds to localhost only |
| `server.port` | number | `5181` | Dev server port, `strictPort` — startup fails if taken |
| `preview.port` | number | `4373` | `vite preview` port, `strictPort` as well |

### `package.json`

| Field | Value | Description |
|---|---|---|
| `type` | `module` | ESM project |
| `engines.node` | `>=22.12.0` | Minimum Node.js version |
| `scripts.dev` | `vite --host 127.0.0.1` | Dev server |
| `scripts.check` | `node scripts/check-baseline.mjs` | Baseline integrity check |

## Taking Effect & Verification

Vite config changes require restarting the dev server (stop and rerun `npm run dev`). Verify with `npm run check` (integrity unchanged) and `npm run build` (config still valid).

## Upgrade

1. Update the dependency in `package.json`, then run `npm install` to refresh `package-lock.json`.
2. Rerun `npm run check` — the 33 baseline inputs must stay byte-identical; if a Vite upgrade changes build output, confirm the legacy bundle itself is untouched.

## Uninstall

Delete `node_modules/` and `dist/`; both are regenerable and git-ignored. No global state is created.
