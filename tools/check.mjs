// node tools/check.mjs  -> validates every app and pack; exits 1 on any problem.
// Writes a Markdown report to $GITHUB_STEP_SUMMARY when run in GitHub Actions.
import fs from 'node:fs';
import { loadCatalog } from './lib.mjs';
const { entries, errors } = loadCatalog();
const lines = [];
if (errors.length) { lines.push(`### ${errors.length} problem${errors.length > 1 ? 's' : ''} to fix`, '', ...errors.map(e => `- ${e}`)); }
else lines.push(`### All ${entries.length} items pass`);
lines.push('', '| Item | Kind | Size | Fetches data from |', '| --- | --- | --- | --- |');
for (const e of entries) lines.push(`| ${e.item.name} (\`${e.item.id}\`) | ${e.item.kind} | ${(e.item.bytes / 1024).toFixed(1)} KB | ${(e.item.domains || []).join(', ') || '-'} |`);
const out = lines.join('\n');
console.log(out);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n');
process.exit(errors.length ? 1 : 0);
