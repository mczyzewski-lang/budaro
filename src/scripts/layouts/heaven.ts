// Modern Heaven 63: obrys 6,72 × 5,18 m, ściany zewnętrzne 22,5 cm (wersja 4: 27,5 cm), działowe 8 cm. Meble są poglądowe.
import type { Floor, Kit, Layout, Opening, R4, Room } from './types';

const W = 6.72, D = 5.18;
// otwory wspólne dla wszystkich wersji: okno kuchni (N), przeszklenie szczytowe (E), okno łazienki i drzwi (S), okno piętra (W)
const WIN_N: Opening = { a: 0.86, b: 1.97, sill: 1.0 }, GLZ_E: Opening = { a: 0.34, b: 4.83, sill: 0 }, WIN_S: Opening = { a: 0.89, b: 1.37, sill: 1.0 }, WIN_W: Opening = { a: 1.49, b: 3.68, sill: 1.0 };
const door = (b: number): Opening => ({ a: 1.68, b, sill: 0, door: true });
const chair = (k: Kit, x: number, y: number) => { k.cyl(x, y, 0.2, 0.06, k.mat.fabric2, 0.42); k.cyl(x, y, 0.03, 0.42, k.mat.oak); };
const tbl = (k: Kit, x1: number, y1: number, x2: number, y2: number, ch: number[][]) => { k.box(x1, y1, x2, y2, 0.04, k.mat.oak, 0.72); for (const [lx, ly] of [[x1 + 0.08, y1 + 0.08], [x2 - 0.08, y1 + 0.08], [x1 + 0.08, y2 - 0.08], [x2 - 0.08, y2 - 0.08]]) k.cyl(lx, ly, 0.03, 0.72, k.mat.oak); ch.forEach(([x, y]) => chair(k, x, y)); };
const desk = (k: Kit, x1: number, y1: number, x2: number, y2: number, cy: number) => { k.box(x1, y1, x2, y2, 0.74, k.mat.oak); chair(k, (x1 + x2) / 2, cy); };
const glass = (k: Kit, x1: number, y1: number, x2: number, y2: number) => k.box(x1, y1, x2, y2, 0.9, k.mat.glass, 0.02, false);
/** blat przy ścianie zachodniej x0–x0+0,6: zlew (sy), płyta (hy), opcjonalnie lodówka od fy do y1 */
const kitchen = (k: Kit, x0: number, y0: number, y1: number, sy: number, hy: number, fy?: number) => {
  const m = k.mat, x1 = x0 + 0.6, ye = fy ?? y1;
  k.box(x0, y0, x1, ye, 0.86, m.white); k.box(x0, y0, x1 + 0.02, ye, 0.04, m.top, 0.86);
  k.box(x0 + 0.1, sy, x0 + 0.5, sy + 0.5, 0.02, m.chrome, 0.9, false); k.cyl(x0 + 0.08, sy + 0.25, 0.015, 0.25, m.chrome, 0.9);
  k.box(x0 + 0.06, hy, x0 + 0.54, hy + 0.56, 0.012, m.cap, 0.9, false); for (const [cx, cy] of [[0.18, 0.15], [0.42, 0.15], [0.18, 0.41], [0.42, 0.41]]) k.cyl(x0 + cx, hy + cy, 0.07, 0.006, m.frame, 0.912);
  if (fy !== undefined) k.box(x0, fy, x1, y1, 1.25, m.chrome);
};
/** Schody zabiegowe w literę U: pierwszy bieg (strona `first`) od y0 w dół rysunku do yw, zabieg 2×3 stopnie do yb, drugi bieg w górę rysunku do y1. */
const ust = (k: Kit, xa: number, xm: number, xb: number, y0: number, yw: number, yb: number, y1: number, n1: number, first: 'E' | 'W') => {
  const e = first === 'E', n2 = 15 - 6 - n1;
  k.stairs(e ? xm : xa, y0, e ? xb : xm, yw, true, 'y', { n: n1, from: 0, rev: true }); k.stairs(e ? xm : xa, yw, e ? xb : xm, yb, true, 'y', { n: 3, from: n1, rev: true });
  k.stairs(e ? xa : xm, yw, e ? xm : xb, yb, true, 'x', { n: 3, from: n1 + 3, rev: !e }); k.stairs(e ? xa : xm, y1, e ? xm : xb, yw, true, 'y', { n: n2, from: n1 + 6 });
};
const living = (k: Kit, tv: number) => { // stół z 5 krzesłami, narożnik, ława, szafka RTV
  const m = k.mat;
  tbl(k, 1.9, 0.27, 2.69, 1.66, [[1.72, 0.61], [1.72, 1.32], [2.87, 0.61], [2.87, 1.32], [2.3, 1.84]]);
  k.sofa(3.66, 0.33, 5.95, 1.13, 'N'); k.sofa(3.66, 1.13, 4.46, 1.78, 'W'); k.box(4.82, 1.46, 5.82, 2.06, 0.32, m.oak);
  k.box(tv, 4.54, tv + 1.4, 4.92, 0.42, m.oak); k.box(tv + 0.15, 4.78, tv + 1.25, 4.84, 0.65, m.frame, 0.55);
};

