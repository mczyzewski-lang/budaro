// Modern Family 53: obrys 7,38 × 4,59 m, ściany zewnętrzne 25 cm (w świetle 6,88 × 4,09). Meble są poglądowe.
import type { Floor, Kit, Layout, Opening, Room } from './types';

// okna i drzwi wspólne dla wszystkich wersji
const WIN_W: Opening = { a: 0.81, b: 2.01, sill: 1.0 }, BATH_S: Opening = { a: 1.27, b: 1.81, sill: 1.0 }, DOOR_S: Opening = { a: 2.22, b: 3.24, sill: 0, door: true };
const WIN_E: Opening[] = [{ a: 0.4, b: 2.2, sill: 0 }, { a: 2.43, b: 4.23, sill: 0 }];
const UP_OPEN: Floor['openings'] = { W: [{ a: 0.81, b: 2.01, sill: 0.9 }], E: [{ a: 0.4, b: 2.2, sill: 0.9 }, { a: 2.43, b: 4.23, sill: 0.9 }] };

// schody zabiegowe w kształcie U: start od południa prawym biegiem, zabieg przy ścianie N, wyjście lewym biegiem na południe
const stairsUp = (k: Kit) => {
  k.stairs(3.96, 1.1, 4.775, 2.065, true, 'y', { n: 4 }); k.stairs(3.96, 0.25, 4.775, 1.1, true, 'y', { n: 4, from: 4 });
  k.stairs(3.155, 0.25, 3.96, 1.1, true, 'y', { n: 3, from: 8, rev: true }); k.stairs(3.155, 1.1, 3.96, 2.065, true, 'y', { n: 4, from: 11, rev: true });
};
// słupek 17 × 17 przy schodach (krótki odcinek ściany)
const POST_L: [number, number, number, number] = [3.07, 2.12, 3.07, 2.18], POST_R: [number, number, number, number] = [4.86, 2.12, 4.86, 2.18];

// łazienka na parterze: umywalka, prysznic narożny, WC przy zabudowie pod oknem; xe = wschodnia krawędź pomieszczenia
const bath = (k: Kit, xe: number) => {
  k.sink(0.27, 2.86, 0.7, 3.42); k.shower(0.27, 3.56, 1.03, 4.32); k.box(1.03, 4.15, xe - 0.02, 4.33, 1.1, k.mat.white); k.toilet(1.53, 4.06, 'N');
};
// kuchnia w literę L przy ścianie N i W (wersje 1 i 2): płyta, lodówka, zmywarka, zlew
const kitchenNW = (k: Kit) => {
  const m = k.mat;
  k.box(0.26, 0.26, 2.42, 0.85, 0.86, m.white); k.box(0.26, 0.26, 2.44, 0.87, 0.04, m.top, 0.86); k.box(0.26, 0.87, 0.84, 2.7, 0.86, m.white); k.box(0.26, 0.87, 0.86, 2.7, 0.04, m.top, 0.86);
  k.box(1.35, 0.32, 1.93, 0.82, 0.012, m.cap, 0.9, false); for (const [cx, cy] of [[1.49, 0.42], [1.79, 0.42], [1.51, 0.68], [1.81, 0.66]]) k.cyl(cx, cy, 0.08, 0.006, m.frame, 0.912);
  k.box(0.3, 1.57, 0.78, 2.1, 0.02, m.chrome, 0.9, false); k.cyl(0.34, 1.83, 0.015, 0.25, m.chrome, 0.9); k.box(2.44, 0.26, 3.02, 0.85, 1.9, m.chrome);
};

