// Shared code for the catalog's checks: loads the catalog, validates it,
// builds index.json and renders previews with the ticker's own engine.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOOLS = path.join(ROOT, 'tools');

// The ticker's renderer, loaded the way the control page loads it.
const ctx = vm.createContext({ console, Math, JSON, Uint8Array, Array, Object, String, Number, parseFloat, parseInt, isNaN, encodeURIComponent });
ctx.globalThis = ctx;
vm.runInContext(fs.readFileSync(path.join(TOOLS, 'engine.js'), 'utf8') + '\n;globalThis.FONTS = FONTS;', ctx);
vm.runInContext(fs.readFileSync(path.join(TOOLS, 'appscreen.js'), 'utf8'), ctx);
export const { Gfx, AppScreen, FONTS } = ctx;

export const LIMITS = {
  appJson: 16 * 1024,     // app.json
  gif: 256 * 1024,        // one GIF or image
  appTotal: 300 * 1024,   // everything one app installs
  blocks: 40,
  settings: 8,
  fields: 24,
  minRefresh: 60,
  gifFrames: 300,
};
export const CATEGORIES = ['stocks', 'sports', 'social', 'weather', 'news', 'fun', 'games', 'art', 'tools'];
const BLOCKS = ['text', 'clocknum', 'rect', 'line', 'bar', 'bitmap', 'gif'];
const SEMVER = /^\d+\.\d+\.\d+$/;
const ID = /^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/;
const KEY = /^[a-zA-Z][a-zA-Z0-9_]{0,23}$/;
const PATH = /^[A-Za-z0-9_$@\-]+(\.[A-Za-z0-9_$@\-]+)*$/;

const readJson = (p, errs) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { errs.push(`${rel(p)}: not valid JSON (${e.message})`); return null; } };
const rel = p => path.relative(ROOT, p);

export function gifInfo(buf) {
  const g = AppScreen.decodeGif(new Uint8Array(buf));
  return { w: g.w, h: g.h, frames: g.frames.length, decoded: g };
}

function checkGif(file, errs) {
  if (!fs.existsSync(file)) { errs.push(`${rel(file)}: file is missing`); return null; }
  const buf = fs.readFileSync(file);
  if (buf.length > LIMITS.gif) errs.push(`${rel(file)}: ${buf.length} bytes, the limit is ${LIMITS.gif}`);
  try {
    const i = gifInfo(buf);
    if (i.w > 64 || i.h > 32) errs.push(`${rel(file)}: ${i.w}x${i.h}, must be at most 64x32`);
    if (i.frames < 1) errs.push(`${rel(file)}: has no frames`);
    if (i.frames > LIMITS.gifFrames) errs.push(`${rel(file)}: ${i.frames} frames, the limit is ${LIMITS.gifFrames}`);
    return { size: buf.length, ...i };
  } catch (e) { errs.push(`${rel(file)}: can't be read as a GIF (${e.message})`); return null; }
}

