# Install & Run Acceptance Checklist

Acceptance for this project = environment OK + baseline integrity + dev/build/preview all work + in-browser smoke pass.

## Overview

- Static guarantee: `npm run check` proves the 33 original inputs are byte-identical to the captured baseline.
- Runtime guarantee: the game boots and is interactive in a real browser on both dev and preview servers.

## Installation Checks

- [ ] `node --version` reports 22.12.0 or higher
- [ ] `npm ci` completes without errors
- [ ] `npm run check` exits 0 with all 33 inputs matching

## Smoke Test

- [ ] `npm run dev` starts without a port error
- [ ] http://127.0.0.1:5173/ loads the game page
- [ ] The scene renders and the game is interactive (no console errors blocking play)
- [ ] `node scripts/check-http.mjs` passes against the dev server
- [ ] `npm run build` completes and `dist/` contains `index.html` plus assets
- [ ] `npm run preview` serves http://127.0.0.1:4173/ and the game runs the same

## Final Checklist

- [ ] `src/legacy/` and `public/a/` untouched (`npm run check` green)
- [ ] No second Three.js instance imported
- [ ] Reader-facing doc changes (if any) are in `docs/`; process notes in `dev-docs/`
- [ ] New files use UTF-8 encoding
