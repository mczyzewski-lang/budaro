// Modern Oasis 40: obrys 7,38 × 4,59 m, ściany zewnętrzne 29 cm, dom z antresolą (strop do x = 4,07, dalej pustka nad salonem). Meble są poglądowe.
import type { Floor, Kit, Layout, Opening, R4 } from './types';

// otwory zewnętrzne są takie same we wszystkich wersjach
const N: Opening[] = [{ a: 1.87, b: 2.43, sill: 1.0 }], E: Opening[] = [{ a: 0.8, b: 3.78, sill: 0 }];
const S_: Opening[] = [{ a: 1.19, b: 1.76, sill: 1.0 }, { a: 2.26, b: 3.25, sill: 0, door: true }, { a: 4.71, b: 5.8, sill: 1.0 }];
const OPEN = { N, S: S_, E };
// ściana pozioma nad łazienką ma 17 cm (y 2,42–2,59): dwa odcinki osi obok siebie
const thick = (x1: number, x2: number): R4[] => [[x1, 2.48, x2, 2.48], [x1, 2.53, x2, 2.53]];
const BATH = { n: 'Łazienka', a: '2,91 m²', r: [0.29, 2.59, 1.99, 4.3] as R4, f: 'tile' as const };
const post = (k: Kit) => { k.box(3.94, 2.43, 4.08, 2.57, 1.3, k.mat.wall); k.box(3.94, 2.43, 4.08, 2.57, 0.025, k.mat.cap, 1.3, false); }; // słupek pod antresolą
const chair = (k: Kit, x: number, y: number) => { k.cyl(x, y, 0.19, 0.06, k.mat.fabric2, 0.42); k.cyl(x, y, 0.03, 0.42, k.mat.oak); };
const counter = (k: Kit, x1: number, y1: number, x2: number, y2: number) => { k.box(x1, y1, x2, y2, 0.86, k.mat.white); k.box(x1, y1, x2, y2, 0.04, k.mat.top, 0.86); };
const hob = (k: Kit, x1: number, y1: number, x2: number, y2: number) => { k.box(x1, y1, x2, y2, 0.012, k.mat.cap, 0.9, false); for (const cx of [0.28, 0.72]) for (const cy of [0.28, 0.72]) k.cyl(x1 + (x2 - x1) * cx, y1 + (y2 - y1) * cy, 0.07, 0.006, k.mat.frame, 0.912); };
const basin = (k: Kit, x1: number, y1: number, x2: number, y2: number) => { k.box(x1, y1, x2, y2, 0.02, k.mat.chrome, 0.9, false); };
// łazienka w wersjach 1 i 2: prysznic w narożniku NW, umywalka przy ścianie N, WC przy ścianie W
const bathA = (k: Kit) => { k.shower(0.29, 2.59, 1.08, 3.38); k.sink(1.29, 2.6, 1.89, 3.03); k.box(0.29, 3.4, 0.47, 4.3, 1.0, k.mat.white); k.toilet(0.56, 3.91, 'E'); };
// schody: wersja 1 w literę L (bieg wzdłuż ściany N, zabieg w narożniku, bieg na południe), wersje 2 i 3 zabiegowe w literę U
const stairsL = (k: Kit) => { k.stairs(4.07, 0.29, 5.12, 0.99, true, 'x', { n: 5, from: 0 }); k.stairs(3.35, 0.29, 4.07, 0.99, true, 'x', { n: 3, from: 5 }); k.stairs(3.35, 0.99, 4.07, 2.43, true, 'y', { n: 7, from: 8, rev: true }); };
const stairsU = (k: Kit) => { k.stairs(4.07, 0.99, 4.8, 1.41, true, 'y', { n: 2, from: 0 }); k.stairs(4.07, 0.29, 4.8, 0.99, true, 'y', { n: 3, from: 2 }); k.stairs(3.35, 0.29, 4.07, 0.99, true, 'y', { n: 3, from: 5, rev: true }); k.stairs(3.35, 0.99, 4.07, 2.43, true, 'y', { n: 7, from: 8, rev: true }); };

