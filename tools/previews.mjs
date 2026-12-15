// node tools/previews.mjs [outDir]  -> one LED-look PNG per item (default: previews/).
import fs from 'node:fs';
import path from 'node:path';
import { loadCatalog, render, toPng, ROOT } from './lib.mjs';
const out = path.resolve(process.argv[2] || path.join(ROOT, 'previews'));
fs.mkdirSync(out, { recursive: true });
const { entries, errors } = loadCatalog();
for (const e of entries) {
  fs.writeFileSync(path.join(out, e.item.id + '.png'), toPng(render(e.app, e.app.sample || {}, e.assets, 400)));
}
console.log(`${entries.length} previews in ${path.relative(process.cwd(), out) || '.'}` + (errors.length ? ` (${errors.length} items skipped, run check.mjs)` : ''));
