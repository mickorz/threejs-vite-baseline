import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const manifest = JSON.parse(await readFile(new URL('../docs/baseline-integrity.json', import.meta.url)));
for (const item of manifest) {
  const bytes = await readFile(new URL('../' + item.path, import.meta.url));
  if (createHash('sha256').update(bytes).digest('hex') !== item.sha256) throw new Error('Hash mismatch: ' + item.path);
}
for (const path of ['index.html','src/main.js','vite.config.js']) await stat(new URL('../' + path, import.meta.url));
console.log('PASS: ' + manifest.length + ' original inputs verified; project entry files exist.');