function checkApp(dir, errs) {
  const id = path.basename(dir), file = path.join(dir, 'app.json');
  const e0 = errs.length, where = `apps/${id}/app.json`;
  const err = m => errs.push(`${where}: ${m}`);
  if (!fs.existsSync(file)) { errs.push(`apps/${id}: app.json is missing`); return null; }
  const size = fs.statSync(file).size;
  if (size > LIMITS.appJson) err(`${size} bytes, the limit is ${LIMITS.appJson}`);
  const a = readJson(file, errs); if (!a) return null;
  if (a.schema !== 1) err('"schema" must be 1');
  if (a.id !== id) err(`"id" must match the folder name "${id}"`);
  if (!ID.test(id)) err('the id must be 3-32 lowercase letters, digits or dashes');
  for (const k of ['name', 'author', 'description']) if (typeof a[k] !== 'string' || !a[k].trim()) err(`"${k}" is required`);
  if (a.name && a.name.length > 24) err('"name" must be at most 24 characters');
  if (a.description && a.description.length > 200) err('"description" must be at most 200 characters');
  if (!SEMVER.test(a.version || '')) err('"version" must look like 1.0.0');
  if (!SEMVER.test(a.minFirmware || '')) err('"minFirmware" must look like 1.16.0');
  if (!CATEGORIES.includes(a.category)) err(`"category" must be one of ${CATEGORIES.join(', ')}`);
  const keys = new Set();
  if (a.settings !== undefined) {
    if (!Array.isArray(a.settings) || a.settings.length > LIMITS.settings) err(`"settings" must be a list of at most ${LIMITS.settings}`);
    else for (const s of a.settings) {
      if (!KEY.test(s.key || '')) err(`setting key "${s.key}" must be letters, digits or _`);
      if (!['text', 'secret', 'number', 'select'].includes(s.type)) err(`setting "${s.key}": type must be text, secret, number or select`);
      if (s.type === 'select' && !(Array.isArray(s.options) && s.options.length && s.options.every(o => Array.isArray(o) && o.length === 2))) err(`setting "${s.key}": options must be [["value","Label"], ...]`);
      if (!s.label) err(`setting "${s.key}": "label" is required`);
      keys.add(s.key);
    }
  }
  const domains = [];
  if (a.data) {
    const d = a.data;
    let u = null; try { u = new URL(String(d.url).replace(/\{\{[^}]+\}\}/g, 'x')); } catch (e) { err('"data.url" is not a valid URL'); }
    if (u && u.protocol !== 'https:') err('"data.url" must use https');
    if (u) domains.push(u.hostname);
    for (const m of String(d.url).matchAll(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g)) if (!keys.has(m[1])) err(`"data.url" uses {{${m[1]}}} but there is no setting with that key`);
    if (!(d.refresh >= LIMITS.minRefresh)) err(`"data.refresh" must be at least ${LIMITS.minRefresh} seconds`);
    const f = d.fields || {};
    if (!Object.keys(f).length || Object.keys(f).length > LIMITS.fields) err(`"data.fields" must have 1-${LIMITS.fields} fields`);
    for (const [k, p] of Object.entries(f)) { if (!KEY.test(k)) err(`field name "${k}" must be letters, digits or _`); if (!PATH.test(p)) err(`field "${k}": path "${p}" must be dot-separated, like items.0.name`); if (p.startsWith('item.') && !d.select) err(`field "${k}" starts with item. but there is no "data.select"`); }
    if (d.select && !(PATH.test(d.select.list || '') && PATH.test(d.select.match || '') && (d.select.contains || d.select.equals))) err('"data.select" needs "list", "match" and "contains" or "equals"');
    if (!a.sample || typeof a.sample !== 'object') err('"sample" values are required so the store can show a preview');
  }
  const sc = a.screen || {}, blocks = sc.blocks;
  if (!Array.isArray(blocks) || !blocks.length) err('"screen.blocks" must be a non-empty list');
  else {
    if (blocks.length > LIMITS.blocks) err(`at most ${LIMITS.blocks} blocks`);
    let gifs = 0;
    blocks.forEach((b, i) => {
      if (!BLOCKS.includes(b.type)) err(`block ${i}: type must be one of ${BLOCKS.join(', ')}`);
      if (b.type === 'gif') { gifs++; if (!/^[a-z0-9-]+\.gif$/.test(b.src || '')) err(`block ${i}: "src" must be a .gif file in this folder`); }
      if (b.type === 'bitmap' && (!Array.isArray(b.rows) || b.rows.length > 32 || b.rows.some(r => typeof r !== 'string' || r.length > 64))) err(`block ${i}: "rows" must be up to 32 strings of up to 64 characters`);
      for (const k of ['x', 'y', 'w', 'h', 'x1', 'y1', 'x2', 'y2']) if (b[k] !== undefined && !(Number.isInteger(b[k]) && b[k] >= -64 && b[k] <= 128)) err(`block ${i}: "${k}" must be a whole number`);
    });
    if (gifs > 1) err('at most one gif block per app');
  }
  // extra files: only GIFs the screen uses, plus README.md
  let total = size;
  const assets = {};
  for (const f of fs.readdirSync(dir)) {
    if (f === 'app.json' || f === 'README.md') continue;
    const used = (blocks || []).some(b => b.type === 'gif' && b.src === f);
    if (!used) { errs.push(`apps/${id}/${f}: not used by the app (only app.json, README.md and GIFs the screen uses are allowed)`); continue; }
    const gi = checkGif(path.join(dir, f), errs);
    if (gi) { total += gi.size; assets[f] = gi.decoded; }
  }
  for (const b of blocks || []) if (b.type === 'gif' && !fs.existsSync(path.join(dir, b.src || ''))) err(`"${b.src}" is used by a gif block but isn't in the folder`);
  if (total > LIMITS.appTotal) err(`the app is ${total} bytes in all, the limit is ${LIMITS.appTotal}`);
  if (errs.length > e0) return null;
  // must draw without errors using its sample values
  try { render(a, a.sample || {}, assets, 0); } catch (e) { err(`drawing the preview failed: ${e.message}`); return null; }
  const files = [{ src: `apps/${id}/app.json`, as: 'app.json', size }];
  for (const f of Object.keys(assets)) files.push({ src: `apps/${id}/${f}`, as: f, size: fs.statSync(path.join(dir, f)).size });
  return { item: { id, kind: 'app', name: a.name, author: a.author, category: a.category, description: a.description, version: a.version, minFirmware: a.minFirmware, bytes: files.reduce((s, f) => s + f.size, 0), files: files.map(({ src, as }) => ({ src, as })), domains }, app: a, assets };
}