const V1_PARTER: Floor = {
  rooms: [
    { n: 'Kuchnia', a: '6,81 m²', r: [0.25, 0.25, 3.035, 2.71], f: 'wood' }, { n: 'Łazienka', a: '2,69 m²', r: [0.25, 2.83, 2.03, 4.34], f: 'tile' },
    { n: 'Hol', a: '2,28 m²', r: [2.2, 2.71, 3.22, 4.34], f: 'stone' }, { n: '', r: [3.22, 3.24, 3.87, 4.34], f: 'stone' },
    { n: 'Salon', a: '13,30 m²', r: [4.945, 0.25, 7.13, 4.34], f: 'wood' }, { n: '', r: [3.155, 0.25, 4.945, 2.235], f: 'wood' }, { n: '', r: [3.035, 2.235, 4.945, 2.71], f: 'wood' },
    { n: '', r: [3.22, 2.71, 3.99, 3.12], f: 'wood' }, { n: '', r: [3.99, 2.71, 4.945, 4.34], f: 'wood' },
  ],
  walls: [[3.095, 0.25, 3.095, 2.175], POST_R, [0.25, 2.77, 2.14, 2.77], [2.115, 2.77, 2.115, 2.84], [2.115, 3.8, 2.115, 4.34], [3.27, 3.18, 3.93, 3.18], [3.93, 3.18, 3.93, 4.34]],
  openings: { W: [WIN_W], S: [BATH_S, DOOR_S], E: WIN_E },
  furnish(k) {
    const m = k.mat;
    kitchenNW(k); bath(k, 2.03); stairsUp(k);
    k.wardrobe(3.23, 3.25, 3.86, 4.33, 2.0); // szafa wnękowa w holu
    k.box(5.62, 0.26, 6.62, 0.32, 0.6, m.frame, 0.9); // telewizor na ścianie N
    k.table(6.2, 2.06, 0.35); k.sofa(4.3, 3.35, 6.8, 4.32, 'S');
  },
};
const UP_12: Floor = { // piętro wersji 1 i 3: dwa pokoje i korytarz
  rooms: [
    { n: 'Pokój', a: '9,34 m²', r: [0.25, 0.25, 3.035, 4.34], f: 'wood' }, { n: 'Korytarz', a: '1,72 m²', r: [3.155, 2.065, 4.055, 4.34], f: 'wood' },
    { n: 'Pokój', a: '8,80 m²', r: [4.175, 2.185, 7.13, 4.34], f: 'wood' }, { n: '', r: [4.895, 0.25, 7.13, 2.185], f: 'wood' },
  ],
  walls: [[3.095, 0.25, 3.095, 2.08], [3.095, 3.06, 3.095, 4.34], [4.835, 0.25, 4.835, 2.125], [4.115, 2.125, 4.835, 2.125], [4.115, 2.125, 4.115, 2.31], [4.115, 3.3, 4.115, 4.34]],
  openings: UP_OPEN,
  furnish(k) {
    const m = k.mat;
    k.bed(1.02, 0.3, 2.6, 2.27, 'N', m.blue); k.box(0.62, 0.27, 1.0, 0.66, 0.45, m.oak); k.box(2.62, 0.27, 3.02, 0.66, 0.45, m.oak);
    k.bed(5.32, 0.28, 6.88, 1.14, 'W', m.sage); k.box(4.93, 0.3, 5.3, 1.1, 0.45, m.oak);
    k.wardrobe(4.19, 3.75, 5.62, 4.33); k.box(5.64, 3.75, 7.12, 4.33, 0.04, m.oak, 0.72); k.box(6.15, 4.18, 6.55, 4.22, 0.3, m.frame, 0.8); k.box(6.13, 3.0, 6.6, 3.5, 0.45, m.fabric2);
    k.stairs(3.155, 0.25, 4.775, 2.065, false);
  },
};

const V2: Omit<Layout, 'w' | 'd'> = {
  parter: {
    rooms: [
      { n: 'Salon z kuchnią', a: '22,83 m²', r: [4.945, 0.25, 7.13, 4.34], f: 'wood' }, { n: '', r: [0.25, 0.25, 3.155, 2.71], f: 'wood' }, { n: '', r: [2.2, 2.71, 4.945, 4.34], f: 'wood' },
      { n: '', r: [3.155, 0.25, 4.945, 2.71], f: 'wood' }, { n: 'Łazienka', a: '2,69 m²', r: [0.25, 2.83, 2.03, 4.34], f: 'tile' },
    ],
    walls: [POST_L, POST_R, [0.25, 2.77, 2.14, 2.77], [2.115, 2.77, 2.115, 2.84], [2.115, 3.8, 2.115, 4.34]],
    openings: { W: [WIN_W], S: [BATH_S, DOOR_S], E: WIN_E },
    furnish(k) {
      const m = k.mat;
      kitchenNW(k); bath(k, 2.03); stairsUp(k);
      k.sofa(4.82, 0.27, 6.98, 1.25, 'N'); k.table(4.14, 3.55, 0.35); k.box(5.92, 4.27, 6.92, 4.33, 0.6, m.frame, 0.9); // telewizor na ścianie S
    },
  },
  poddasze: {
    rooms: [{ n: 'Pokój', a: '20,75 m²', r: [3.155, 2.065, 4.775, 4.34], f: 'wood' }, { n: '', r: [0.25, 0.25, 3.155, 4.34], f: 'wood' }, { n: '', r: [4.775, 0.25, 7.13, 4.34], f: 'wood' }],
    walls: [],
    openings: UP_OPEN,
    furnish(k) {
      const m = k.mat;
      k.bed(0.97, 0.3, 2.55, 2.27, 'N', m.blue); k.box(0.56, 0.27, 0.95, 0.66, 0.45, m.oak); k.box(2.57, 0.27, 2.96, 0.66, 0.45, m.oak); k.wardrobe(0.27, 3.75, 3.15, 4.33);
      k.sofa(4.85, 0.27, 6.98, 1.25, 'N'); k.box(5.44, 1.92, 6.3, 2.78, 0.35, m.oak); k.sofa(4.52, 3.46, 5.57, 4.31, 'S'); k.sofa(5.88, 3.46, 6.93, 4.31, 'S');
      // otwór schodów z balustradą
      k.stairs(3.155, 0.25, 4.775, 2.065, false); k.box(3.13, 0.25, 3.155, 2.065, 0.9, m.glass, 0.02, false); k.box(4.775, 0.25, 4.8, 2.09, 0.9, m.glass, 0.02, false); k.box(3.96, 2.065, 4.8, 2.09, 0.9, m.glass, 0.02, false);
    },
  },
};

