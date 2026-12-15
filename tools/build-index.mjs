// node tools/build-index.mjs  -> writes index.json, the list the ticker's Store reads.
import fs from 'node:fs';
import path from 'node:path';
import { loadCatalog, ROOT } from './lib.mjs';
const { entries, errors } = loadCatalog();
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const items = entries.map(e => e.item).sort((a, b) => a.name.localeCompare(b.name));
const index = { schema: 1, items };
const file = path.join(ROOT, 'index.json'), text = JSON.stringify(index, null, 1) + '\n';
const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
if (old !== text) { fs.writeFileSync(file, text); console.log(`index.json: ${items.length} items`); } else console.log('index.json unchanged');