function checkPack(dir, errs) {
  const pid = path.basename(dir), where = `packs/${pid}/pack.json`, e0 = errs.length;
  const err = m => errs.push(`${where}: ${m}`);
  const p = readJson(path.join(dir, 'pack.json'), errs); if (!p) return [];
  if (p.id !== pid) err(`"id" must match the folder name "${pid}"`);
  if (!ID.test(pid)) err('the id must be 3-32 lowercase letters, digits or dashes');
  for (const k of ['name', 'author', 'license']) if (!p[k]) err(`"${k}" is required`);
  if (!SEMVER.test(p.version || '')) err('"version" must look like 1.0.0');
  if (!Array.isArray(p.items) || !p.items.length) { err('"items" must list the GIFs'); return []; }
  const out = [], listed = new Set();
  for (const it of p.items) {
    listed.add(it.file);
    if (!/^[a-z0-9-]+\.gif$/.test(it.file || '')) { err(`"${it.file}": files must be lowercase-name.gif`); continue; }
    if (!it.name || it.name.length > 24) err(`"${it.file}": "name" is required, at most 24 characters`);
    if (!CATEGORIES.includes(it.category)) err(`"${it.file}": "category" must be one of ${CATEGORIES.join(', ')}`);
    const gi = checkGif(path.join(dir, it.file), errs); if (!gi) continue;
    const id = `${pid}-${it.file.replace(/\.gif$/, '')}`.slice(0, 32);
    const app = { schema: 1, id, name: it.name, version: p.version, author: p.author, category: it.category, description: it.description || '', minFirmware: '1.16.0', kind: gi.frames > 1 ? 'gif' : 'image', screen: { blocks: [{ type: 'gif', src: 'anim.gif', x: Math.floor((64 - gi.w) / 2), y: Math.floor((32 - gi.h) / 2) }] } };
    out.push({ item: { id, kind: app.kind, pack: pid, name: it.name, author: p.author, category: it.category, description: app.description, version: p.version, minFirmware: '1.16.0', license: p.license, frames: gi.frames, bytes: gi.size + JSON.stringify(app).length, files: [{ src: `packs/${pid}/${it.file}`, as: 'anim.gif' }], app }, app, assets: { 'anim.gif': gi.decoded } });
  }
  for (const f of fs.readdirSync(dir)) if (f !== 'pack.json' && f !== 'README.md' && !listed.has(f)) errs.push(`packs/${pid}/${f}: not listed in pack.json`);
  return errs.length > e0 ? [] : out;
}

// Loads and checks everything. Returns { entries, errors }.
export function loadCatalog() {
  const errors = [], entries = [];
  const sub = d => fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d)).filter(n => fs.statSync(path.join(ROOT, d, n)).isDirectory()).sort() : [];
  for (const n of sub('apps')) { const r = checkApp(path.join(ROOT, 'apps', n), errors); if (r) entries.push(r); }
  for (const n of sub('packs')) entries.push(...checkPack(path.join(ROOT, 'packs', n), errors));
  const seen = new Map();
  for (const e of entries) { if (seen.has(e.item.id)) errors.push(`id "${e.item.id}" is used twice`); seen.set(e.item.id, 1); }
  return { entries, errors };
}

// ---------- rendering ----------
export function render(app, vals, assets, ms, theme = 'woody') {
  const g = new Gfx(FONTS);
  g.clear();
  AppScreen.draw(g, { theme }, app, vals, ms, assets, {});
  return g;
}
// LED-look PNG: each pixel a round dot, 10x scale.
export function toPng(g, scale = 10) {
  const W = 64 * scale, H = 32 * scale, raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) {
    raw[y * (W * 3 + 1)] = 0;
    for (let x = 0; x < W; x++) {
      const px = (x / scale) | 0, py = (y / scale) | 0, i = (py * 64 + px) * 3;
      const dx = (x % scale) - scale / 2 + .5, dy = (y % scale) - scale / 2 + .5, on = dx * dx + dy * dy < (scale * .42) ** 2;
      const o = y * (W * 3 + 1) + 1 + x * 3;
      raw[o] = on ? Math.max(22, g.buf[i]) : 6; raw[o + 1] = on ? Math.max(22, g.buf[i + 1]) : 6; raw[o + 2] = on ? Math.max(24, g.buf[i + 2]) : 6;
    }
  }
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(t, 4); d.copy(b, 8); b.writeUInt32BE(zlib.crc32(Buffer.concat([Buffer.from(t), d])) >>> 0, 8 + d.length); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
