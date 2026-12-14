// Modern Harmony 83: obrys 6,00 × 8,80 m, ściany zewnętrzne 28 cm, działowe 12 cm. Dane wg rzutów wersji 1–4 (wymiary w osiach ścian).
// Drzwi w ścianach ukośnych (piętro w. 1–3) są oddane jako przejście między końcami ścian prostych przy ościeżach.
import type { Kit, Layout, Opening, R4 } from './types';

type V = Omit<Layout, 'w' | 'd'>;
const WIN_S: Opening[] = [{ a: 0.38, b: 2.72, sill: 0 }, { a: 3.28, b: 5.62, sill: 0 }];
// okna północne wg rysunków: wysokie od podłogi (hp=0,00), poza kuchnią w. 2–3 (hp=0,90) i łazienką w. 4 (hp=1,20)
const winN = (x: number, sill = 0): Opening[] => [{ a: x, b: x + 0.94, sill }, { a: 5.06 - x, b: 6 - x, sill: 0 }];
const WIN_N1 = winN(1.36), WIN_N2 = winN(1.24);

// ---------- wspólne elementy wyposażenia ----------
const top = (k: Kit, x1: number, y1: number, x2: number, y2: number) => { k.box(x1, y1, x2, y2, 0.86, k.mat.white); k.box(x1, y1, x2, y2, 0.04, k.mat.top, 0.86); };
const hob = (k: Kit, x: number, y: number) => { k.box(x, y, x + 0.56, y + 0.52, 0.012, k.mat.cap, 0.9, false); for (const [cx, cy] of [[0.14, 0.13], [0.42, 0.13], [0.14, 0.39], [0.42, 0.39]]) k.cyl(x + cx, y + cy, 0.07, 0.006, k.mat.frame, 0.912); };
const zlew = (k: Kit, x: number, y: number, tapX: number) => { k.box(x, y, x + 0.43, y + 0.56, 0.02, k.mat.chrome, 0.9, false); k.cyl(tapX, y + 0.28, 0.015, 0.25, k.mat.chrome, 0.9); };
const tv = (k: Kit, x1: number, y1: number, x2: number, y2: number, sx: number) => { k.box(x1, y1, x2, y2, 0.42, k.mat.oak); k.box(sx, y1 + 0.3, sx + 0.06, y2 - 0.25, 0.65, k.mat.frame, 0.55); };
const stelaz = (k: Kit, x1: number, y1: number, x2: number, y2: number) => k.box(x1, y1, x2, y2, 1.1, k.mat.white);
const pralka = (k: Kit, x1: number, y1: number, x2: number, y2: number) => k.box(x1, y1, x2, y2, 0.85, k.mat.white);