// antresola: strop x 0,29–4,07 bez otworu schodów; dolny odcinek schodów widać w pustce
const loft = (v: 1 | 2 | 3): Floor => ({
  slab: [[0.29, 0.29, 3.35, 4.3], [3.35, 2.43, 4.07, 4.3]],
  rooms: [{ n: 'Antresola', a: '13,62 m²', r: [0.29, 0.29, 3.35, 4.3], f: 'wood' }, { n: '', r: [3.35, 2.43, 4.07, 4.3], f: 'wood' }],
  walls: [],
  openings: { W: [{ a: 1.87, b: 2.71, sill: 1.0 }], E },
  furnish(k) {
    const m = k.mat;
    k.bed(0.29, 1.49, 2.29, 3.08, 'W', m.sage); k.box(0.29, 1.09, 0.69, 1.49, 0.45, m.oak); k.box(0.29, 3.08, 0.69, 3.49, 0.45, m.oak);
    k.stairs(3.35, 0.99, 4.07, 2.43, false, 'y', { n: 7 });
    if (v === 1) { k.stairs(3.35, 0.29, 4.07, 0.99, false, 'x', { n: 3 }); k.stairs(4.07, 0.29, 5.12, 0.99, false, 'x', { n: 5 }); }
    else { k.stairs(3.35, 0.29, 4.07, 0.99, false, 'y', { n: 3 }); k.stairs(4.07, 0.29, 4.8, 0.99, false, 'y', { n: 3 }); k.stairs(4.07, 0.99, 4.8, 1.41, false, 'y', { n: 2 }); }
    k.box(4.06, 2.43, 4.08, 4.3, 0.9, m.glass, 0.02, false); // balustrada na krawędzi stropu
  },
});

// ---------- wersja 1: otwarty salon z kuchnią ----------
const V1: Floor = {
  rooms: [
    { n: 'Salon z kuchnią', a: '20,16 m²', r: [3.94, 0.29, 7.09, 4.3], f: 'wood' }, { n: '', r: [0.29, 0.29, 3.94, 2.42], f: 'wood' },
    { n: 'Hol', a: '3,67 m²', r: [2.11, 2.42, 3.94, 4.3], f: 'stone' }, BATH,
  ],
  walls: [...thick(0.29, 2.05), [2.05, 2.54, 2.05, 2.98], [2.05, 4.02, 2.05, 4.3]],
  openings: OPEN,
  furnish(k) {
    const m = k.mat;
    // kuchnia w literę U: ściana N, W i ścianka łazienki; lodówka na końcu ciągu N
    counter(k, 0.29, 0.29, 2.46, 0.89); counter(k, 0.29, 0.89, 0.9, 1.82); counter(k, 0.29, 1.82, 2.11, 2.42);
    hob(k, 1.12, 0.33, 1.71, 0.84); basin(k, 0.32, 1.06, 0.82, 1.6); k.box(2.46, 0.29, 3.05, 0.89, 1.25, m.chrome);
    bathA(k); k.wardrobe(3.39, 3.69, 4.59, 4.28); post(k);
    // salon
    k.table(5.08, 2.2, 0.34); k.sofa(4.79, 3.29, 7.07, 4.28, 'S'); k.box(5.86, 0.3, 6.85, 0.36, 0.6, m.frame, 0.6);
    stairsL(k);
  },
};