// ---------- wersje 1, 2, 3, 5: parter ----------
// sx: [xa, xm, xb] schodów, sw: oś ściany przy schodach, sy: [y0 pierwszego biegu, yw zabiegu, y1 końca drugiego biegu, początek ściany]
type P = { kx: number; hol: R4; holA: string; kA: string; sA: string; bath: string; sx: number[]; sw: number; sy: number[]; n1: number; first: 'E' | 'W'; bd: number[]; db: number; tv: number; shw: number; wc: number; sink: R4 };
const parter = (p: P): Floor => {
  const [xa, , xb] = p.sx, [, , y1, ys] = p.sy, e = p.first === 'E', sr = e ? p.sw + 0.04 : xb;
  return {
    rooms: [
      { n: 'Kuchnia', a: p.kA, r: [0.225, 0.225, p.kx, 2.975], f: 'wood' }, { n: 'Salon', a: p.sA, r: [p.kx, 0.225, 6.495, 2.975], f: 'wood' },
      { n: p.bath, a: '2,58 m²', r: [0.225, 3.055, 1.585, 4.955], f: 'tile' }, { n: 'Hol', a: p.holA, r: p.hol, f: 'stone' },
      ...(p.hol[1] > 3 ? [{ n: '', r: [1.665, 2.975, p.hol[2], p.hol[1]] as R4, f: 'wood' as const }] : []),
      { n: '', r: [p.hol[2], 2.975, sr, 4.955], f: 'wood' }, { n: '', r: [sr, 2.975, 6.495, 4.955], f: 'wood' },
    ],
    walls: [[0.225, 3.015, 1.625, 3.015], [1.625, 3.015, 1.625, p.bd[0]], [1.625, p.bd[1], 1.625, 4.955], [p.sw, ys, p.sw, 4.955]],
    openings: { N: [WIN_N], E: [GLZ_E], S: [WIN_S, door(p.db)] },
    furnish(k) {
      kitchen(k, 0.24, 0.24, 2.96, 0.72, 1.48, 2.38); living(k, p.tv);
      k.shower(0.24, 3.07, p.shw, 3.84); k.toilet(0.32, p.wc, 'E'); k.sink(...p.sink);
      ust(k, xa, p.sx[1], xb, p.sy[0], p.sy[1], 4.955, y1, p.n1, p.first);
    },
  };
};
const P1: P = { kx: 2.745, hol: [1.665, 2.975, 2.745, 4.955], holA: '2,16 m²', kA: '6,95 m²', sA: '15,19 m²', bath: 'Łazienka', sx: [2.745, 3.525, 4.305], sw: 4.345, sy: [2.975, 4.18, 3.46, 2.975], n1: 5, first: 'E', bd: [3.74, 4.45], db: 2.61, tv: 4.72, shw: 1.02, wc: 4.25, sink: [1.06, 4.6, 1.5, 4.93] };
const P2: P = { ...P1, kx: 1.665, hol: [1.665, 3.425, 2.755, 4.955], holA: '1,67 m²', kA: '4,02 m²', sA: '19,40 m²', bath: 'WC', sx: [2.755, 3.475, 4.185], sw: 4.225, sy: [3.47, 4.27, 3.27, 3.27], n1: 4, bd: [3.85, 4.56], tv: 4.5, wc: 4.36, sink: [1.12, 4.65, 1.52, 4.93] };
const P3: P = { ...P1, kx: 2.105, hol: [1.665, 2.975, 3.405, 4.955], holA: '3,44 m²', kA: '5,17 m²', sA: '15,69 m²', sx: [3.485, 4.265, 5.04], sw: 3.445, first: 'W', db: 2.56, tv: 5.06, shw: 1.19, wc: 4.38, sink: [1.07, 4.62, 1.52, 4.93] };

