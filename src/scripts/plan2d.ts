// Czytelny rzut 2D rysowany z tych samych danych co makieta 3D: duże nazwy i metraże, wymiary obrysu z boku.
import type { Floor, Kit, Layout, R4, Side } from './layouts/types';

const NAVY = '#0b162a', EMBER = '#cf3f20', LINE = '#8d97a6', FILL: Record<string, string> = { wood: '#fbf1dc', tile: '#dcecf7', stone: '#e9e7e2' };
const S = 100; // px na metr
const n = (v: number) => (v * S).toFixed(1);
const rc = (x1: number, y1: number, x2: number, y2: number, a = '') => `<rect x="${n(Math.min(x1, x2))}" y="${n(Math.min(y1, y2))}" width="${n(Math.abs(x2 - x1))}" height="${n(Math.abs(y2 - y1))}" ${a}/>`;
const ci = (x: number, y: number, r: number, a = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${a}/>`;
const ln = (x1: number, y1: number, x2: number, y2: number, a = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" ${a}/>`;
const F = `fill="#fff" stroke="${LINE}" stroke-width="1.6"`, m = (v: number) => v.toFixed(2).replace('.', ',') + ' m';

/** zestaw helperów jak w makiecie 3D, ale rysujący symbole mebli na płasko */
function kit2d(out: string[]): Kit {
  const fake = () => ({ rotation: {}, position: {}, scale: { set() {} } });
  const mat = new Proxy({}, { get: (_, p) => String(p) }) as Kit['mat'];
  return {
    mat,
    box(x1, y1, x2, y2, h, mt, y0 = 0) { if (mt === 'glass' || (y0 > 0.5 && h <= 0.05 && mt !== 'cap' && mt !== 'chrome')) return fake(); out.push(rc(x1, y1, x2, y2, mt === 'cap' || mt === 'frame' ? `fill="#c9ced6" stroke="${LINE}" stroke-width="1"` : F)); return fake(); },
    cyl(x, y, r, h, mt) { if (r >= 0.05) out.push(ci(x, y, r, mt === 'frame' ? `fill="none" stroke="${LINE}" stroke-width="1.2"` : F)); return fake(); },
    bed(x1, y1, x2, y2, head) {
      out.push(rc(x1, y1, x2, y2, F + ' rx="6"')); const v = head === 'N' || head === 'S', k = v ? (x2 - x1 > 1.3 ? 2 : 1) : (y2 - y1 > 1.3 ? 2 : 1);
      for (let i = 0; i < k; i++) { if (v) { const w = (x2 - x1 - 0.16) / k, py = head === 'N' ? y1 + 0.1 : y2 - 0.45; out.push(rc(x1 + 0.08 + i * w + 0.03, py, x1 + 0.08 + (i + 1) * w - 0.03, py + 0.35, F + ' rx="5"')); } else { const w = (y2 - y1 - 0.16) / k, px = head === 'W' ? x1 + 0.1 : x2 - 0.45; out.push(rc(px, y1 + 0.08 + i * w + 0.03, px + 0.35, y1 + 0.08 + (i + 1) * w - 0.03, F + ' rx="5"')); } }
      const a = `stroke="${LINE}" stroke-width="1.4"`; out.push(head === 'N' ? ln(x1, y1 + 0.62, x2, y1 + 0.62, a) : head === 'S' ? ln(x1, y2 - 0.62, x2, y2 - 0.62, a) : head === 'W' ? ln(x1 + 0.62, y1, x1 + 0.62, y2, a) : ln(x2 - 0.62, y1, x2 - 0.62, y2, a));
    },
    sofa(x1, y1, x2, y2, back) { out.push(rc(x1, y1, x2, y2, F + ' rx="8"')); const b = 0.2, g = `fill="#e3e6eb" stroke="${LINE}" stroke-width="1.2" rx="5"`; out.push(back === 'W' ? rc(x1, y1, x1 + b, y2, g) : back === 'E' ? rc(x2 - b, y1, x2, y2, g) : back === 'N' ? rc(x1, y1, x2, y1 + b, g) : rc(x1, y2 - b, x2, y2, g)); },
    table(x, y, r) { for (let i = 0; i < 4; i++) { const a = (Math.PI / 2) * i + Math.PI / 4; out.push(ci(x + Math.cos(a) * (r + 0.2), y + Math.sin(a) * (r + 0.2), 0.19, F)); } out.push(ci(x, y, r, F)); },
    tableRect(x1, y1, x2, y2) { const k = Math.max(1, Math.round((x2 - x1) / 0.7)); for (let i = 0; i < k; i++) { const cx = x1 + ((x2 - x1) / k) * (i + 0.5); out.push(rc(cx - 0.2, y1 - 0.38, cx + 0.2, y1 + 0.05, F + ' rx="5"'), rc(cx - 0.2, y2 - 0.05, cx + 0.2, y2 + 0.38, F + ' rx="5"')); } out.push(rc(x1, y1, x2, y2, F + ' rx="3"')); },
    tub(x1, y1, x2, y2) { out.push(rc(x1, y1, x2, y2, F + ' rx="4"'), rc(x1 + 0.07, y1 + 0.07, x2 - 0.07, y2 - 0.07, `fill="#eaf4fb" stroke="${LINE}" stroke-width="1.2" rx="16"`)); },
    plant(x, y, s = 1) { out.push(ci(x, y, 0.22 * s, 'fill="#cfe5cc" stroke="#6f9d6b" stroke-width="1.4"')); },
    wardrobe(x1, y1, x2, y2) { const a = `stroke="${LINE}" stroke-width="1"`; out.push(rc(x1, y1, x2, y2, F), ln(x1, y1, x2, y2, a), ln(x1, y2, x2, y1, a)); },
    toilet(x, y, face) { const dx = face === 'E' ? 1 : face === 'W' ? -1 : 0, dy = face === 'S' ? 1 : face === 'N' ? -1 : 0; out.push(rc(x - (dx ? 0.09 : 0.19), y - (dy ? 0.09 : 0.19), x + (dx ? 0.09 : 0.19), y + (dy ? 0.09 : 0.19), F + ' rx="3"'), `<ellipse cx="${n(x + dx * 0.32)}" cy="${n(y + dy * 0.32)}" rx="${n(dx ? 0.24 : 0.18)}" ry="${n(dy ? 0.24 : 0.18)}" ${F}/>`); },
    sink(x1, y1, x2, y2) { out.push(rc(x1, y1, x2, y2, F + ' rx="3"'), ci((x1 + x2) / 2, (y1 + y2) / 2, Math.min(0.15, Math.min(x2 - x1, y2 - y1) / 2 - 0.05), `fill="#eaf4fb" stroke="${LINE}" stroke-width="1.2"`)); },
    shower(x1, y1, x2, y2) { const a = `stroke="${LINE}" stroke-width="1"`; out.push(rc(x1, y1, x2, y2, `fill="#eaf4fb" stroke="${LINE}" stroke-width="1.6"`), ln(x1, y1, x2, y2, a), ln(x1, y2, x2, y1, a), ci((x1 + x2) / 2, (y1 + y2) / 2, 0.05, F)); },
    rug(x1, y1, x2, y2) { out.push(rc(x1, y1, x2, y2, `fill="rgba(255,255,255,.55)" stroke="${LINE}" stroke-width="1" stroke-dasharray="5 4" rx="4"`)); },
    stairs(x1, y1, x2, y2, up, axis = 'y', o = {}) {
      const k = o.n ?? (up ? 15 : 10), a = `stroke="${LINE}" stroke-width="1.3"`; out.push(rc(x1, y1, x2, y2, `fill="#fff" stroke="${NAVY}" stroke-width="1.6"`));
      for (let i = 1; i < k; i++) out.push(axis === 'y' ? ln(x1, y1 + ((y2 - y1) / k) * i, x2, y1 + ((y2 - y1) / k) * i, a) : ln(x1 + ((x2 - x1) / k) * i, y1, x1 + ((x2 - x1) / k) * i, y2, a));
      if (!up) return; // strzałka w kierunku wchodzenia
      const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, hi = !o.rev, b = `stroke="${NAVY}" stroke-width="2.2" marker-end="url(#ar)"`;
      out.push(axis === 'y' ? (hi ? ln(cx, y2 - 0.12, cx, y1 + 0.14, b) : ln(cx, y1 + 0.12, cx, y2 - 0.14, b)) : (hi ? ln(x2 - 0.12, cy, x1 + 0.14, cy, b) : ln(x1 + 0.12, cy, x2 - 0.14, cy, b)));
    },
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** rzut jednej kondygnacji jako SVG (tekst); dims: wymiary obrysu z góry i z lewej */
export function planSvg(L: Layout, floor: 'parter' | 'poddasze', dims = true): string {
  const f: Floor = L[floor] ?? L.parter, W = L.w, D = L.d, T = L.t ?? 0.28, PT = L.pt ?? 0.12, pad = dims ? 0.62 : 0.06, o: string[] = [];
  // podłogi
  o.push(rc(0, 0, W, D, 'fill="#fff"'));
  if (f.slab) { o.push(rc(T, T, W - T, D - T, 'fill="url(#void)"')); f.slab.forEach((r) => o.push(rc(r[0], r[1], r[2], r[3], `fill="${FILL.wood}"`))); } else o.push(rc(T, T, W - T, D - T, `fill="${FILL.wood}"`));
  f.rooms.forEach((r) => o.push(rc(r.r[0], r.r[1], r.r[2], r.r[3], `fill="${FILL[r.f]}"`)));
  f.furnish(kit2d(o));
  // ściany zewnętrzne z otworami
  (['N', 'S', 'W', 'E'] as Side[]).forEach((side) => {
    const len = side === 'N' || side === 'S' ? W : D, ops = [...(f.openings[side] ?? [])].sort((p, q) => p.a - q.a), R = (a: number, b: number, i = 0, j = T): R4 => side === 'N' ? [a, i, b, j] : side === 'S' ? [a, D - j, b, D - i] : side === 'W' ? [i, a, j, b] : [W - j, a, W - i, b];
    let at = 0; ops.forEach((p) => { o.push(rc(...R(at, p.a), `fill="${NAVY}"`)); at = p.b;
      if (p.door) { // skrzydło i łuk otwierania do środka
        const r = p.b - p.a, [hx, hy] = side === 'N' ? [p.a, T] : side === 'S' ? [p.a, D - T] : side === 'W' ? [T, p.a] : [W - T, p.a], [ex, ey] = side === 'N' ? [hx, hy + r] : side === 'S' ? [hx, hy - r] : side === 'W' ? [hx + r, hy] : [hx - r, hy], [cx, cy] = side === 'N' || side === 'S' ? [p.b, hy] : [hx, p.b];
        o.push(rc(...R(p.a, p.b), 'fill="#fff"'), ln(hx, hy, ex, ey, `stroke="${NAVY}" stroke-width="3"`), `<path d="M${n(ex)} ${n(ey)} A${n(r)} ${n(r)} 0 0 ${side === 'N' || side === 'E' ? 0 : 1} ${n(cx)} ${n(cy)}" fill="none" stroke="${LINE}" stroke-width="1.3" stroke-dasharray="5 4"/>`);
      } else { const g = R(p.a, p.b), mid = R(p.a, p.b, T / 2 - 0.012, T / 2 + 0.012); o.push(rc(...g, `fill="#cfe8fb" stroke="${NAVY}" stroke-width="1.6"`), rc(...mid, `fill="${NAVY}"`)); } });
    o.push(rc(...R(at, len), `fill="${NAVY}"`));
  });
  // ściany działowe
  f.walls.forEach(([x1, y1, x2, y2]) => { const e = PT / 2; o.push(x1 === x2 ? rc(x1 - e, y1 - e, x1 + e, y2 + e, `fill="${NAVY}"`) : rc(x1 - e, y1 - e, x2 + e, y1 + e, `fill="${NAVY}"`)); });
  // podpisy: nazwa i metraż, dopasowane do szerokości pomieszczenia
  f.rooms.forEach((r) => { if (!r.n) return; const w = r.r[2] - r.r[0], h = r.r[3] - r.r[1], cx = (r.r[0] + r.r[2]) / 2, cy = (r.r[1] + r.r[3]) / 2;
    const words = r.n.split(' '), two = r.n.length > 9 && words.length > 1 && r.n.length * 0.15 > w - 0.1, l1 = two ? words.slice(0, Math.ceil(words.length / 2)).join(' ') : r.n, l2 = two ? words.slice(Math.ceil(words.length / 2)).join(' ') : '';
    const longest = Math.max(l1.length, l2.length, r.a ? r.a.length * 1.1 : 0), fs = Math.max(0.15, Math.min(0.27, (w - 0.1) / (longest * 0.56), (h - 0.1) / ((two ? 2 : 1) + (r.a ? 1.15 : 0)) / 1.15)), lines = [l1, l2].filter(Boolean), tot = lines.length * fs * 1.15 + (r.a ? fs * 1.3 : 0); let y = cy - tot / 2 + fs * 0.9;
    const t = (s: string, size: number, fill: string) => { const e = `<text x="${n(cx)}" y="${n(y)}" font-size="${n(size)}" font-weight="800" text-anchor="middle" fill="${fill}" stroke="#fff" stroke-width="${n(size * 0.28)}" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text>`; y += size * 1.15; return e; };
    lines.forEach((s) => o.push(t(s, fs, NAVY))); if (r.a) { y += fs * 0.05; o.push(t(r.a, fs * 1.1, EMBER)); } });
  if (f.slab) { const s = f.slab, vx = s.every((r) => r[2] < W - T - 0.5) ? (Math.max(...s.map((r) => r[2])) + W - T) / 2 : s.every((r) => r[0] > T + 0.5) ? (T + Math.min(...s.map((r) => r[0]))) / 2 : -1; if (vx > 0) o.push(`<text x="${n(vx)}" y="${n(D / 2)}" font-size="${n(0.2)}" font-weight="700" text-anchor="middle" fill="#5d6878">pustka nad parterem</text>`); }
  // wymiary obrysu
  if (dims) { const a = `stroke="${NAVY}" stroke-width="2"`, dy = -0.3, dx = -0.3;
    o.push(ln(0, dy, W, dy, a), ln(0, dy - 0.1, 0, dy + 0.1, a), ln(W, dy - 0.1, W, dy + 0.1, a), `<rect x="${n(W / 2 - 0.62)}" y="${n(dy - 0.2)}" width="${n(1.24)}" height="${n(0.4)}" fill="#fff"/><text x="${n(W / 2)}" y="${n(dy + 0.1)}" font-size="${n(0.3)}" font-weight="800" text-anchor="middle" fill="${NAVY}">${m(W)}</text>`);
    o.push(ln(dx, 0, dx, D, a), ln(dx - 0.1, 0, dx + 0.1, 0, a), ln(dx - 0.1, D, dx + 0.1, D, a), `<g transform="translate(${n(dx)} ${n(D / 2)}) rotate(-90)"><rect x="${n(-0.62)}" y="${n(-0.2)}" width="${n(1.24)}" height="${n(0.4)}" fill="#fff"/><text y="${n(0.1)}" font-size="${n(0.3)}" font-weight="800" text-anchor="middle" fill="${NAVY}">${m(D)}</text></g>`); }
  const vw = (W + pad + 0.06) * S, vh = (D + pad + 0.06) * S;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(-pad)} ${n(-pad)} ${vw.toFixed(1)} ${vh.toFixed(1)}" width="${vw.toFixed(0)}" height="${vh.toFixed(0)}" font-family="Manrope, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${NAVY}"/></marker><pattern id="void" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#f4f5f7"/><line x1="0" y1="0" x2="0" y2="14" stroke="#d5d9e0" stroke-width="3"/></pattern></defs><rect x="${n(-pad)}" y="${n(-pad)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#fff"/>${o.join('')}</svg>`;
}
export const planUrl = (L: Layout, floor: 'parter' | 'poddasze', dims = true) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(planSvg(L, floor, dims));