// kuchnia w. 1 i 4: blat przy ścianie pokoju i wzdłuż ściany wschodniej, na końcu zmywarka (pod blatem) i lodówka
const kitchenE = (k: Kit) => { top(k, 3.04, 3.6, 5.12, 4.18); top(k, 5.12, 3.6, 5.72, 5.4); hob(k, 4.1, 3.63); zlew(k, 5.2, 4.2, 5.66); k.box(5.12, 5.4, 5.72, 5.99, 1.25, k.mat.chrome); };
// kuchnia w. 2 i 3: blat przy ścianie północnej i zachodniej, lodówka; stół jadalny
const kitchenW = (k: Kit) => { top(k, 0.28, 0.28, 3.45, 0.87); top(k, 0.28, 0.87, 0.88, 2.07); hob(k, 1.22, 0.3); zlew(k, 0.36, 0.88, 0.34); k.box(0.28, 2.07, 0.88, 2.67, 1.25, k.mat.chrome); k.tableRect(0.77, 3.48, 2.37, 4.28); };
// salon w. 2 i 3 ze schodami zabiegowymi w prawym rogu (start przy y=6,90, zabieg w rogu, wyjście na zachód)
const salonE = (k: Kit) => {
  k.plant(0.5, 5.42, 1.0); tv(k, 0.28, 5.97, 0.68, 8.27, 0.34); k.box(1.68, 6.45, 2.39, 7.1, 0.32, k.mat.oak); k.sofa(2.51, 5.81, 3.49, 8.15, 'E');
  k.stairs(4.82, 4.9, 5.72, 6.9, true, 'y', { n: 8 }); k.stairs(4.82, 3.98, 5.72, 4.9, true, 'y', { n: 4, from: 8 }); k.stairs(4.3, 3.98, 4.82, 4.88, true, 'x', { n: 3, from: 12 });
};
// łazienka piętra w. 2 i 3 (xr: lico ściany wschodniej łazienki)
const bathUp = (k: Kit, xr: number) => { k.tub(0.32, 3.5, 1.16, 5.27); stelaz(k, 1.16, 5.38, 1.94, 5.52); k.toilet(1.55, 5.29, 'N'); k.sink(xr - 0.83, 5.05, xr - 0.21, 5.52); k.shower(xr - 0.91, 3.4, xr, 4.3); };
// dolna część piętra w. 2 i 3: sypialnia, wnęka w holu, otwór schodów po prawej
const UP_E_WALLS: R4[] = [[4.28, 3.92, 5.72, 3.92], [4.28, 4.94, 4.76, 4.94], [4.76, 4.94, 4.76, 6.97], [4.76, 6.97, 5.72, 6.97], [0.28, 5.58, 3.15, 5.58], [4.05, 5.58, 4.76, 5.58]];
const upE = (k: Kit) => { k.wardrobe(0.28, 5.65, 2.88, 6.25); k.bed(0.3, 6.68, 2.28, 8.08, 'W'); k.sofa(4.58, 7.22, 5.48, 8.12, 'S'); k.stairs(4.82, 4.88, 5.72, 6.91, false); k.stairs(4.28, 3.98, 5.72, 4.88, false, 'x'); };

