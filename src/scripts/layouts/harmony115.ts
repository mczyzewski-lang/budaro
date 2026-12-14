// Modern Harmony 115 (Harmony XL): dom piętrowy, wnętrze 6,515 × 9,505 m w świetle ścian zewnętrznych.
// Wersja 1 narysowana ze ścianami 24 cm (obrys 6,995 × 9,985), wersja 2 ze ścianami 31,5 cm (obrys 7,145 × 10,135). Meble są poglądowe.
import type { Kit, Layout } from './types';

/** blat kuchenny z ciemnym wierzchem */
const counter = (k: Kit, x1: number, y1: number, x2: number, y2: number) => { k.box(x1, y1, x2, y2, 0.86, k.mat.white); k.box(x1, y1, x2, y2, 0.04, k.mat.top, 0.86); };
/** płyta grzewcza (4 pola) i zlew na blacie */
const hob = (k: Kit, x1: number, y1: number, x2: number, y2: number) => { k.box(x1, y1, x2, y2, 0.012, k.mat.cap, 0.9, false); for (const cx of [x1 + 0.13, x2 - 0.13]) for (const cy of [y1 + 0.14, y2 - 0.14]) k.cyl(cx, cy, 0.07, 0.006, k.mat.frame, 0.912); };
const basin = (k: Kit, x1: number, y1: number, x2: number, y2: number) => { k.box(x1, y1, x2, y2, 0.02, k.mat.chrome, 0.9, false); k.cyl(x2, (y1 + y2) / 2, 0.015, 0.25, k.mat.chrome, 0.9); };
/** krzesło przy dłuższym boku stołu ustawionego pionowo */
const chair = (k: Kit, x: number, y: number) => { k.cyl(x, y, 0.19, 0.06, k.mat.fabric2, 0.42); k.cyl(x, y, 0.03, 0.42, k.mat.oak); };