// ---------- wersja 2: wydzielona kuchnia, salon po prawej ----------
const V2: Floor = {
  rooms: [
    { n: 'Kuchnia', a: '8,02 m²', r: [0.29, 0.29, 4.07, 2.42], f: 'wood' }, { n: 'Salon', a: '12,11 m²', r: [4.07, 0.29, 7.09, 4.3], f: 'wood' },
    { n: 'Hol', a: '3,35 m²', r: [2.11, 2.59, 4.07, 4.3], f: 'stone' }, BATH,
  ],
  walls: [...thick(0.29, 4.01), [2.05, 2.54, 2.05, 3.22], [2.05, 4.24, 2.05, 4.3]],
  openings: OPEN,
  furnish(k) {
    const m = k.mat;
    // kuchnia w literę U, lodówka przy schodach
    counter(k, 0.29, 0.29, 2.75, 0.89); counter(k, 0.29, 0.89, 0.9, 1.82); counter(k, 0.29, 1.82, 1.93, 2.42);
    hob(k, 0.34, 1.13, 0.85, 1.71); basin(k, 0.92, 1.9, 1.43, 2.36); k.box(2.75, 0.29, 3.34, 0.89, 1.25, m.chrome);
    bathA(k); k.box(2.11, 2.59, 2.7, 3.14, 0.85, m.white); k.wardrobe(2.7, 2.59, 3.96, 3.28); // pralka i szafa w holu
    // salon: sofa przy ścianie N, stół przy ścianie S
    k.sofa(4.94, 0.3, 7.07, 1.27, 'N');
    k.box(4.91, 3.65, 6.2, 4.28, 0.04, m.oak, 0.72); for (const [lx, ly] of [[4.99, 3.73], [6.12, 3.73], [4.99, 4.2], [6.12, 4.2]]) k.cyl(lx, ly, 0.03, 0.72, m.oak);
    chair(k, 5.23, 3.42); chair(k, 5.89, 3.42); chair(k, 4.66, 3.98); chair(k, 6.45, 3.98);
    k.box(6.3, 4.22, 7.0, 4.28, 0.5, m.frame, 0.9);
    stairsU(k);
  },
};

// ---------- wersja 3: osobny pokój, kuchnia przy ścianie S ----------
const V3: Floor = {
  rooms: [
    { n: 'Pokój', a: '6,26 m²', r: [0.29, 0.29, 3.23, 2.42], f: 'wood' }, { n: 'Salon z kuchnią', a: '14,98 m²', r: [3.35, 0.29, 7.09, 4.3], f: 'wood' },
    { n: 'Hol', a: '2,12 m²', r: [2.11, 2.59, 3.35, 4.3], f: 'stone' }, { n: '', r: [2.22, 2.42, 3.14, 2.59], f: 'stone' }, BATH,
  ],
  walls: [...thick(0.29, 2.16), ...thick(3.2, 3.29), [3.29, 0.29, 3.29, 2.53], [2.05, 2.54, 2.05, 2.61], [2.05, 3.57, 2.05, 4.3]],
  openings: OPEN,
  furnish(k) {
    const m = k.mat;
    // pokój: łóżko przy ścianie W, biurko pod ścianą N
    k.bed(0.32, 0.43, 1.18, 2.4, 'S', m.blue); k.box(1.98, 0.3, 3.19, 0.89, 0.74, m.oak); k.box(2.38, 0.42, 2.8, 0.46, 0.3, m.frame, 0.78); chair(k, 2.58, 1.38);
    // łazienka: umywalka przy ścianie W, prysznic w narożniku SW, WC przy ścianie S
    k.sink(0.29, 2.77, 0.74, 3.36); k.shower(0.29, 3.51, 1.08, 4.3); k.box(1.09, 4.14, 1.99, 4.3, 1.0, m.white); k.toilet(1.5, 4.04, 'N');
    // kuchnia w jednym ciągu przy ścianie S: płyta, zlew, zabudowa, lodówka przy ścianie E
    counter(k, 3.35, 3.69, 6.48, 4.28); hob(k, 3.78, 3.74, 4.36, 4.24); basin(k, 4.9, 3.76, 5.4, 4.22); k.box(6.48, 3.69, 7.07, 4.28, 1.25, m.chrome);
    k.table(5.28, 2.62, 0.34); k.sofa(4.94, 0.3, 7.07, 1.27, 'N'); post(k);
    stairsU(k);
  },
};

const S = { w: 7.38, d: 4.59, t: 0.29, sign: { side: 'W' as const, at: 2.3 } };
export default [V1, V2, V3].map((parter, i) => ({ ...S, parter, poddasze: loft((i + 1) as 1 | 2 | 3) })) as Layout[];