const V3_PARTER: Floor = {
  rooms: [
    { n: 'Pokój', a: '6,35 m²', r: [0.25, 0.25, 3.035, 2.265], f: 'wood' }, { n: '', r: [0.25, 2.265, 1.93, 2.71], f: 'wood' }, { n: 'Łazienka', a: '2,54 m²', r: [0.25, 2.83, 1.93, 4.34], f: 'tile' },
    { n: 'Hol', a: '2,17 m²', r: [2.1, 2.6, 3.35, 4.34], f: 'stone' }, { n: 'Salon z kuchnią', a: '13,98 m²', r: [4.945, 0.25, 7.13, 4.34], f: 'wood' },
    { n: '', r: [3.155, 0.25, 4.945, 2.6], f: 'wood' }, { n: '', r: [2.1, 2.385, 3.155, 2.6], f: 'wood' }, { n: '', r: [3.35, 2.6, 4.945, 3.74], f: 'wood' }, { n: '', r: [3.47, 3.74, 4.945, 4.34], f: 'wood' },
  ] as Room[],
  walls: [[3.095, 0.25, 3.095, 2.325], [2.96, 2.325, 3.095, 2.325], POST_R, [2.015, 2.325, 2.015, 2.86], [0.25, 2.77, 2.015, 2.77], [2.015, 3.8, 2.015, 4.34], [3.41, 3.8, 3.41, 4.34]],
  openings: { W: [WIN_W], S: [BATH_S, DOOR_S], E: WIN_E },
  furnish(k) {
    const m = k.mat;
    bath(k, 1.93); stairsUp(k);
    // pokój: łóżko przy ścianie N, biurko przy ścianie W
    k.bed(1.03, 0.28, 3.02, 1.16, 'E', m.sage); k.box(0.26, 2.1, 1.74, 2.7, 0.04, m.oak, 0.72); k.box(0.8, 2.36, 1.2, 2.4, 0.3, m.frame, 0.8); k.box(0.75, 1.4, 1.22, 1.88, 0.45, m.fabric2);
    // kuchnia w jednej linii przy ścianie S: zmywarka, zlew, płyta, lodówka
    k.box(3.48, 3.75, 5.73, 4.33, 0.86, m.white); k.box(3.48, 3.73, 5.73, 4.33, 0.04, m.top, 0.86); k.box(3.98, 3.82, 4.5, 4.26, 0.02, m.chrome, 0.9, false); k.cyl(4.24, 4.28, 0.015, 0.25, m.chrome, 0.9);
    k.box(5.15, 3.78, 5.71, 4.3, 0.012, m.cap, 0.9, false); for (const [cx, cy] of [[5.29, 3.9], [5.6, 3.89], [5.27, 4.17], [5.58, 4.14]]) k.cyl(cx, cy, 0.08, 0.006, m.frame, 0.912);
    k.box(5.75, 3.75, 6.33, 4.33, 1.9, m.chrome);
    k.sofa(4.82, 0.27, 6.98, 1.25, 'N'); k.table(6.1, 2.41, 0.35); k.box(6.4, 4.27, 7.08, 4.33, 0.6, m.frame, 0.9); // telewizor na ścianie S
  },
};

const S = { w: 7.38, d: 4.59, t: 0.25, sign: { side: 'S' as const, at: 5.4 } };
export default [{ parter: V1_PARTER, poddasze: UP_12 }, V2, { parter: V3_PARTER, poddasze: UP_12 }].map((l) => ({ ...S, ...l })) as Layout[];