// ---------- wersja 1: pokój na parterze, schody zabiegowe po lewej ----------
const V1: V = {
  parter: {
    rooms: [
      { n: 'Łazienka', a: '4,94 m²', r: [0.28, 0.28, 3.22, 1.96], f: 'tile' }, { n: 'Pokój', a: '8,05 m²', r: [3.34, 0.28, 5.72, 3.48], f: 'wood' }, { n: '', r: [3.04, 2.08, 3.34, 3.48], f: 'wood' },
      { n: 'Wiatrołap', r: [0.28, 2.08, 2.92, 3.86], f: 'stone' }, { n: '', r: [1.71, 3.86, 2.92, 3.98], f: 'stone' }, { n: 'Salon z kuchnią', a: '25,74 m²', r: [0.28, 3.98, 5.72, 8.52], f: 'wood' }, { n: '', r: [3.04, 3.6, 5.72, 3.98], f: 'wood' },
    ],
    walls: [[0.28, 2.02, 1.58, 2.02], [2.48, 2.02, 3.28, 2.02], [3.28, 0.28, 3.28, 2.02], [2.98, 2.02, 2.98, 2.54], [2.98, 3.38, 2.98, 4.18], [2.98, 3.54, 5.72, 3.54], [0.28, 3.92, 1.71, 3.92]],
    openings: { N: WIN_N1, S: WIN_S, W: [{ a: 2.78, b: 3.75, sill: 0, door: true }] },
    furnish(k) {
      const m = k.mat;
      // łazienka: prysznic w rogu, pralka, WC na stelażu przy ścianie pokoju, umywalka
      k.shower(0.28, 0.28, 1.16, 1.16); pralka(k, 0.28, 1.35, 0.82, 1.95); stelaz(k, 3.03, 0.28, 3.22, 1.16); k.toilet(2.94, 0.72, 'W'); k.sink(2.78, 1.26, 3.22, 1.86);
      k.bed(4.82, 0.28, 5.72, 2.27, 'N', m.sage); k.wardrobe(4.52, 2.88, 5.72, 3.46); k.wardrobe(0.28, 2.08, 1.46, 2.66);
      kitchenE(k); k.table(2.2, 5.62, 0.45); k.sofa(3.4, 6.1, 4.38, 8.45, 'W'); k.box(4.48, 6.94, 5.2, 7.6, 0.32, m.oak); tv(k, 5.32, 6.27, 5.72, 8.28, 5.6);
      // schody zabiegowe: start przy y=6,91, bieg na północ, zabieg w rogu, wyjście na wschód
      k.stairs(0.28, 4.88, 1.18, 6.91, true, 'y', { n: 8 }); k.stairs(0.28, 3.98, 1.18, 4.88, true, 'y', { n: 4, from: 8 }); k.stairs(1.18, 3.98, 1.71, 4.88, true, 'x', { n: 3, from: 12, rev: true });
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, 2.92, 2.16], f: 'wood' }, { n: '', r: [0.28, 2.16, 2.42, 2.86], f: 'wood' }, { n: '', r: [0.28, 2.86, 1.59, 3.86], f: 'wood' }, { n: 'Pokój', r: [3.04, 0.28, 5.72, 3.48], f: 'wood' },
      { n: '', r: [2.42, 2.16, 2.92, 2.86], f: 'wood' }, { n: 'Hol', r: [1.71, 2.86, 2.92, 5.52], f: 'wood' }, { n: '', r: [1.3, 5.0, 1.71, 5.52], f: 'wood' },
      { n: 'Łazienka', a: '3,09 m²', r: [3.04, 3.6, 4.7, 5.52], f: 'tile' }, { n: 'Garderoba', r: [4.82, 3.6, 5.72, 5.52], f: 'wood' }, { n: 'Sypialnia', a: '12,07 m²', r: [1.3, 5.64, 5.72, 8.52], f: 'wood' }, { n: '', r: [0.28, 7.03, 1.3, 8.52], f: 'wood' },
    ],
    walls: [[2.98, 0.28, 2.98, 2.52], [2.98, 3.38, 2.98, 4.43], [2.98, 5.25, 2.98, 5.58], [2.48, 2.22, 2.98, 2.22], [1.65, 2.92, 1.65, 3.92], [0.28, 3.92, 1.71, 3.92], [2.98, 3.54, 5.72, 3.54],
      [4.76, 3.54, 4.76, 3.9], [4.76, 4.6, 4.76, 5.58], [1.24, 5.58, 1.95, 5.58], [2.85, 5.58, 5.72, 5.58], [1.24, 4.94, 1.71, 4.94], [1.24, 4.94, 1.24, 6.97], [0.28, 6.97, 1.24, 6.97]],
    openings: { N: WIN_N2, S: WIN_S },
    furnish(k) {
      const m = k.mat;
      k.bed(0.28, 0.28, 1.18, 2.27, 'N', m.blue); k.wardrobe(2.32, 0.28, 2.92, 1.67); k.wardrobe(0.28, 3.25, 1.58, 3.86);
      k.bed(4.82, 0.28, 5.72, 2.27, 'N', m.blanket); k.wardrobe(3.04, 0.28, 3.64, 1.67);
      k.sink(3.28, 3.62, 3.88, 4.03); k.toilet(4.3, 3.69, 'S'); k.shower(3.8, 4.62, 4.68, 5.5); k.wardrobe(1.3, 5.0, 1.71, 5.52);
      k.wardrobe(3.1, 5.65, 5.72, 6.25); k.bed(3.72, 6.68, 5.68, 8.08, 'E', m.blanket); k.sofa(0.5, 7.2, 1.4, 8.1, 'S');
      k.stairs(0.28, 4.88, 1.18, 6.91, false); k.stairs(0.28, 3.98, 1.71, 4.88, false, 'x');
    },
  },
};

