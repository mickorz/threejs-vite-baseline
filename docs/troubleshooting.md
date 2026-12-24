# Troubleshooting

## Installation

**`npm ci` fails with a lockfile error** — `package-lock.json` out of sync with `package.json`. If dependencies were edited by hand, run `npm install` once to regenerate the lockfile, then commit it.

**Node version error / engine warning** — this project needs Node >= 22.12.0 (Vite 7 requires it). Check `node --version` and upgrade Node.

## Runtime

**Dev server exits immediately with "Port 5173 is already in use"** — `server.port` is `strictPort`, Vite refuses to fall back. Find the listener (`netstat -ano | findstr 5173` on Windows) and stop it, or temporarily change the port in `vite.config.js` for local runs.

**Assets 404 after deploying the build** — `base` is `'/'` and asset paths are absolute; the site must be served at the domain root, not a subpath.

**Page loads but the game misbehaves after edits** — remember the boundary: `src/legacy/` and `public/a/` must stay byte-identical. Run `npm run check`; a mismatch tells you which file drifted — restore it before debugging further.

**Three.js conflicts / duplicate instance errors** — the bundle ships its own Three.js r180. Never `npm install three` and import it in experiment code; reuse what the bundle exposes or keep experiments isolated.

## Still Stuck

- Reader-facing docs: `docs/`
- Known pitfalls and fixes: `dev-docs/experience/` (add a note there once solved)
- Capture records and baseline manifests: `docs/_capture.json`, `docs/_manifest.json`, `docs/baseline-integrity.json`