// ---------- piętro: wersje 1 i 5 (5 = bez ściany, open space) ----------
const upper15 = (open: boolean): Floor => ({
  rooms: open
    ? [{ n: 'Open space', a: '20,98 m²', r: [0.225, 0.225, 6.495, 3.46], f: 'wood' }, { n: '', r: [0.225, 3.46, 2.755, 4.955], f: 'wood' }, { n: '', r: [4.305, 3.46, 6.495, 4.955], f: 'wood' }]
    : [{ n: 'Sypialnia', a: '8,89 m²', r: [0.225, 0.225, 2.675, 4.955], f: 'wood' }, { n: 'Pokój', a: '12,09 m²', r: [2.755, 0.225, 6.495, 3.46], f: 'wood' }, { n: '', r: [4.305, 3.46, 6.495, 4.955], f: 'wood' }],
  walls: open ? [] : [[2.715, 0.225, 2.715, 2.22], [2.715, 2.94, 2.715, 4.955]],
  openings: { W: [WIN_W], E: [GLZ_E] },
  furnish(k) {
    const m = k.mat;
    desk(k, 0.5, 0.32, 1.7, 0.82, 1.0); k.wardrobe(2.25, 0.27, 2.65, 1.85); k.bed(0.76, 2.94, 2.15, 4.93, 'S', m.blue); k.box(0.36, 4.53, 0.74, 4.93, 0.45, m.oak); k.box(2.17, 4.53, 2.55, 4.93, 0.45, m.oak);
    k.wardrobe(2.79, 0.27, 3.19, 1.85); desk(k, 3.8, 0.32, 4.99, 0.82, 1.0); k.table(5.37, 2.3, 0.4); k.bed(4.42, 4.0, 6.4, 4.9, 'W', m.sage);
    k.stairs(2.755, 3.46, 4.305, 4.955, false); glass(k, 3.525, 3.4, 4.305, 3.42); glass(k, 4.305, 3.4, 4.325, 4.955);
  },
});

const V2UP: Floor = {
  rooms: [
    { n: 'Pokój', a: '8,89 m²', r: [0.225, 0.225, 2.675, 4.955], f: 'wood' }, { n: 'Garderoba', a: '1,50 m²', r: [2.755, 0.225, 4.185, 1.825], f: 'wood' },
    { n: 'Hol', a: '1,94 m²', r: [2.755, 1.905, 4.185, 3.265], f: 'wood' }, { n: 'Pokój', a: '8,08 m²', r: [4.265, 0.225, 6.495, 4.955], f: 'wood' },
  ],
  walls: [[2.715, 0.225, 2.715, 2.0], [2.715, 2.74, 2.715, 4.955], [4.225, 0.225, 4.225, 2.0], [4.225, 2.74, 4.225, 4.955], [2.715, 1.865, 3.3, 1.865], [4.04, 1.865, 4.225, 1.865]],
  openings: { W: [WIN_W], E: [GLZ_E] },
  furnish(k) {
    const m = k.mat;
    desk(k, 0.35, 0.33, 1.54, 0.83, 1.0); k.wardrobe(2.25, 0.27, 2.65, 1.85); k.bed(0.76, 2.94, 2.15, 4.93, 'S', m.blue); k.box(0.46, 4.63, 0.74, 4.93, 0.45, m.oak); k.box(2.17, 4.63, 2.45, 4.93, 0.45, m.oak);
    k.wardrobe(2.79, 0.27, 3.19, 1.8); k.wardrobe(3.19, 0.27, 4.16, 0.65);
    k.wardrobe(4.3, 0.27, 4.7, 1.85); desk(k, 5.21, 0.29, 6.42, 0.78, 0.96); k.bed(4.33, 2.94, 5.21, 4.92, 'S', m.sage); k.box(5.25, 4.63, 5.55, 4.92, 0.45, m.oak);
    k.stairs(2.755, 3.265, 4.185, 4.955, false); glass(k, 3.475, 3.225, 4.185, 3.245);
  },
};

