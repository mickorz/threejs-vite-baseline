// Batch 3.1: entry loads the migrated working copy (generated from the frozen
// bundle by scripts/migrate-bundle.mjs with docs/migration/migration-manifest.json).
// The frozen original src/legacy/game.bundle.js stays byte-identical for rollback:
// reverting this import restores the pre-migration app instantly.
import './legacy/game.bundle.app.js';
