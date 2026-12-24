# Getting Started

Three.js Vite Baseline — a standard Vite development project wrapping an already-built client bundle, keeping its runtime behavior as a baseline for later modular experiments.

## Prerequisites

- Node.js >= 22.12.0 (see `package.json` `engines`)
- npm (bundled with Node.js)
- A Chromium-based browser for manual verification

## Install

```sh
npm ci
```

`npm ci` installs exactly what `package-lock.json` pins. `npm install` also works but may drift from the locked versions.

## Verify

```sh
npm run check
```

This runs `scripts/check-baseline.mjs`, a byte-level integrity check over the 33 original inputs (bundle, CSS, assets). Expected result: all hashes match `docs/baseline-integrity.json` and the command exits 0.

## First Run

```sh
npm run dev
```

Open http://127.0.0.1:5181/ — the game page should load and run as in the original client.

## Next Steps

- Configuration: see [configuration.md](configuration.md)
- Common tasks: see [how-to-guides.md](how-to-guides.md)
- Acceptance checklist: see [testing.md](testing.md)