// ---------- wersja 1: obrys 6,995 × 9,985, ściany 24 cm ----------
const V1: Layout = {
  w: 6.995, d: 9.985, t: 0.24, sign: { side: 'W', at: 4.9 },
  parter: {
    rooms: [
      { n: 'Łazienka', a: '4,94 m²', r: [0.24, 0.24, 2.84, 2.14], f: 'tile' }, { n: 'Pokój', a: '10,63 m²', r: [2.96, 0.24, 6.755, 3.04], f: 'wood' },
      { n: 'Przedpokój', r: [0.24, 2.26, 2.84, 4.405], f: 'stone' }, { n: '', r: [2.84, 3.16, 2.96, 4.405], f: 'stone' }, { n: 'Hol', r: [2.96, 3.16, 4.495, 5.48], f: 'stone' },
      { n: 'Pom. gospodarcze', r: [4.615, 3.16, 6.755, 5.36], f: 'stone' },
      { n: 'Salon z aneksem', a: '30,30 m²', r: [0.24, 5.48, 6.755, 9.745], f: 'wood' }, { n: '', r: [0.24, 4.525, 2.96, 5.48], f: 'wood' },
    ],
    walls: [
      [0.24, 2.2, 1.01, 2.2], [2.03, 2.2, 2.9, 2.2], [2.9, 0.24, 2.9, 3.1], // łazienka
      [2.9, 3.1, 3.32, 3.1], [4.32, 3.1, 6.755, 3.1], // pokój
      [4.555, 3.1, 4.555, 3.45], [4.555, 4.46, 4.555, 6.12], [4.555, 5.42, 6.755, 5.42], // pom. gospodarcze
      [0.24, 4.465, 2.9, 4.465], [2.9, 4.465, 2.9, 5.36], // obudowa schodów
    ],
    openings: {
      N: [{ a: 3.615, b: 5.99, sill: 0 }], S: [{ a: 1.01, b: 3.385, sill: 0 }, { a: 3.61, b: 5.985, sill: 0 }],
      W: [{ a: 0.73, b: 1.57, sill: 1.0 }, { a: 2.67, b: 3.695, sill: 0, door: true }], E: [{ a: 5.98, b: 7.78, sill: 1.0 }],
    },
    furnish(k) {
      const m = k.mat;
      // łazienka: umywalka, prysznic, WC na stelażu, pralka
      k.sink(0.47, 0.26, 1.07, 0.69); k.shower(2.02, 0.26, 2.82, 1.06); k.box(2.69, 1.28, 2.83, 2.12, 1.1, m.white); k.toilet(2.6, 1.65, 'W'); k.box(0.26, 1.63, 0.86, 2.12, 0.85, m.white);
      // pokój
      k.wardrobe(2.98, 0.26, 3.41, 1.85); k.bed(4.76, 0.83, 6.69, 2.41, 'E', m.sage); k.box(6.31, 0.38, 6.74, 0.81, 0.45, m.oak); k.box(6.31, 2.43, 6.74, 2.88, 0.45, m.oak);
      // kuchnia: blat przy ścianie pom. gospodarczego i wzdłuż ściany wschodniej
      counter(k, 5.21, 5.5, 6.755, 5.97); k.box(4.63, 5.5, 5.21, 5.96, 1.25, m.chrome); counter(k, 6.16, 5.97, 6.755, 9.745); basin(k, 6.28, 6.02, 6.68, 6.56); hob(k, 6.23, 6.9, 6.7, 7.46);
      // salon i jadalnia
      k.sofa(2.32, 6.8, 3.28, 9.1, 'E'); k.box(1.47, 7.44, 2.17, 8.1, 0.32, m.oak); k.tableRect(4.43, 7.4, 5.24, 9.0); for (const cx of [4.2, 5.47]) for (const cy of [7.84, 8.55]) chair(k, cx, cy); k.plant(0.53, 9.44, 0.9);
      // schody zabiegowe: start od salonu na północ, zabieg w narożniku, bieg na wschód
      k.stairs(0.26, 5.42, 1.14, 6.19, true, 'y', { n: 5, from: 0 }); k.stairs(0.26, 4.54, 1.14, 5.42, true, 'y', { n: 3, from: 5 }); k.stairs(1.14, 4.54, 2.84, 5.42, true, 'x', { n: 7, from: 8, rev: true });
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.24, 0.24, 2.84, 4.41], f: 'wood' }, { n: 'Pokój', r: [2.96, 0.24, 6.755, 3.29], f: 'wood' }, { n: 'Hol', r: [2.96, 3.41, 4.5, 6.44], f: 'wood' }, { n: '', r: [2.84, 4.53, 2.96, 5.45], f: 'wood' },
      { n: 'Łazienka', r: [4.62, 3.41, 6.755, 6.44], f: 'tile' },
      { n: 'Sypialnia', a: '17,72 m²', r: [0.24, 6.56, 6.755, 9.745], f: 'wood' }, { n: '', r: [0.24, 5.81, 2.84, 6.56], f: 'wood' }, { n: '', r: [1.25, 5.57, 2.84, 5.81], f: 'wood' },
    ],
    walls: [
      [2.9, 0.24, 2.9, 3.39], [2.9, 4.41, 2.9, 4.47], [0.24, 4.47, 2.9, 4.47], [2.9, 5.51, 2.9, 6.5], // pokój zachodni i hol
      [2.9, 3.35, 3.47, 3.35], [4.47, 3.35, 6.755, 3.35], // pokój wschodni
      [4.56, 3.35, 4.56, 4.13], [4.56, 5.15, 4.56, 6.5], [2.9, 6.5, 3.16, 6.5], [4.18, 6.5, 6.755, 6.5], // łazienka i sypialnia
      [1.19, 5.51, 2.9, 5.51], [1.19, 5.51, 1.19, 5.75], [0.24, 5.75, 1.19, 5.75], // obudowa schodów
    ],
    openings: { N: [{ a: 3.615, b: 5.99, sill: 0 }], S: [{ a: 1.01, b: 3.385, sill: 0 }, { a: 3.61, b: 5.985, sill: 0 }] },
    furnish(k) {
      const m = k.mat;
      k.wardrobe(2.98, 0.26, 3.54, 3.0); k.bed(4.69, 0.86, 6.69, 2.46, 'E', m.blue); k.box(6.27, 0.4, 6.73, 0.85, 0.45, m.oak); k.box(6.27, 2.47, 6.73, 2.91, 0.45, m.oak);
      k.tub(4.64, 3.43, 6.74, 4.19); k.sink(4.64, 5.3, 5.11, 5.91); k.toilet(6.05, 6.34, 'N');
      k.wardrobe(4.7, 6.58, 6.74, 7.12); k.bed(0.29, 7.29, 2.28, 8.9, 'W', m.blanket); k.box(0.29, 6.85, 0.73, 7.28, 0.45, m.oak); k.box(0.29, 8.91, 0.73, 9.36, 0.45, m.oak);
      k.stairs(1.14, 4.55, 2.84, 5.44, false, 'x', { n: 7 }); k.stairs(0.26, 4.55, 1.14, 5.68, false, 'y', { n: 4 });
    },
  },
};

