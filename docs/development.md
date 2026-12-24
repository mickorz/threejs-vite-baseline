# Contributor Guide

Development-process documents live in `dev-docs/` (committed to git); this file covers environment and conventions only.

## Environment & Common Commands

Node.js >= 22.12.0. Commands (see `package.json`):

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server at http://127.0.0.1:5173/ |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve `dist/` at http://127.0.0.1:4173/ |
| `npm run check` | Baseline integrity check (33 inputs, byte-level) |

## Architecture at a Glance

```text
index.html                  HTML entry, only JS/CSS references were adjusted
src/main.js                 Dev project entry
src/legacy/game.bundle.js   Original client bundle, unmodified (contains Three.js r180)
src/legacy/game.css         Original CSS, unmodified
public/a/                   Original local assets (textures, models, audio)
public/assets/              Fonts
scripts/check-baseline.mjs  Byte-level integrity check against docs/baseline-integrity.json
scripts/check-http.mjs      HTTP smoke check against a running server
docs/                       Capture records, manifests, SHA-256 baseline, smoke logs
```

Key constraint: the game keeps using the Three.js r180 inside the bundle — do not import a second Three.js instance. Do not edit anything under `src/legacy/` or `public/a/`; experiments happen in `src/main.js` and new modules.

## Tests

- `npm run check` — mandatory before any commit touching `src/legacy/` or `public/a/`.
- `node scripts/check-http.mjs` — verifies the dev/preview server responds.
- Manual browser smoke test — see [testing.md](testing.md).

## Local Development Loop

1. `npm run dev`, open http://127.0.0.1:5173/.
2. Change code under `src/` (entry experiments), Vite hot-reloads.
3. Before committing: `npm run check` plus a browser pass on affected UI.
4. Process documents go to `dev-docs/`, reader-facing docs to `docs/` (see `CLAUDE.md`).

## Release

```sh
npm run build
npm run preview
```

Deploy the whole `dist/` at the site root — asset paths are absolute (`base: '/'`).
