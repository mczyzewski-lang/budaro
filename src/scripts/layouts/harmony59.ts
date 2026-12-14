// Modern Harmony 59: parterowy, obrys 10,00 × 7,00 m, ściany zewnętrzne 28 cm, działowe 12 cm. Położenia z pikseli rzutu (1 px = 0,847 cm). Meble są poglądowe.
import type { Layout } from './types';

const V1: Layout = {
  w: 10, d: 7, sign: { side: 'S', at: 2.2 },
  parter: {
    rooms: [
      // hol + salon + kuchnia w kilku prostokątach: kuchnia z jadalnią, salon, wnęka TV, wejście, hol przed pokojami
      { n: '', r: [0.28, 0.28, 5.66, 2.99], f: 'wood' }, { n: 'Hol + salon + kuchnia', a: '34,37 m²', r: [0.28, 2.99, 5.04, 5.73], f: 'wood' },
      { n: '', r: [0.28, 5.73, 3.02, 6.72], f: 'wood' }, { n: '', r: [3.14, 5.73, 4.31, 6.72], f: 'stone' }, { n: '', r: [5.04, 3.115, 6.86, 4.36], f: 'wood' },
      { n: 'Pokój', a: '10,65 m²', r: [5.78, 0.28, 9.72, 2.99], f: 'wood' }, { n: 'Pokój', a: '9,89 m²', r: [6.98, 3.115, 9.72, 6.72], f: 'wood' },
      { n: 'Łazienka', a: '3,81 m²', r: [5.16, 4.48, 6.86, 6.72], f: 'tile' },
    ],
    // końce odcinków cofnięte o pół grubości (rysowanie dodaje 6 cm na końcach)
    walls: [
      [5.72, 0.28, 5.72, 3.055], [5.1, 3.055, 5.89, 3.055], [6.86, 3.055, 9.72, 3.055], // kuchnia | pokój; ściana pokoju z drzwiami 80
      [6.92, 3.055, 6.92, 3.33], [6.92, 4.31, 6.92, 6.72], // hol/łazienka | pokój, drzwi 80
      [5.1, 4.42, 5.21, 4.42], [6.14, 4.42, 6.92, 4.42], [5.1, 4.42, 5.1, 6.72], // łazienka, drzwi 80
      [3.085, 5.79, 3.085, 6.72], // ścianka przy wejściu
    ],
    openings: {
      W: [{ a: 0.99, b: 3.31, sill: 0 }, { a: 3.7, b: 6.02, sill: 0 }], // 2× O4 230/210
      E: [{ a: 1.35, b: 2.33, sill: 0 }, { a: 4.77, b: 5.73, sill: 0 }], // 2× O1 100/210
      S: [{ a: 3.3, b: 4.2, sill: 0, door: true }, { a: 5.32, b: 5.91, sill: 1.0 }], // drzwi 90/210, O2 60/60 w łazience
    },
    furnish(k) {
      const m = k.mat;
      // kuchnia w literę L: blat przy ścianie N (mikrofala, płyta), przy ścianie pokoju zlew, zmywarka i wysoka zabudowa
      k.box(2.95, 0.3, 5.64, 0.89, 0.86, m.white); k.box(2.95, 0.3, 5.64, 0.91, 0.04, m.top, 0.86); k.box(5.05, 0.89, 5.64, 2.39, 0.86, m.white); k.box(5.03, 0.91, 5.64, 2.39, 0.04, m.top, 0.86);
      k.box(4.14, 0.34, 4.75, 0.83, 0.012, m.cap, 0.9, false); for (const [cx, cy] of [[4.3, 0.46], [4.6, 0.46], [4.3, 0.71], [4.6, 0.71]]) k.cyl(cx, cy, 0.07, 0.006, m.frame, 0.912);
      k.box(3.6, 0.34, 4.05, 0.7, 0.28, m.chrome, 0.9); k.box(5.17, 1.25, 5.58, 1.73, 0.02, m.chrome, 0.9, false); k.cyl(5.6, 1.49, 0.015, 0.25, m.chrome, 0.9); k.box(5.05, 2.39, 5.64, 2.99, 1.25, m.chrome);
      // jadalnia i salon: narożnik z szezlongiem, telewizor przy ścianie S
      k.table(1.74, 2.07, 0.52);
      k.sofa(0.31, 3.51, 3.01, 4.35, 'N'); k.box(0.46, 4.35, 1.16, 5.29, 0.34, m.fabric);
      k.box(1.25, 6.62, 2.25, 6.68, 0.6, m.frame, 0.6); k.box(1.7, 6.6, 1.8, 6.7, 0.6, m.frame);
      // szafa przy wejściu
      k.wardrobe(4.33, 4.38, 5.03, 6.7);
      // pokój 10,65 m²
      k.wardrobe(5.8, 0.3, 6.38, 2.09); k.bed(7.32, 0.33, 9.09, 2.29, 'N', m.sage);
      // pokój 9,89 m²
      k.wardrobe(7.92, 3.13, 9.7, 3.7); k.bed(7.01, 4.73, 7.88, 6.67, 'S', m.blue); k.box(8.53, 6.13, 9.7, 6.7, 0.74, m.oak); k.box(8.92, 5.53, 9.32, 5.93, 0.45, m.fabric2);
      // łazienka: WC i umywalka przy ścianie E, wanna przy ścianie S
      k.toilet(6.77, 4.87, 'W'); k.sink(6.42, 5.25, 6.85, 5.84); k.tub(5.17, 5.99, 6.85, 6.71);
    },
  },
};
export default [V1] as Layout[];
