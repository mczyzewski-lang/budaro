// Kontrola makiety 3D z rzutem: rysuje dane układu jako schemat obok wycinka rysunku i nakłada jedno na drugie.
// node tools/plan-check.mjs <plik układu .ts> <nr wersji od 0> <parter|poddasze> <rzut .webp> <x,y,w,h obrysu zewn. w px> <wynik.png>
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
const [file, idx, floorName, img, crop, out] = process.argv.slice(2);
const layouts = (await import(pathToFileURL(resolve(file)).href)).default, L = layouts[+idx], F = L[floorName];
if (!F) { console.error('brak kondygnacji', floorName); process.exit(1); }
const { w: W, d: D } = L, T = L.t ?? 0.28, PT = L.pt ?? 0.12, S = 110; // px na metr
const shapes = [], R = (x1, y1, x2, y2) => [Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)];
const fake = () => ({ rotation: {}, position: {}, scale: { set() {} } });
const item = (label) => (x1, y1, x2, y2, extra) => { shapes.push({ k: 'item', r: R(x1, y1, x2, y2), label, extra }); };
const mat = new Proxy({}, { get: (_, p) => String(p) });
const kit = { mat,
  box(x1, y1, x2, y2, h, m, y0 = 0) { shapes.push({ k: 'box', r: R(x1, y1, x2, y2), m }); return fake(); },
  cyl(x, y, r) { shapes.push({ k: 'cyl', c: [x, y, r] }); return fake(); },
  bed: (x1, y1, x2, y2, head) => item('łóżko')(x1, y1, x2, y2, { head }), sofa: (x1, y1, x2, y2, back) => item('sofa')(x1, y1, x2, y2, { head: back }),
  table(x, y, r) { shapes.push({ k: 'cyl', c: [x, y, r], label: 'stół' }); shapes.push({ k: 'cyl', c: [x, y, r + 0.45], dash: true }); },
  tableRect: (x1, y1, x2, y2) => { item('stół')(x1, y1, x2, y2); shapes.push({ k: 'box', r: R(x1, y1 - 0.5, x2, y2 + 0.5), dash: true }); },
  tub: item('wanna'), wardrobe: item('szafa'), sink: item('umyw.'), shower: item('prysznic'), rug(x1, y1, x2, y2) { shapes.push({ k: 'box', r: R(x1, y1, x2, y2), dash: true }); },
  plant(x, y, s = 1) { shapes.push({ k: 'cyl', c: [x, y, 0.2 * s], label: '' }); },
  toilet(x, y, face) { const dx = face === 'E' ? 1 : face === 'W' ? -1 : 0, dy = face === 'S' ? 1 : face === 'N' ? -1 : 0; shapes.push({ k: 'item', r: R(x - 0.2 + Math.min(0, dx * 0.5), y - 0.2 + Math.min(0, dy * 0.5), x + 0.2 + Math.max(0, dx * 0.5), y + 0.2 + Math.max(0, dy * 0.5)), label: 'WC' }); },
  stairs(x1, y1, x2, y2, up, axis = 'y', o = {}) { shapes.push({ k: 'stairs', r: R(x1, y1, x2, y2), up, axis, o }); },
};
F.furnish(kit);
const px = (v) => (v * S).toFixed(1), rect = ([x, y, w, h], a) => `<rect x="${px(x)}" y="${px(y)}" width="${px(w)}" height="${px(h)}" ${a}/>`;
let svg = '';
svg += rect([0, 0, W, D], 'fill="#3b4252"') + (F.slab ? rect([T, T, W - 2 * T, D - 2 * T], 'fill="#fff"') + F.slab.map((r) => rect(R(...r), 'fill="#f1ead9"')).join('') : rect([T, T, W - 2 * T, D - 2 * T], 'fill="#f1ead9"'));
const fills = { wood: '#f6d9a8', tile: '#bcdcf5', stone: '#d3d3d3' };
F.rooms.forEach((r) => { svg += rect(R(...r.r), `fill="${fills[r.f]}" stroke="#b58a3c" stroke-width="1" stroke-dasharray="4 3"`); });
for (const side of ['N', 'S', 'W', 'E']) for (const o of F.openings[side] ?? []) {
  const r = side === 'N' ? [o.a, 0, o.b - o.a, T] : side === 'S' ? [o.a, D - T, o.b - o.a, T] : side === 'W' ? [0, o.a, T, o.b - o.a] : [W - T, o.a, T, o.b - o.a];
  svg += rect(r, `fill="${o.door ? '#ff7a1a' : o.sill > 0 ? '#5bb8ff' : '#00d0c0'}"`);
}
F.walls.forEach(([x1, y1, x2, y2]) => { const e = PT / 2; svg += rect(x1 === x2 ? R(x1 - e, y1 - e, x1 + e, y2 + e) : R(x1 - e, y1 - e, x2 + e, y1 + e), 'fill="#d1242f"'); if (x1 !== x2 && y1 !== y2) console.error('UWAGA: ściana ukośna', [x1, y1, x2, y2]); });
for (const s of shapes) {
  if (s.k === 'cyl') svg += `<circle cx="${px(s.c[0])}" cy="${px(s.c[1])}" r="${px(s.c[2])}" fill="none" stroke="#1f7a3a" stroke-width="1.5" ${s.dash ? 'stroke-dasharray="3 3"' : ''}/>` + (s.label ? `<text x="${px(s.c[0])}" y="${px(s.c[1])}" font-size="11" text-anchor="middle" fill="#1f7a3a">${s.label}</text>` : '');
  else if (s.k === 'box') svg += rect(s.r, `fill="none" stroke="#6b7280" stroke-width="1" ${s.dash ? 'stroke-dasharray="3 3"' : ''}`);
  else if (s.k === 'item') svg += rect(s.r, 'fill="rgba(31,122,58,.12)" stroke="#1f7a3a" stroke-width="2"') + `<text x="${px(s.r[0] + s.r[2] / 2)}" y="${px(s.r[1] + s.r[3] / 2)}" font-size="11" text-anchor="middle" fill="#14532d">${s.label}${s.extra?.head ? ' (' + s.extra.head + ')' : ''}</text>`;
  else { const [x, y, w, h] = s.r, n = s.o.n ?? (s.up ? 15 : 10); svg += rect(s.r, 'fill="rgba(124,58,237,.15)" stroke="#7c3aed" stroke-width="2"');
    for (let i = 1; i < n; i++) svg += s.axis === 'y' ? `<line x1="${px(x)}" x2="${px(x + w)}" y1="${px(y + (h / n) * i)}" y2="${px(y + (h / n) * i)}" stroke="#7c3aed"/>` : `<line y1="${px(y)}" y2="${px(y + h)}" x1="${px(x + (w / n) * i)}" x2="${px(x + (w / n) * i)}" stroke="#7c3aed"/>`;
    svg += `<text x="${px(x + w / 2)}" y="${px(y + h / 2)}" font-size="11" text-anchor="middle" fill="#4c1d95">${s.up ? `${(s.o.from ?? 0)}→${(s.o.from ?? 0) + n} szczyt: ${s.axis === 'y' ? (s.o.rev ? 'dół' : 'góra') : (s.o.rev ? 'prawo' : 'lewo')}` : 'otwór schodów'}</text>`; }
}
F.rooms.forEach((r) => { if (r.n) svg += `<text x="${px((r.r[0] + r.r[2]) / 2)}" y="${px((r.r[1] + r.r[3]) / 2 - 0.12)}" font-size="13" font-weight="700" text-anchor="middle" fill="#0b162a" stroke="#fff" stroke-width="3" paint-order="stroke">${r.n}${r.a ? ' ' + r.a : ''}</text>`; });
const grid = Array.from({ length: Math.ceil(W) + 1 }, (_, i) => `<line x1="${px(i)}" x2="${px(i)}" y1="0" y2="${px(D)}" stroke="rgba(0,0,0,.18)"/><text x="${px(i) - -2}" y="10" font-size="9" fill="#000">${i}</text>`).join('') + Array.from({ length: Math.ceil(D) + 1 }, (_, i) => `<line y1="${px(i)}" y2="${px(i)}" x1="0" x2="${px(W)}" stroke="rgba(0,0,0,.18)"/><text x="2" y="${px(i) - 2}" font-size="9" fill="#000">${i}</text>`).join('');
const [cx, cy, cw, ch] = crop.split(',').map(Number), b64 = readFileSync(img).toString('base64'), w = W * S, h = D * S;
const plan = (extra = '') => `<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#fff;flex:none"><img src="data:image/webp;base64,${b64}" style="position:absolute;transform-origin:0 0;transform:scale(${w / cw},${h / ch});left:${(-cx * w) / cw}px;top:${(-cy * h) / ch}px">${extra}</div>`;
const sv = (o, g = '') => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0;opacity:${o};font-family:sans-serif">${svg}${g}</svg>`;
const html = `<body style="margin:0;padding:12px;background:#888;font-family:sans-serif"><div style="color:#fff;font-size:14px;margin-bottom:6px">${file} [${idx}] ${floorName} · obrys ${W} × ${D} m · lewo: rysunek (wycinek ${crop}) · środek: dane makiety · prawo: nałożenie z siatką co 1 m</div><div style="display:flex;gap:12px">${plan()}<div style="position:relative;width:${w}px;height:${h}px;background:#fff;flex:none">${sv(1)}</div>${plan(sv(0.5, grid))}</div></body>`;
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node-tools/node_modules/playwright'); }
const b = await pw.chromium.launch(), p = await b.newPage({ viewport: { width: Math.ceil(w * 3 + 60), height: Math.ceil(h + 60) } });
await p.setContent(html); await p.screenshot({ path: out }); await b.close(); console.log('zapisano', out);