// ---------- wersja 2: kuchnia z jadalnią po lewej, przedsionek i hol, schody po prawej ----------
const V2: V = {
  parter: {
    rooms: [
      { n: 'Kuchnia z jadalnią', a: '11,74 m²', r: [0.28, 0.28, 3.455, 3.98], f: 'wood' }, { n: 'Łazienka', a: '3,61 m²', r: [3.57, 0.28, 5.72, 1.96], f: 'tile' },
      { n: 'Przedsionek', r: [4.77, 2.08, 5.72, 3.85], f: 'stone' }, { n: '', r: [3.455, 2.08, 4.65, 3.2], f: 'wood' }, { n: 'Hol', r: [3.455, 3.2, 4.65, 3.98], f: 'wood' }, { n: 'Salon', a: '24,75 m²', r: [0.28, 3.98, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[3.51, 0.28, 3.51, 2.02], [3.51, 2.02, 3.74, 2.02], [4.6, 2.02, 5.72, 2.02], [4.71, 2.02, 4.71, 2.92], [4.71, 3.78, 4.71, 3.91], [4.3, 3.91, 5.72, 3.91]],
    openings: { N: winN(1.24, 0.9), S: WIN_S, E: [{ a: 2.83, b: 3.8, sill: 0, door: true }] },
    furnish(k) {
      kitchenW(k);
      // łazienka: WC na stelażu przy ścianie kuchni, prysznic w rogu, umywalka przy ścianie wschodniej
      stelaz(k, 3.57, 0.28, 3.76, 1.16); k.toilet(3.85, 0.72, 'E'); k.shower(4.82, 0.28, 5.72, 1.16); k.sink(5.29, 1.26, 5.72, 1.87);
      k.wardrobe(4.79, 2.08, 5.72, 2.77); salonE(k);
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, 3.63, 2.45], f: 'wood' }, { n: '', r: [0.28, 2.45, 3.31, 2.99], f: 'wood' }, { n: '', r: [0.28, 2.99, 2.87, 3.28], f: 'wood' },
      { n: 'Pokój', r: [3.75, 0.28, 5.72, 2.45], f: 'wood' }, { n: '', r: [4.07, 2.45, 5.72, 2.99], f: 'wood' }, { n: '', r: [4.52, 2.99, 5.72, 3.86], f: 'wood' },
      { n: '', r: [3.31, 2.45, 4.07, 2.99], f: 'wood' }, { n: '', r: [2.99, 2.99, 4.4, 3.98], f: 'wood' }, { n: 'Hol', r: [2.99, 3.98, 4.28, 5.52], f: 'wood' }, { n: '', r: [4.28, 5.0, 4.7, 5.52], f: 'wood' },
      { n: 'Łazienka', a: '4,46 m²', r: [0.28, 3.4, 2.87, 5.52], f: 'tile' }, { n: 'Sypialnia', a: '12,06 m²', r: [0.28, 5.64, 4.7, 8.52], f: 'wood' }, { n: '', r: [4.7, 7.03, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[3.69, 0.28, 3.69, 2.45], [0.28, 3.34, 2.93, 3.34], [2.93, 3.05, 2.93, 4.42], [2.93, 5.27, 2.93, 5.58], [4.46, 3.05, 4.46, 3.92], ...UP_E_WALLS],
    openings: { N: WIN_N2, S: WIN_S },
    furnish(k) {
      const m = k.mat;
      k.bed(0.28, 0.28, 1.18, 2.27, 'N', m.blue); k.wardrobe(3.02, 0.28, 3.62, 1.67); k.bed(4.82, 0.28, 5.72, 2.27, 'N', m.sage); k.wardrobe(4.52, 3.25, 5.72, 3.86);
      bathUp(k, 2.87); upE(k);
    },
  },
};

// ---------- wersja 3: jak 2, ale hol otwarty bez przedsionka, okno w ścianie zachodniej, pralka w łazience ----------
const V3: V = {
  parter: {
    rooms: [
      { n: 'Kuchnia z jadalnią', a: '11,74 m²', r: [0.28, 0.28, 3.455, 3.98], f: 'wood' }, { n: 'Łazienka', a: '3,61 m²', r: [3.57, 0.28, 5.72, 1.96], f: 'tile' },
      { n: 'Hol', r: [3.455, 2.08, 5.72, 3.85], f: 'stone' }, { n: 'Salon', a: '24,75 m²', r: [0.28, 3.98, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[3.51, 0.28, 3.51, 2.02], [3.51, 2.02, 4.02, 2.02], [4.9, 2.02, 5.72, 2.02], [3.51, 3.91, 5.72, 3.91]],
    openings: { N: winN(1.24, 0.9), S: WIN_S, E: [{ a: 2.13, b: 3.1, sill: 0, door: true }], W: [{ a: 3.295, b: 4.235, sill: 0 }] },
    furnish(k) {
      kitchenW(k);
      // łazienka: WC na stelażu i umywalka przy ścianie kuchni, prysznic w rogu, pralka
      stelaz(k, 3.57, 0.28, 3.76, 1.16); k.toilet(3.85, 0.72, 'E'); k.sink(3.57, 1.26, 4.0, 1.87); k.shower(4.82, 0.28, 5.72, 1.16); pralka(k, 5.16, 1.35, 5.72, 1.95);
      salonE(k);
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, 2.965, 3.28], f: 'wood' }, { n: 'Pokój', r: [3.085, 0.28, 5.72, 2.16], f: 'wood' }, { n: '', r: [3.58, 2.16, 5.72, 2.86], f: 'wood' }, { n: '', r: [4.41, 2.86, 5.72, 3.86], f: 'wood' },
      { n: '', r: [3.085, 2.16, 3.58, 2.86], f: 'wood' }, { n: 'Hol', r: [3.085, 2.86, 4.29, 5.52], f: 'wood' }, { n: '', r: [4.29, 5.0, 4.7, 5.52], f: 'wood' },
      { n: 'Łazienka', a: '4,65 m²', r: [0.28, 3.4, 2.965, 5.52], f: 'tile' }, { n: 'Sypialnia', a: '12,06 m²', r: [0.28, 5.64, 4.7, 8.52], f: 'wood' }, { n: '', r: [4.7, 7.03, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[3.025, 0.28, 3.025, 2.35], [3.025, 3.22, 3.025, 4.42], [3.025, 5.27, 3.025, 5.58], [0.28, 3.34, 3.025, 3.34], [3.025, 2.22, 3.52, 2.22], [4.35, 2.92, 4.35, 3.92], ...UP_E_WALLS],
    openings: { N: WIN_N2, S: WIN_S },
    furnish(k) {
      const m = k.mat;
      k.bed(0.28, 0.28, 1.18, 2.27, 'N', m.blue); k.wardrobe(2.36, 0.28, 2.96, 1.67); k.bed(4.82, 0.28, 5.72, 2.27, 'N', m.sage); k.wardrobe(3.09, 0.28, 3.68, 1.67); k.wardrobe(4.42, 3.25, 5.72, 3.86);
      bathUp(k, 2.965); upE(k);
    },
  },
};

// ---------- wersja 4: jak 1, ale schody zabiegowe w kształcie U ze schowkiem pod górnym biegiem; na piętrze pom. porządkowe ----------
// (rysunek w. 4 pokazuje ściany zewnętrzne 24 cm i obrys 592 × 872; wnętrze jest to samo, dane trzymają wspólny obrys 600 × 880)
const V4: V = {
  parter: {
    rooms: [
      { n: 'Łazienka', a: '4,44 m²', r: [0.28, 0.28, 2.92, 1.96], f: 'tile' }, { n: 'Pokój', a: '8,59 m²', r: [3.04, 0.28, 5.72, 3.48], f: 'wood' },
      { n: 'Wiatrołap', r: [0.28, 2.08, 2.92, 3.86], f: 'stone' }, { n: '', r: [1.71, 3.86, 2.92, 3.98], f: 'stone' }, { n: 'Salon z kuchnią', a: '25,66 m²', r: [0.28, 3.98, 5.72, 8.52], f: 'wood' }, { n: '', r: [3.04, 3.6, 5.72, 3.98], f: 'wood' },
    ],
    walls: [[0.28, 2.02, 1.58, 2.02], [2.48, 2.02, 2.98, 2.02], [2.98, 0.28, 2.98, 2.54], [2.98, 3.38, 2.98, 4.18], [2.98, 3.54, 5.72, 3.54], [0.28, 3.92, 1.71, 3.92], [1.65, 3.92, 1.65, 4.04], [1.65, 4.72, 1.65, 4.82], [1.2, 4.82, 1.71, 4.82]],
    openings: { N: winN(1.36, 1.2), S: WIN_S, W: [{ a: 2.78, b: 3.75, sill: 0, door: true }] },
    furnish(k) {
      const m = k.mat;
      k.shower(0.28, 0.28, 1.17, 1.17); pralka(k, 0.28, 1.35, 0.82, 1.95); stelaz(k, 2.74, 0.28, 2.92, 1.17); k.toilet(2.65, 0.72, 'W'); k.sink(2.48, 1.27, 2.92, 1.87);
      k.bed(4.82, 0.28, 5.72, 2.27, 'N', m.sage); k.wardrobe(4.52, 2.87, 5.72, 3.47); k.wardrobe(0.28, 2.08, 1.47, 2.67);
      kitchenE(k); tv(k, 0.28, 5.87, 0.66, 7.87, 0.33); k.plant(0.5, 8.2, 1.0); k.box(2.05, 6.52, 2.75, 7.17, 0.32, m.oak); k.sofa(2.88, 5.87, 3.86, 8.2, 'E'); k.table(4.93, 7.02, 0.44);
      // schody w kształcie U: start przy x=2,22, bieg na zachód, zabieg przy ścianie zachodniej, górny bieg na wschód (pod nim schowek)
      k.stairs(1.2, 4.96, 2.22, 5.85, true, 'x', { n: 4 }); k.stairs(0.28, 4.96, 1.2, 5.85, true, 'x', { n: 4, from: 4 }); k.stairs(0.28, 3.98, 1.2, 4.96, true, 'y', { n: 5, from: 8 }); k.stairs(1.2, 3.98, 1.71, 4.76, true, 'x', { n: 2, from: 13, rev: true });
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, 2.92, 2.68], f: 'wood' }, { n: 'Pokój', r: [3.04, 0.28, 5.72, 3.86], f: 'wood' }, { n: 'Pom. porządkowe', a: '0,71 m²', r: [0.28, 2.8, 1.59, 3.86], f: 'stone' },
      { n: 'Hol', r: [1.71, 2.8, 2.92, 3.98], f: 'wood' }, { n: '', r: [1.71, 3.98, 3.27, 4.86], f: 'wood' }, { n: '', r: [2.28, 4.86, 3.27, 5.83], f: 'wood' },
      { n: 'Łazienka', a: '3,43 m²', r: [3.39, 3.98, 5.72, 5.83], f: 'tile' }, { n: 'Sypialnia', a: '10,59 m²', r: [0.28, 5.95, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[2.98, 0.28, 2.98, 2.93], [2.98, 3.8, 2.98, 3.92], [0.28, 2.74, 1.87, 2.74], [2.77, 2.74, 2.98, 2.74], [1.65, 2.74, 1.65, 2.88], [1.65, 3.78, 1.65, 3.92], [0.28, 3.92, 1.71, 3.92], [2.98, 3.92, 5.72, 3.92],
      [3.33, 3.92, 3.33, 4.42], [3.33, 5.27, 3.33, 5.89], [0.28, 5.89, 2.32, 5.89], [3.18, 5.89, 5.72, 5.89]],
    openings: { N: WIN_N1, S: WIN_S },
    furnish(k) {
      const m = k.mat;
      k.bed(0.28, 0.28, 1.18, 2.27, 'N', m.blue); k.bed(4.82, 0.28, 5.72, 2.27, 'N', m.sage); k.wardrobe(3.04, 0.28, 3.63, 1.67);
      k.sink(3.8, 3.98, 4.4, 4.41); stelaz(k, 3.6, 5.65, 4.5, 5.83); k.toilet(4.06, 5.56, 'N'); k.tub(5.02, 4.05, 5.72, 5.8); k.bed(3.72, 6.68, 5.67, 8.08, 'E', m.blanket);
      k.stairs(0.28, 3.98, 1.71, 4.88, false, 'x'); k.stairs(0.28, 4.88, 2.22, 5.83, false, 'x');
      k.box(1.71, 4.86, 2.26, 4.9, 0.9, m.glass, 0.02, false); k.box(2.22, 4.9, 2.26, 5.83, 0.9, m.glass, 0.02, false);
    },
  },
};
const S = { w: 6, d: 8.8, sign: { side: 'W' as const, at: 6.3 } };
export default [V1, V2, V3, V4].map((l) => ({ ...S, ...l })) as Layout[];
