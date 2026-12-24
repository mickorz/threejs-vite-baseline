# How-To Guides

Task-oriented guides. Each section: scenario -> steps -> expected result.

## Run the Baseline Integrity Check

Scenario: you modified or suspect a change to the legacy bundle or assets and want to confirm nothing drifted.

1. Run `npm run check`.
2. Expected: every one of the 33 inputs reports a matching SHA-256 and the command exits 0. Any mismatch names the drifted file.

## Add a New Experiment Module

Scenario: you want to try extracting or overriding behavior without touching the legacy bundle.

1. Create `src/experiments/<your-topic>.js` (kebab-case file names).
2. Import it from `src/main.js` so the dev entry loads it.
3. `npm run dev` and verify the page still boots; `npm run check` must still pass.
4. Record design notes in `dev-docs/design/`, not in `docs/`.

## Smoke-Test a Running Server over HTTP

Scenario: quick check that dev or preview serves the page without driving a browser.

1. Start the server: `npm run dev` (or `npm run preview`).
2. Run `node scripts/check-http.mjs`.
3. Expected: the entry document and key assets return 200.

## Build and Preview a Release

Scenario: verify the production build behaves like dev.

1. `npm run build` — output lands in `dist/`.
2. `npm run preview` — open http://127.0.0.1:4173/.
3. Expected: the game runs the same as on the dev server.