// ---------- wersja 2: obrys 7,145 × 10,135, ściany 31,5 cm ----------
const V2: Layout = {
  w: 7.145, d: 10.135, t: 0.315, sign: { side: 'W', at: 4.9 },
  parter: {
    rooms: [
      { n: 'Pom. gospodarcze', a: '5,20 m²', r: [0.315, 0.315, 2.915, 2.315], f: 'stone' }, { n: 'Gabinet', a: '7,59 m²', r: [3.035, 0.315, 6.83, 2.315], f: 'wood' },
      { n: 'Wiatrołap', r: [0.315, 2.435, 4.575, 4.53], f: 'stone' }, { n: '', r: [3.035, 4.53, 4.575, 5.975], f: 'stone' },
      { n: 'Łazienka', r: [4.695, 2.435, 6.83, 4.335], f: 'tile' }, { n: 'Spiżarnia', r: [4.695, 4.455, 6.83, 5.855], f: 'stone' },
      { n: 'Salon z aneksem', r: [0.315, 5.975, 6.83, 9.82], f: 'wood' }, { n: '', r: [0.315, 4.65, 3.035, 5.975], f: 'wood' },
    ],
    walls: [
      [0.315, 2.375, 1.785, 2.375], [2.805, 2.375, 3.095, 2.375], [4.095, 2.375, 6.83, 2.375], [2.975, 0.315, 2.975, 2.375], // pom. gospodarcze i gabinet
      [4.635, 2.375, 4.635, 2.46], [4.635, 3.46, 4.635, 4.855], [4.635, 5.855, 4.635, 5.915], [4.635, 4.395, 6.83, 4.395], [4.635, 5.915, 6.83, 5.915], // łazienka i spiżarnia
      [0.315, 4.59, 2.975, 4.59], [2.975, 4.59, 2.975, 5.49], // obudowa schodów
    ],
    openings: { N: [{ a: 3.675, b: 6.075, sill: 0 }], S: [{ a: 1.075, b: 3.475, sill: 0 }, { a: 3.675, b: 6.075, sill: 0 }], W: [{ a: 2.745, b: 3.77, sill: 0, door: true }] },
    furnish(k) {
      const m = k.mat;
      k.sink(0.33, 1.01, 0.8, 1.6);
      // gabinet: regały, fotel, komoda pod oknem, biurko narożne
      k.wardrobe(3.05, 0.33, 3.42, 1.1); k.wardrobe(4.21, 1.51, 4.6, 2.3); k.box(3.62, 0.33, 4.24, 0.93, 0.45, m.fabric2); k.box(4.21, 0.41, 5.21, 0.81, 0.45, m.oak);
      k.box(6.24, 0.7, 6.82, 1.7, 0.74, m.oak); k.box(5.23, 1.7, 6.82, 2.3, 0.74, m.oak); k.box(5.74, 1.1, 6.14, 1.5, 0.45, m.fabric);
      // wiatrołap: szafa i szafka przy schodach, konsola
      k.wardrobe(0.33, 4.04, 1.6, 4.52); k.box(1.61, 4.04, 2.1, 4.52, 0.85, m.white); k.box(4.17, 3.76, 4.57, 4.46, 0.45, m.oak);
      // łazienka: umywalka, pralka, prysznic, WC
      k.sink(5.37, 2.45, 6.1, 2.97); k.box(6.23, 2.45, 6.82, 3.02, 0.85, m.white); k.shower(4.71, 3.43, 5.6, 4.32); k.toilet(6.4, 4.24, 'N');
      // spiżarnia: półki
      k.box(4.71, 4.47, 6.44, 4.85, 1.15, m.white); k.box(6.23, 5.25, 6.82, 5.84, 0.85, m.white);
      // kuchnia: blat pod spiżarnią i wzdłuż ściany wschodniej, lodówka w narożniku
      counter(k, 4.58, 5.98, 6.83, 6.57); counter(k, 6.24, 6.57, 6.83, 9.24); k.box(6.24, 9.24, 6.82, 9.81, 1.25, m.chrome); basin(k, 6.33, 6.86, 6.73, 7.45); hob(k, 6.29, 7.73, 6.79, 8.3);
      // salon i jadalnia
      k.box(0.33, 6.93, 0.71, 8.96, 0.42, m.oak); k.box(0.47, 7.13, 0.53, 8.75, 0.65, m.frame, 0.55); k.box(1.07, 7.52, 1.77, 8.17, 0.32, m.oak); k.sofa(1.9, 6.67, 2.87, 8.97, 'E');
      k.tableRect(3.8, 7.61, 4.59, 9.2); for (const cx of [3.57, 4.82]) for (const cy of [8.05, 8.76]) chair(k, cx, cy); k.plant(0.7, 9.38, 0.8); k.box(0.315, 9.57, 0.565, 9.82, 1.3, m.wall);
      k.stairs(0.33, 5.55, 1.215, 6.32, true, 'y', { n: 5, from: 0 }); k.stairs(0.33, 4.67, 1.215, 5.55, true, 'y', { n: 3, from: 5 }); k.stairs(1.215, 4.67, 2.915, 5.55, true, 'x', { n: 7, from: 8, rev: true });
    },
  },
  poddasze: {
    rooms: [
      { n: 'Garderoba', r: [0.315, 0.315, 2.915, 2.315], f: 'wood' }, { n: '', r: [0.315, 2.435, 2.915, 4.535], f: 'wood' }, { n: 'Sypialnia', r: [3.035, 0.315, 6.83, 2.915], f: 'wood' },
      { n: 'Hol', r: [3.035, 3.035, 4.455, 6.765], f: 'wood' }, { n: '', r: [2.915, 4.655, 3.035, 5.555], f: 'wood' }, { n: 'Łazienka', r: [4.575, 3.035, 6.83, 5.535], f: 'tile' },
      { n: 'Pokój', r: [0.315, 5.675, 2.915, 9.82], f: 'wood' }, { n: '', r: [2.915, 6.885, 3.515, 9.82], f: 'wood' }, { n: 'Pokój', r: [4.575, 5.655, 6.83, 9.82], f: 'wood' }, { n: '', r: [3.635, 6.885, 4.575, 9.82], f: 'wood' },
    ],
    walls: [
      [2.975, 0.315, 2.975, 0.955], [2.975, 1.875, 2.975, 4.595], [0.315, 2.375, 0.95, 2.375], [1.78, 2.375, 2.975, 2.375], // garderoba
      [0.315, 4.595, 2.975, 4.595], [0.315, 5.615, 2.975, 5.615], [2.975, 5.615, 2.975, 5.725], [2.975, 6.725, 2.975, 6.825], // schody i drzwi pokoju zachodniego
      [2.975, 2.975, 3.24, 2.975], [4.25, 2.975, 6.83, 2.975], // sypialnia
      [4.515, 2.975, 4.515, 3.735], [4.515, 4.735, 4.515, 5.725], [4.515, 6.725, 4.515, 6.825], [4.515, 5.595, 6.83, 5.595], // łazienka i drzwi pokoju wschodniego
      [2.975, 6.825, 4.515, 6.825], [3.575, 6.825, 3.575, 9.82], // hol i ściana między pokojami
    ],
    openings: { N: [{ a: 3.675, b: 6.075, sill: 0 }], S: [{ a: 1.075, b: 3.475, sill: 0 }, { a: 3.675, b: 6.075, sill: 0 }] },
    furnish(k) {
      const m = k.mat;
      k.wardrobe(2.3, 2.45, 2.9, 4.52);
      k.box(3.05, 0.33, 3.54, 0.7, 0.74, m.oak); k.bed(4.83, 0.72, 6.8, 2.4, 'E', m.sage); k.box(6.39, 0.34, 6.82, 0.7, 0.45, m.oak); k.box(6.39, 2.42, 6.82, 2.86, 0.45, m.oak);
      k.tub(5.23, 3.05, 6.81, 3.79); k.sink(4.59, 4.7, 5.1, 5.5); k.toilet(5.98, 5.44, 'N');
      // pokój zachodni: szafa, fotele ze stolikiem, szafka RTV, łóżko
      k.wardrobe(0.33, 5.69, 0.92, 7.67); k.box(1.85, 7.08, 2.3, 7.53, 0.45, m.fabric2); k.box(1.85, 7.86, 2.3, 8.31, 0.45, m.fabric2); k.box(2.41, 7.22, 2.82, 8.23, 0.4, m.oak);
      k.box(3.11, 6.9, 3.5, 9.4, 0.42, m.oak); k.box(3.3, 7.1, 3.36, 8.7, 0.65, m.frame, 0.55); k.bed(0.33, 8.6, 2.3, 9.48, 'W', m.blue); k.box(0.33, 8.12, 0.77, 8.58, 0.45, m.oak); k.box(0.315, 9.57, 0.565, 9.82, 1.3, m.wall);
      // pokój wschodni: szafa, komoda, biurko, łóżko
      k.wardrobe(3.65, 6.9, 4.24, 9.0); k.box(5.84, 5.67, 6.64, 6.15, 0.74, m.oak); k.box(6.24, 6.84, 6.82, 7.84, 0.74, m.oak); k.box(5.75, 7.14, 6.15, 7.54, 0.45, m.fabric); k.bed(5.95, 7.86, 6.82, 9.8, 'N', m.blanket);
      k.stairs(1.2, 4.67, 2.915, 5.55, false, 'x', { n: 7 }); k.stairs(0.33, 4.67, 1.2, 5.55, false, 'y', { n: 3 });
    },
  },
};

export default [V1, V2] as Layout[];