const V3UP: Floor = {
  rooms: [
    { n: 'Sypialnia', a: '7,62 m²', r: [0.225, 0.225, 2.325, 4.955], f: 'wood' }, { n: 'Pokój', a: '12,34 m²', r: [2.405, 0.225, 6.495, 3.455], f: 'wood' },
    { n: 'WC', a: '0,95 m²', r: [2.405, 3.535, 3.405, 4.955], f: 'tile' }, { n: '', r: [5.035, 3.455, 6.495, 4.955], f: 'wood' },
  ],
  walls: [[2.365, 0.225, 2.365, 2.55], [2.365, 3.29, 2.365, 4.955], [2.365, 3.495, 2.65, 3.495], [3.38, 3.495, 3.445, 3.495], [3.445, 3.495, 3.445, 4.955]],
  openings: { W: [WIN_W], E: [GLZ_E] },
  furnish(k) {
    const m = k.mat;
    k.bed(0.91, 0.27, 2.3, 2.25, 'N', m.blue); k.box(0.5, 0.27, 0.89, 0.66, 0.45, m.oak); desk(k, 0.5, 4.36, 1.7, 4.85, 4.2); k.wardrobe(2.0, 3.66, 2.3, 4.85);
    k.bed(2.44, 0.27, 3.31, 2.25, 'N', m.sage); k.box(3.33, 0.27, 3.72, 0.66, 0.45, m.oak); k.wardrobe(4.83, 0.27, 6.43, 0.66); k.table(5.1, 1.88, 0.4); desk(k, 5.14, 4.43, 6.34, 4.92, 4.27);
    k.sink(2.43, 3.66, 2.7, 4.05); k.toilet(2.98, 4.85, 'N');
    k.stairs(3.485, 3.46, 5.035, 4.955, false); glass(k, 3.485, 3.4, 4.265, 3.42); glass(k, 5.035, 3.4, 5.055, 4.955);
  },
};

// ---------- wersja 4: antresola, ściany zewnętrzne 27,5 cm ----------
const V4: Pick<Layout, 't' | 'parter' | 'poddasze'> = {
  t: 0.275,
  parter: {
    rooms: [
      { n: 'Kuchnia', a: '3,32 m²', r: [0.275, 0.275, 1.665, 2.595], f: 'wood' }, { n: 'Salon', a: '21,81 m²', r: [1.665, 0.275, 6.445, 3.21], f: 'wood' },
      { n: 'Łazienka', a: '3,15 m²', r: [0.275, 2.675, 1.585, 4.905], f: 'tile' }, { n: '', r: [1.665, 3.21, 4.265, 4.905], f: 'wood' }, { n: '', r: [4.265, 3.21, 6.445, 4.905], f: 'wood' },
    ] as Room[],
    walls: [[0.275, 2.635, 1.625, 2.635], [1.625, 2.635, 1.625, 3.66], [1.625, 4.37, 1.625, 4.905], [4.225, 3.21, 4.225, 4.905]],
    openings: { N: [WIN_N], E: [GLZ_E], S: [WIN_S, door(2.54)] },
    furnish(k) {
      const m = k.mat;
      kitchen(k, 0.29, 0.29, 2.58, 0.7, 1.37);
      tbl(k, 2.67, 0.33, 4.07, 1.13, [[2.47, 0.73], [4.27, 0.73], [3.01, 1.3], [3.71, 1.3]]);
      k.sofa(4.5, 1.9, 5.25, 2.65, 'N'); k.box(4.81, 3.0, 5.81, 3.59, 0.32, m.oak); k.sofa(4.41, 4.02, 6.2, 4.83, 'S');
      k.shower(0.29, 2.69, 1.13, 3.54); k.sink(0.29, 3.72, 0.6, 4.17); k.toilet(1.02, 4.8, 'N');
      ust(k, 2.755, 3.475, 4.185, 3.44, 4.25, 4.905, 3.23, 4, 'E');
    },
  },
  poddasze: {
    slab: [[0.275, 0.275, 4.195, 3.215], [0.275, 3.215, 2.755, 4.905]],
    rooms: [{ n: 'Antresola', a: '13,08 m²', r: [0.275, 0.275, 4.195, 3.215], f: 'wood' }, { n: '', r: [0.275, 3.215, 2.755, 4.905], f: 'wood' }],
    walls: [],
    openings: { W: [WIN_W], E: [GLZ_E] },
    furnish(k) {
      const m = k.mat;
      k.bed(1.41, 0.34, 3.01, 2.34, 'N', m.blanket); k.box(1.02, 0.34, 1.39, 0.74, 0.45, m.oak); k.box(3.03, 0.34, 3.41, 0.74, 0.45, m.oak); k.wardrobe(0.55, 4.49, 2.55, 4.88, 0.8);
      k.stairs(2.755, 3.215, 4.185, 4.905, false); glass(k, 4.175, 0.275, 4.195, 3.215); glass(k, 3.475, 3.195, 4.195, 3.215);
    },
  },
};

const S = { w: W, d: D, t: 0.225, pt: 0.08, sign: { side: 'S' as const, at: 4.2 } };
export default [
  { parter: parter(P1), poddasze: upper15(false) }, { parter: parter(P2), poddasze: V2UP }, { parter: parter(P3), poddasze: V3UP }, V4, { parter: parter(P1), poddasze: upper15(true) },
].map((l) => ({ ...S, ...l })) as Layout[];
