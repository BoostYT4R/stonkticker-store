// StonkTicker app screens: draws a store app (app.json) on the 64x32 Gfx buffer.
// The same file is built into the ticker's control page (engine.js) and is
// used by the catalog's GitHub Action for previews, so a preview, the live
// render on the control page and the real panel all follow one set of rules.
// The firmware's C++ port is drawStoreApp() and friends; keep the two in step.
(function (root) {
  // ---------- values and templates ----------
  // Path like "items.0.statistics.subscriberCount" into parsed JSON.
  function getPath(obj, path) {
    let v = obj;
    for (const k of String(path).split('.')) {
      if (v == null) return undefined;
      v = Array.isArray(v) && /^\d+$/.test(k) ? v[+k] : v[k];
    }
    return v;
  }
  const toStr = v => v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);

  // 1234 -> 1.2K, 1234567 -> 1.23M (three significant digits, like YouTube).
  function compact(n) {
    const a = Math.abs(n), s = n < 0 ? '-' : '';
    const units = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']];
    for (const [d, u] of units) if (a >= d) {
      const x = a / d, t = x >= 100 ? Math.floor(x) : x >= 10 ? Math.floor(x * 10) / 10 : Math.floor(x * 100) / 100;
      return s + String(t) + u;
    }
    return s + String(Math.round(a));
  }
  function comma(n) { const s = String(Math.round(Math.abs(n))); return (n < 0 ? '-' : '') + s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmt(v, f) {
    if (!f) return v;
    const n = parseFloat(v);
    switch (f) {
      case 'upper': return v.toUpperCase();
      case 'lower': return v.toLowerCase();
      case 'comma': return isNaN(n) ? v : comma(n);
      case 'compact': return isNaN(n) ? v : compact(n);
      case 'int': return isNaN(n) ? v : String(Math.round(n));
      case 'fixed1': return isNaN(n) ? v : n.toFixed(1);
      case 'fixed2': return isNaN(n) ? v : n.toFixed(2);
      default: return v;
    }
  }
  // "{{subs|compact}} subs" with values {subs:"1234"} -> "1.2K subs". A missing value is "-".
  function fill(tpl, vals) {
    return String(tpl == null ? '' : tpl).replace(/\{\{\s*([a-zA-Z0-9_]+)\s*(?:\|\s*([a-z0-9]+)\s*)?\}\}/g, (_, k, f) => {
      const v = vals[k];
      return v == null || v === '' ? '-' : fmt(String(v), f);
    });
  }
  // "when": "live" (non-empty and not 0/false), "state=in", "state!=pre"
  function when(cond, vals) {
    if (!cond) return true;
    const m = /^([a-zA-Z0-9_]+)\s*(!=|=)\s*(.*)$/.exec(cond);
    if (!m) { const v = toStr(vals[cond]); return v !== '' && v !== '0' && v !== 'false'; }
    const v = toStr(vals[m[1]]).toLowerCase(), want = m[3].trim().toLowerCase();
    return m[2] === '=' ? v === want : v !== want;
  }

  // ---------- data: what the ticker does with an app's "data" block ----------
  function dataUrl(app, settings) {
    return String(app.data.url).replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, k) => encodeURIComponent(settings[k] == null ? '' : settings[k]));
  }
  // Pulls the app's fields out of a parsed response. Returns { vals, match }.
  function extract(app, json, settings) {
    const d = app.data, vals = {};
    let item = null, match = true;
    if (d.select) {
      const list = getPath(json, d.select.list) || [];
      const want = fill(d.select.contains || d.select.equals || '', settings).toLowerCase();
      item = (Array.isArray(list) ? list : []).find(e => {
        const v = toStr(getPath(e, d.select.match)).toLowerCase();
        return d.select.equals ? v === want : v.includes(want);
      }) || null;
      match = !!item;
    }
    for (const [k, p] of Object.entries(d.fields || {})) {
      const v = p.startsWith('item.') ? (item ? getPath(item, p.slice(5)) : undefined) : getPath(json, p);
      if (v !== undefined) vals[k] = toStr(v);
    }
    return { vals, match };
  }

  // ---------- colors ----------
  const NAMED = { white: [255, 255, 255], black: [0, 0, 0], red: [255, 0, 0], green: [0, 255, 0], blue: [0, 80, 255],
    yellow: [255, 220, 0], orange: [255, 140, 0], purple: [170, 70, 255], pink: [255, 90, 160], cyan: [0, 220, 255], gray: [128, 128, 128] };
  function color(spec, vals, th) {
    const s = fill(spec || 'text', vals).trim().toLowerCase();
    if (s === 'accent') return th.acc;
    if (s === 'text') return th.br;
    if (s === 'muted') return th.mut;
    if (s === 'up') return (root.UPDN || [[0, 255, 0]])[0];
    if (s === 'down') return (root.UPDN || [0, [255, 0, 0]])[1];
    if (NAMED[s]) return NAMED[s];
    const h = s.replace('#', '');
    if (/^[0-9a-f]{6}$/.test(h)) return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
    return th.br;
  }

  // ---------- GIF decoding (for the live render and previews) ----------
  // Returns { w, h, frames: [{ delay, rgba }] } composited onto a 64x32 canvas.
  function decodeGif(bytes) {
    const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (String.fromCharCode(b[0], b[1], b[2]) !== 'GIF') throw new Error('not a GIF');
    let p = 6;
    const w = b[p] | (b[p + 1] << 8), h = b[p + 2] | (b[p + 3] << 8), fl = b[p + 4]; p += 7;
    let gct = null;
    if (fl & 0x80) { const n = 3 << ((fl & 7) + 1); gct = b.subarray(p, p + n); p += n; }
    const canvas = new Uint8Array(64 * 32 * 4), frames = [];
    let delay = 100, trans = -1, disposal = 0;
    while (p < b.length) {
      const t = b[p++];
      if (t === 0x3B) break;
      if (t === 0x21) {
        const label = b[p++];
        if (label === 0xF9) { const pf = b[p + 1]; disposal = (pf >> 2) & 7; delay = (b[p + 2] | (b[p + 3] << 8)) * 10 || 100; trans = pf & 1 ? b[p + 4] : -1; }
        while (b[p]) p += b[p] + 1; p++;
        continue;
      }
      if (t !== 0x2C) break;
      const fx = b[p] | (b[p + 1] << 8), fy = b[p + 2] | (b[p + 3] << 8), fw = b[p + 4] | (b[p + 5] << 8), fh = b[p + 6] | (b[p + 7] << 8), lf = b[p + 8]; p += 9;
      let ct = gct;
      if (lf & 0x80) { const n = 3 << ((lf & 7) + 1); ct = b.subarray(p, p + n); p += n; }
      const interlaced = !!(lf & 0x40), minCode = b[p++];
      const data = []; while (b[p]) { for (let i = 1; i <= b[p]; i++) data.push(b[p + i]); p += b[p] + 1; } p++;
      const px = lzw(minCode, data, fw * fh);
      const before = disposal === 3 ? canvas.slice() : null;
      const rows = interlaced ? interlace(fh) : null;
      for (let i = 0; i < fw * fh; i++) {
        const c = px[i]; if (c === trans || !ct) continue;
        const r = rows ? rows[(i / fw) | 0] : (i / fw) | 0, x = fx + (i % fw), y = fy + r;
        if (x >= 64 || y >= 32) continue;
        const o = (y * 64 + x) * 4; canvas[o] = ct[c * 3]; canvas[o + 1] = ct[c * 3 + 1]; canvas[o + 2] = ct[c * 3 + 2]; canvas[o + 3] = 255;
      }
      frames.push({ delay: Math.max(20, delay), rgba: canvas.slice() });
      if (disposal === 2) for (let y = fy; y < Math.min(32, fy + fh); y++) for (let x = fx; x < Math.min(64, fx + fw); x++) canvas.fill(0, (y * 64 + x) * 4, (y * 64 + x) * 4 + 4);
      if (before) canvas.set(before);
      delay = 100; trans = -1; disposal = 0;
    }
    return { w, h, frames };
  }
  function interlace(h) { const r = []; for (const [s, st] of [[0, 8], [4, 8], [2, 4], [1, 2]]) for (let y = s; y < h; y += st) r.push(y); return r; }
  function lzw(minCode, data, count) {
    const out = new Uint8Array(count), clear = 1 << minCode, eoi = clear + 1;
    let size = minCode + 1, dict = [], prev = null, bits = 0, acc = 0, o = 0, i = 0;
    const reset = () => { dict = []; for (let k = 0; k < clear; k++) dict[k] = [k]; dict[clear] = []; dict[eoi] = null; size = minCode + 1; prev = null; };
    reset();
    while (o < count) {
      while (bits < size) { if (i >= data.length) return out; acc |= data[i++] << bits; bits += 8; }
      const code = acc & ((1 << size) - 1); acc >>= size; bits -= size;
      if (code === clear) { reset(); continue; }
      if (code === eoi) break;
      let entry;
      if (code < dict.length && dict[code]) entry = dict[code];
      else if (prev) entry = prev.concat(prev[0]);
      else break;
      for (const v of entry) if (o < count) out[o++] = v;
      if (prev && dict.length < 4096) { dict.push(prev.concat(entry[0])); if (dict.length === (1 << size) && size < 12) size++; }
      prev = entry;
    }
    return out;
  }

  // ---------- drawing ----------
  // S: { theme }, app: parsed app.json, vals: field values, ms: time on this slide,
  // assets: { 'file.gif': decoded gif }, opts.noMatch: data.select found nothing.
  const ROLL = new WeakMap(); // (v1.16.30) per-block odometer state
  function draw(g, S, app, vals, ms, assets, opts) {
    const th = root.Screens ? root.Screens.themeOf(S || {}) : { acc: [255, 184, 61], br: [241, 228, 204], mut: [169, 147, 122] };
    const sc = app.screen || {};
    const tc = c => { const v = color(c, vals, th); return g.tint(v[0], v[1], v[2]); };
    if (sc.bg) g.fillRect(0, 0, 64, 32, tc(sc.bg));
    if (opts && opts.noMatch && app.data && app.data.noMatch) {
      const msg = fill(app.data.noMatch, vals);
      return drawText(g, { text: msg, x: 32, y: 12, align: 'center' }, msg, tc('muted'));
    }
    for (const bl of sc.blocks || []) {
      if (!when(bl.when, vals)) continue;
      const c = tc(bl.color);
      switch (bl.type) {
        case 'text': drawText(g, bl, fill(bl.text, vals), c); break;
        case 'clocknum': {
          const s = fill(bl.text, vals).replace(/[^0-9.:\-]/g, ''), h = bl.h || 15;
          const w = root.ClockDigits.clockNumWidth(s, h), x = alignX(bl, w);
          if (bl.roll) { // (v1.16.30) odometer roll, like the clock
            const R = ROLL.get(bl) || { cur: s, prev: s, at: [] }, now = Date.now();
            if (R.cur !== s) { const same = R.cur.length === s.length; R.prev = same ? R.cur : s; R.at = [...s].map((ch, i) => same && R.cur[i] !== ch ? now : 0); R.cur = s; }
            ROLL.set(bl, R);
            root.ClockDigits.drawClockNumber(g, s, x, bl.y || 0, h, c, R.prev, [...s].map((ch, i) => R.at[i] ? Math.min(1, (now - R.at[i]) / 380) : 1));
          } else root.ClockDigits.drawClockNumber(g, s, x, bl.y || 0, h, c); break;
        }
        case 'rect': if (bl.fill === false) { g.hline(bl.x, bl.y, bl.w, c); g.hline(bl.x, bl.y + bl.h - 1, bl.w, c); g.vline(bl.x, bl.y, bl.h, c); g.vline(bl.x + bl.w - 1, bl.y, bl.h, c); } else g.fillRect(bl.x, bl.y, bl.w, bl.h, c); break;
        case 'line': g.line(bl.x1, bl.y1, bl.x2, bl.y2, c); break;
        case 'bar': {
          const v = parseFloat(fill(bl.value, vals)), max = parseFloat(fill(String(bl.max == null ? 100 : bl.max), vals)) || 100;
          if (bl.bg) g.fillRect(bl.x, bl.y, bl.w, bl.h, tc(bl.bg));
          const fw = isNaN(v) ? 0 : Math.round(Math.max(0, Math.min(1, v / max)) * bl.w);
          g.fillRect(bl.x, bl.y, fw, bl.h, c); break;
        }
        case 'bitmap': {
          const pal = {}; for (const [k, v] of Object.entries(bl.palette || {})) pal[k] = tc(v);
          (bl.rows || []).forEach((row, j) => { for (let i = 0; i < row.length; i++) if (pal[row[i]]) g.px((bl.x || 0) + i, (bl.y || 0) + j, pal[row[i]]); });
          break;
        }
        case 'gif': {
          const a = assets && assets[bl.src]; if (!a || !a.frames.length) break;
          const total = a.frames.reduce((s, f) => s + f.delay, 0); let t = ms % total, f = a.frames[0];
          for (const fr of a.frames) { if (t < fr.delay) { f = fr; break; } t -= fr.delay; }
          for (let i = 0; i < 2048; i++) if (f.rgba[i * 4 + 3]) g.px((bl.x || 0) + (i % 64), (bl.y || 0) + ((i / 64) | 0), g.tint(f.rgba[i * 4], f.rgba[i * 4 + 1], f.rgba[i * 4 + 2]));
          break;
        }
      }
    }
  }
  function alignX(bl, w) { const x = bl.x || 0; return bl.align === 'center' ? Math.floor(x - w / 2) : bl.align === 'right' ? x - w + 1 : x; }
  // Text: classic 5x7 font at size 1-3, or "small" (TomThumb). "fit": true drops
  // to the next smaller size (and finally to small) until it fits 64px.
  function drawText(g, bl, s, c) {
    let font = bl.font === 'small' ? 'small' : 'classic', size = Math.max(1, Math.min(3, bl.size || 1));
    const width = () => font === 'small' ? g.ttW(s) : g.classicW(s, size);
    if (bl.fit !== false) while (width() > 64 && font === 'classic') { if (size > 1) size--; else font = 'small'; }
    const x = alignX(bl, width()), y = bl.y || 0;
    if (font === 'small') g.ttPrint(s, x, y + 5, c);
    else { g.setFont(null); g.setTextSize(size); g.setTextColor(c); g.setCursor(x, y); g.print(s); g.setTextSize(1); }
  }

  root.AppScreen = { draw, fill, fmt, compact, comma, when, extract, dataUrl, getPath, decodeGif, color };
})(typeof window !== 'undefined' ? window : globalThis);
