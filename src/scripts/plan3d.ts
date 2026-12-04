// Model 3D układu Harmony 83, wersja 1: makieta w stylu architektonicznym.
// Wymiary z rzutów (obrys 6,00 × 8,80 m, ściany zewnętrzne 28 cm). Meble są poglądowe.
// Ładowany dopiero, gdy klient otworzy podgląd, żeby three.js nie obciążał reszty strony.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const W = 6, D = 8.8, T = 0.28, H = 1.3; // H: wysokość przekroju ścian
type R4 = [number, number, number, number];
type Opening = { a: number; b: number; sill: number; door?: boolean };
type Floor = {
  rooms: { n: string; a?: string; r: R4; f: 'wood' | 'tile' | 'stone' }[];
  walls: R4[]; openings: Partial<Record<'N' | 'S' | 'W' | 'E', Opening[]>>;
  furnish: (k: Kit) => void;
};

// ---------- materiały i tekstury ----------
function canvasTex(draw: (x: CanvasRenderingContext2D, s: number) => void, repeat: number) {
  const c = document.createElement('canvas'); c.width = c.height = 512; draw(c.getContext('2d')!, 512);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const woodTex = () => canvasTex((x, s) => {
  x.fillStyle = '#8a5f3c'; x.fillRect(0, 0, s, s);
  for (let i = 0; i < 8; i++) { const y = (s / 8) * i; x.fillStyle = ['#89603d', '#8d633f', '#865d3a', '#8b6240'][i % 4]; x.fillRect(0, y, s, s / 8 - 2);
    x.fillStyle = 'rgba(40,22,8,.22)'; x.fillRect(0, y + s / 8 - 2, s, 2); const off = (i * 173) % s; x.fillRect(off, y, 2, s / 8); x.fillRect((off + 260) % s, y, 2, s / 8);
    x.strokeStyle = 'rgba(50,28,10,.07)'; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(0, y + 6 + k * 10); x.bezierCurveTo(s / 3, y + 2 + k * 10, (2 * s) / 3, y + 12 + k * 10, s, y + 6 + k * 10); x.stroke(); } }
}, 1);
const tileTex = () => canvasTex((x, s) => { x.fillStyle = '#5c6873'; x.fillRect(0, 0, s, s); x.strokeStyle = '#3f4a54'; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((s / 4) * i, 0); x.lineTo((s / 4) * i, s); x.moveTo(0, (s / 4) * i); x.lineTo(s, (s / 4) * i); x.stroke(); } }, 1);
const cladTex = () => canvasTex((x, s) => { x.fillStyle = '#b07a48'; x.fillRect(0, 0, s, s); for (let i = 0; i < 16; i++) { x.fillStyle = ['#a8733f', '#b98350', '#a06a38', '#bd8a58'][i % 4]; x.fillRect((s / 16) * i, 0, s / 16 - 3, s); x.fillStyle = 'rgba(40,20,5,.35)'; x.fillRect((s / 16) * i + s / 16 - 3, 0, 3, s); } }, 1);
const M = (color: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...o });

type Kit = ReturnType<typeof kit>;
function kit(g: THREE.Group) {
  const mat = {
    wall: M(0xf6f1e8), cap: M(0x2b3140, { roughness: 0.9 }), clad: new THREE.MeshStandardMaterial({ map: cladTex(), roughness: 0.85 }), glass: new THREE.MeshPhysicalMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.32, roughness: 0.05, metalness: 0, side: THREE.DoubleSide }),
    frame: M(0x22262e), white: M(0xffffff, { roughness: 0.5 }), top: M(0x3a3f48, { roughness: 0.35 }), fabric: M(0x8fa3ad, { roughness: 1 }), fabric2: M(0xe7dcc9, { roughness: 1 }), linen: M(0xfaf7f2, { roughness: 1 }), blanket: M(0xd98e63, { roughness: 1 }),
    oak: M(0xc49a63), dark: M(0x4a3b2e), plant: M(0x4f8a4b, { roughness: 1 }), pot: M(0xe6e1d8), rug: M(0xefe7da, { roughness: 1 }), chrome: M(0xcfd6dc, { metalness: 0.7, roughness: 0.3 }), blue: M(0xbcd9ec), sage: M(0xa9bfa4, { roughness: 1 }),
  };
  /** prostopadłościan w układzie rzutu: x w prawo, y w dół strony, h w górę */
  const box = (x1: number, y1: number, x2: number, y2: number, h: number, m: THREE.Material, y0 = 0, shadow = true) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x2 - x1), h, Math.abs(y2 - y1)), m); b.position.set((x1 + x2) / 2 - W / 2, y0 + h / 2, (y1 + y2) / 2 - D / 2); b.castShadow = shadow; b.receiveShadow = true; g.add(b); return b;
  };
  const cyl = (x: number, y: number, r: number, h: number, m: THREE.Material, y0 = 0, r2 = r) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, 28), m); c.position.set(x - W / 2, y0 + h / 2, y - D / 2); c.castShadow = c.receiveShadow = true; g.add(c); return c; };
  const sph = (x: number, y: number, r: number, m: THREE.Material, y0: number) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), m); s.position.set(x - W / 2, y0, y - D / 2); s.castShadow = true; g.add(s); return s; };
  return {
    mat, box, cyl,
    bed(x1: number, y1: number, x2: number, y2: number, head: 'N' | 'S' | 'E' | 'W', cover = mat.blanket) {
      box(x1, y1, x2, y2, 0.22, mat.oak); box(x1 + 0.04, y1 + 0.04, x2 - 0.04, y2 - 0.04, 0.16, mat.linen, 0.22);
      const v = head === 'N' || head === 'S';
      if (v) { const hy = head === 'N' ? y1 : y2 - 0.06; box(x1, hy, x2, hy + 0.06, 0.75, mat.oak); const py = head === 'N' ? y1 + 0.12 : y2 - 0.47, n = x2 - x1 > 1.3 ? 2 : 1, w = (x2 - x1 - 0.2) / n;
        for (let i = 0; i < n; i++) box(x1 + 0.1 + i * w + 0.03, py, x1 + 0.1 + (i + 1) * w - 0.03, py + 0.35, 0.1, mat.white, 0.38);
        head === 'N' ? box(x1 + 0.02, y1 + 0.75, x2 - 0.02, y2 - 0.02, 0.05, cover, 0.38) : box(x1 + 0.02, y1 + 0.02, x2 - 0.02, y2 - 0.75, 0.05, cover, 0.38);
      } else { const hx = head === 'W' ? x1 : x2 - 0.06; box(hx, y1, hx + 0.06, y2, 0.75, mat.oak); const px = head === 'W' ? x1 + 0.12 : x2 - 0.47; box(px, y1 + 0.1, px + 0.35, y2 - 0.1, 0.1, mat.white, 0.38);
        head === 'W' ? box(x1 + 0.75, y1 + 0.02, x2 - 0.02, y2 - 0.02, 0.05, cover, 0.38) : box(x1 + 0.02, y1 + 0.02, x2 - 0.75, y2 - 0.02, 0.05, cover, 0.38); }
    },
    sofa(x1: number, y1: number, x2: number, y2: number, back: 'W' | 'E' | 'N' | 'S') {
      box(x1, y1, x2, y2, 0.2, mat.fabric); box(x1 + 0.03, y1 + 0.03, x2 - 0.03, y2 - 0.03, 0.14, mat.fabric, 0.2);
      const b = 0.22; if (back === 'W') box(x1, y1, x1 + b, y2, 0.5, mat.fabric, 0.2); if (back === 'E') box(x2 - b, y1, x2, y2, 0.5, mat.fabric, 0.2); if (back === 'N') box(x1, y1, x2, y1 + b, 0.5, mat.fabric, 0.2); if (back === 'S') box(x1, y2 - b, x2, y2, 0.5, mat.fabric, 0.2);
      if (back === 'W' || back === 'E') { box(x1, y1, x2, y1 + 0.16, 0.36, mat.fabric, 0.2); box(x1, y2 - 0.16, x2, y2, 0.36, mat.fabric, 0.2); const cx = back === 'W' ? x1 + 0.3 : x2 - 0.55; box(cx, y1 + 0.25, cx + 0.25, y1 + 0.7, 0.3, mat.fabric2, 0.36); box(cx, y2 - 0.7, cx + 0.25, y2 - 0.25, 0.3, mat.blanket, 0.36); }
    },
    table(x: number, y: number, r: number) { cyl(x, y, r, 0.04, mat.oak, 0.72); cyl(x, y, 0.05, 0.72, mat.oak); cyl(x, y, 0.2, 0.03, mat.oak, 0.03);
      for (let i = 0; i < 4; i++) { const a = (Math.PI / 2) * i + Math.PI / 4, cx = x + Math.cos(a) * (r + 0.22), cy = y + Math.sin(a) * (r + 0.22); cyl(cx, cy, 0.2, 0.06, mat.fabric2, 0.42); cyl(cx, cy, 0.03, 0.42, mat.oak); const bx = x + Math.cos(a) * (r + 0.4), by = y + Math.sin(a) * (r + 0.4), back = cyl(bx, by, 0.19, 0.4, mat.fabric2, 0.46); back.scale.set(1, 1, 0.22); back.rotation.y = -a + Math.PI / 2; } },
    tableRect(x1: number, y1: number, x2: number, y2: number) { box(x1, y1, x2, y2, 0.04, mat.oak, 0.72); for (const [lx, ly] of [[x1 + 0.08, y1 + 0.08], [x2 - 0.08, y1 + 0.08], [x1 + 0.08, y2 - 0.08], [x2 - 0.08, y2 - 0.08]]) cyl(lx, ly, 0.03, 0.72, mat.oak);
      const n = Math.max(1, Math.round((x2 - x1) / 0.7)); for (let i = 0; i < n; i++) { const cx = x1 + ((x2 - x1) / n) * (i + 0.5); for (const [cy, by] of [[y1 - 0.2, y1 - 0.4], [y2 + 0.2, y2 + 0.4]]) { cyl(cx, cy, 0.19, 0.06, mat.fabric2, 0.42); cyl(cx, cy, 0.03, 0.42, mat.oak); cyl(cx, by, 0.18, 0.4, mat.fabric2, 0.46).scale.set(1, 1, 0.22); } } },
    tub(x1: number, y1: number, x2: number, y2: number) { box(x1, y1, x2, y2, 0.55, mat.white); box(x1 + 0.07, y1 + 0.07, x2 - 0.07, y2 - 0.07, 0.02, mat.blue, 0.54, false); cyl(x1 + 0.14, y1 + 0.14, 0.018, 0.25, mat.chrome, 0.55); },
    plant(x: number, y: number, s = 1) { cyl(x, y, 0.13 * s, 0.26 * s, mat.pot, 0, 0.17 * s); sph(x, y, 0.26 * s, mat.plant, 0.5 * s); sph(x + 0.12 * s, y - 0.06 * s, 0.18 * s, mat.plant, 0.72 * s); sph(x - 0.1 * s, y + 0.08 * s, 0.16 * s, mat.plant, 0.66 * s); },
    wardrobe(x1: number, y1: number, x2: number, y2: number, h = 1.15) { box(x1, y1, x2, y2, h, mat.white); const v = x2 - x1 > y2 - y1, n = Math.max(2, Math.round((v ? x2 - x1 : y2 - y1) / 0.5));
      for (let i = 1; i < n; i++) v ? box(x1 + ((x2 - x1) / n) * i - 0.006, y1 - 0.004, x1 + ((x2 - x1) / n) * i + 0.006, y2 + 0.004, h - 0.04, mat.cap, 0.02, false) : box(x1 - 0.004, y1 + ((y2 - y1) / n) * i - 0.006, x2 + 0.004, y1 + ((y2 - y1) / n) * i + 0.006, h - 0.04, mat.cap, 0.02, false); },
    toilet(x: number, y: number, face: 'S' | 'N' | 'W' | 'E') { const dx = face === 'E' ? 1 : face === 'W' ? -1 : 0, dy = face === 'S' ? 1 : face === 'N' ? -1 : 0; box(x - 0.19, y - 0.19, x + 0.19, y + 0.19, 0.7, mat.white).scale.set(dx ? 0.45 : 1, 1, dy ? 0.45 : 1); const c = cyl(x + dx * 0.28, y + dy * 0.28, 0.19, 0.38, mat.white); c.scale.set(dx ? 1.2 : 1, 1, dy ? 1.2 : 1); },
    sink(x1: number, y1: number, x2: number, y2: number) { box(x1, y1, x2, y2, 0.8, mat.oak); box(x1 - 0.01, y1 - 0.01, x2 + 0.01, y2 + 0.01, 0.04, mat.white, 0.8); cyl((x1 + x2) / 2, (y1 + y2) / 2, 0.14, 0.02, mat.blue, 0.83); },
    shower(x1: number, y1: number, x2: number, y2: number) { box(x1, y1, x2, y2, 0.06, mat.white); box(x1, y2 - 0.02, x2, y2, 1.1, mat.glass, 0.06, false); box(x2 - 0.02, y1, x2, y2, 1.1, mat.glass, 0.06, false); cyl(x1 + 0.12, y1 + 0.12, 0.02, 1.2, mat.chrome); },
    rug(x1: number, y1: number, x2: number, y2: number, m = mat.rug) { box(x1, y1, x2, y2, 0.015, m, 0.03, false); },
    stairs(x1: number, y1: number, x2: number, y2: number, up: boolean, axis: 'y' | 'x' = 'y') { const n = up ? 15 : 10, rise = 0.175, len = axis === 'y' ? y2 - y1 : x2 - x1, d = len / n; // bieg na pełną wysokość kondygnacji, ponad przekrój ścian
      for (let i = 0; i < n; i++) { const p = (axis === 'y' ? y1 : x1) + d * i, h0 = up ? rise * (n - i) : 0.02; axis === 'y' ? box(x1, p, x2, p + d - 0.015, 0.045, mat.oak, h0) : box(p, y1, p + d - 0.015, y2, 0.045, mat.oak, h0);
        if (up) axis === 'y' ? box(x1, p + d - 0.03, x2, p + d - 0.015, rise, mat.wall, h0 - rise) : box(p + d - 0.03, y1, p + d - 0.015, y2, rise, mat.wall, h0 - rise); }
    },
  };
}

type Layout = Record<'parter' | 'poddasze', Floor>;
const V1: Layout = {
  parter: {
    rooms: [
      { n: 'Łazienka', a: '4,94 m²', r: [0.28, 0.28, 3.22, 1.96], f: 'tile' }, { n: 'Pokój', a: '8,05 m²', r: [3.34, 0.28, 5.72, 3.76], f: 'wood' },
      { n: 'Wiatrołap', r: [0.28, 2.08, 2.94, 3.88], f: 'stone' }, { n: 'Salon z kuchnią', a: '25,74 m²', r: [0.28, 3.88, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[0.28, 2.02, 1.6, 2.02], [2.5, 2.02, 3.28, 2.02], [3.28, 0.28, 3.28, 2.02], [3.0, 2.02, 3.0, 2.9], [3.0, 3.7, 3.0, 3.82], [3.0, 3.82, 5.72, 3.82], [0.28, 3.94, 1.71, 3.94]],
    openings: { N: [{ a: 1.36, b: 2.3, sill: 1.0 }, { a: 3.7, b: 4.64, sill: 1.0 }], S: [{ a: 0.38, b: 2.72, sill: 0 }, { a: 3.28, b: 5.62, sill: 0 }], W: [{ a: 2.78, b: 3.75, sill: 0, door: true }] },
    furnish(k) {
      const m = k.mat;
      // łazienka
      k.shower(0.3, 0.3, 1.2, 1.2); k.toilet(2.25, 0.5, 'S'); k.sink(2.55, 1.2, 3.2, 1.9); k.box(0.32, 1.38, 0.9, 1.94, 0.85, m.white); k.cyl(0.61, 1.66, 0.17, 0.02, m.top, 0.6).rotation.x = Math.PI / 2;
      // pokój
      k.bed(4.75, 0.45, 5.68, 2.45, 'N', m.sage); k.wardrobe(4.45, 3.15, 5.7, 3.74); k.box(3.4, 0.35, 4.5, 0.9, 0.74, m.oak); k.box(3.75, 1.0, 4.15, 1.4, 0.45, m.fabric2); k.rug(3.5, 1.2, 4.6, 2.8, m.blue);
      // wiatrołap
      k.wardrobe(0.3, 2.1, 1.5, 2.62); k.rug(0.5, 2.9, 1.6, 3.6, m.sage);
      // kuchnia: blaty w literę L, zlew i płyta
      k.box(3.1, 3.9, 5.72, 4.5, 0.86, m.white); k.box(3.08, 3.88, 5.72, 4.52, 0.04, m.top, 0.86); k.box(5.1, 4.5, 5.72, 6.3, 0.86, m.white); k.box(5.08, 4.5, 5.72, 6.32, 0.04, m.top, 0.86);
      k.box(4.15, 4.02, 4.75, 4.42, 0.012, m.cap, 0.9, false); for (const [cx, cy] of [[4.3, 4.12], [4.6, 4.12], [4.3, 4.32], [4.6, 4.32]]) k.cyl(cx, cy, 0.07, 0.006, m.frame, 0.912);
      k.box(5.22, 4.75, 5.62, 5.25, 0.02, m.chrome, 0.9, false); k.cyl(5.62, 5.0, 0.015, 0.25, m.chrome, 0.9); k.box(3.12, 3.92, 3.72, 4.48, 1.25, m.chrome);
      // jadalnia i salon
      k.table(2.55, 5.15, 0.55); k.rug(3.0, 6.25, 5.0, 8.25); k.sofa(3.05, 6.4, 3.95, 8.2, 'W'); k.box(4.2, 6.95, 4.85, 7.6, 0.32, m.oak); k.box(5.32, 6.5, 5.7, 8.2, 0.42, m.oak); k.box(5.6, 6.75, 5.66, 7.95, 0.65, m.frame, 0.55);
      k.plant(0.6, 8.15, 1.25); k.plant(5.45, 8.38, 0.8); k.stairs(0.3, 4.0, 1.69, 6.9, true);
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, 2.92, 3.94], f: 'wood' }, { n: 'Pokój', r: [3.04, 0.28, 5.72, 3.48], f: 'wood' }, { n: 'Hol', r: [1.83, 3.94, 3.0, 5.33], f: 'wood' },
      { n: 'Łazienka', a: '3,09 m²', r: [3.1, 3.6, 4.6, 5.33], f: 'tile' }, { n: 'Garderoba', r: [4.72, 3.6, 5.72, 5.33], f: 'wood' }, { n: 'Sypialnia', a: '12,07 m²', r: [0.28, 5.45, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[2.98, 0.28, 2.98, 2.3], [2.98, 3.1, 2.98, 3.54], [2.98, 3.54, 5.72, 3.54], [0.28, 4.0, 1.83, 4.0], [1.83, 3.3, 1.83, 4.0], [3.04, 3.54, 3.04, 4.6], [4.66, 3.6, 4.66, 5.39], [1.71, 5.39, 2.0, 5.39], [2.9, 5.39, 5.72, 5.39], [1.71, 4.0, 1.71, 5.39]],
    openings: { N: [{ a: 1.24, b: 2.18, sill: 1.0 }, { a: 3.82, b: 4.76, sill: 1.0 }], S: [{ a: 0.38, b: 2.72, sill: 0 }, { a: 3.28, b: 5.62, sill: 0 }] },
    furnish(k) {
      const m = k.mat;
      k.bed(0.32, 0.45, 1.25, 2.45, 'N', m.blue); k.box(1.9, 0.32, 2.9, 0.85, 0.74, m.oak); k.box(2.15, 0.95, 2.55, 1.35, 0.45, m.fabric2); k.wardrobe(0.3, 3.3, 1.7, 3.9); k.rug(1.4, 1.5, 2.7, 2.9, m.sage);
      k.bed(4.75, 0.45, 5.68, 2.45, 'N', m.blanket); k.wardrobe(3.1, 0.3, 3.65, 1.6); k.box(3.1, 2.6, 3.6, 3.45, 0.74, m.oak); k.rug(3.8, 1.3, 4.6, 3.0);
      k.toilet(4.3, 3.82, 'S'); k.sink(3.14, 3.64, 3.8, 4.15); k.shower(3.75, 4.5, 4.58, 5.3);
      k.wardrobe(4.74, 3.62, 5.7, 4.1); k.wardrobe(5.25, 4.2, 5.7, 5.3);
      k.bed(3.75, 6.2, 5.55, 8.2, 'E', m.blanket); k.box(5.25, 5.75, 5.65, 6.15, 0.45, m.oak); k.rug(1.9, 6.2, 3.6, 8.2); k.sofa(0.6, 7.3, 1.5, 8.2, 'S'); k.plant(0.6, 5.9, 1.1); k.wardrobe(2.95, 5.47, 5.0, 5.95);
      k.stairs(0.3, 4.06, 1.69, 5.39, false); k.box(0.3, 4.03, 1.69, 5.39, 0.9, m.glass, 0.02, false).scale.set(0.02, 1, 1);
    },
  },
};

// ---------- wersje 2 i 3: schody po prawej, kuchnia z jadalnią po lewej ----------
const WIN_N: Opening[] = [{ a: 1.24, b: 2.18, sill: 1.0 }, { a: 3.82, b: 4.76, sill: 1.0 }], WIN_S: Opening[] = [{ a: 0.38, b: 2.72, sill: 0 }, { a: 3.28, b: 5.62, sill: 0 }];
const rightStairs = (v: 2 | 3): Layout => ({
  parter: {
    rooms: [
      { n: 'Kuchnia z jadalnią', a: '11,74 m²', r: [0.28, 0.28, 3.46, 3.97], f: 'wood' }, { n: 'Łazienka', a: '3,61 m²', r: [3.58, 0.28, 5.72, 1.96], f: 'tile' },
      ...(v === 2 ? [{ n: 'Przedsionek', r: [4.62, 2.08, 5.72, 4.89] as R4, f: 'stone' as const }, { n: '', r: [3.46, 2.08, 4.5, 4.89] as R4, f: 'wood' as const }] : [{ n: 'Hol', r: [3.46, 2.08, 5.72, 4.3] as R4, f: 'stone' as const }, { n: '', r: [3.46, 4.3, 5.72, 4.95] as R4, f: 'wood' as const }]),
      { n: 'Salon', a: '24,75 m²', r: [0.28, 3.97, 3.46, 8.52], f: 'wood' }, { n: '', r: [3.46, 4.95, 5.72, 8.52], f: 'wood' },
    ],
    walls: v === 2 ? [[3.52, 0.28, 3.52, 2.02], [3.52, 2.02, 3.75, 2.02], [4.55, 2.02, 5.72, 2.02], [4.56, 2.02, 4.56, 3.9], [4.56, 4.7, 4.56, 4.95], [4.56, 4.95, 5.72, 4.95]]
      : [[3.52, 0.28, 3.52, 2.02], [3.52, 2.02, 3.75, 2.02], [4.55, 2.02, 5.72, 2.02], [3.5, 4.36, 5.72, 4.36]],
    openings: { N: WIN_N, S: WIN_S, E: [{ a: v === 2 ? 2.83 : 2.78, b: v === 2 ? 3.8 : 3.75, sill: 0, door: true }], ...(v === 3 ? { W: [{ a: 3.3, b: 4.24, sill: 1.0 }] } : {}) },
    furnish(k) {
      const m = k.mat;
      // kuchnia w literę L przy ścianie północnej i zachodniej
      k.box(0.3, 0.3, 2.9, 0.9, 0.86, m.white); k.box(0.3, 0.3, 2.92, 0.92, 0.04, m.top, 0.86); k.box(0.3, 0.9, 0.9, 2.1, 0.86, m.white); k.box(0.3, 0.9, 0.92, 2.1, 0.04, m.top, 0.86);
      k.box(1.35, 0.4, 1.95, 0.8, 0.012, m.cap, 0.9, false); for (const [cx, cy] of [[1.5, 0.5], [1.8, 0.5], [1.5, 0.7], [1.8, 0.7]]) k.cyl(cx, cy, 0.07, 0.006, m.frame, 0.912);
      k.box(0.4, 1.0, 0.8, 1.5, 0.02, m.chrome, 0.9, false); k.cyl(0.4, 1.25, 0.015, 0.25, m.chrome, 0.9); k.box(0.32, 2.1, 0.9, 2.72, 1.25, m.chrome);
      k.tableRect(0.95, 3.5, 2.55, 4.3); k.rug(0.6, 3.15, 2.9, 4.65, m.sage);
      // łazienka
      k.toilet(4.55, 0.52, 'S'); k.sink(3.62, 1.3, 4.25, 1.92); k.shower(4.95, 0.3, 5.7, 1.1); k.box(5.15, 1.38, 5.7, 1.94, 0.85, m.white);
      v === 2 ? k.wardrobe(4.64, 2.1, 5.7, 2.6) : k.wardrobe(3.6, 2.1, 4.7, 2.6); k.rug(v === 2 ? 4.75 : 4.3, 2.9, 5.6, 3.7, m.blue);
      // salon
      k.box(0.3, 6.9, 0.68, 8.4, 0.42, m.oak); k.box(0.34, 7.1, 0.4, 8.2, 0.65, m.frame, 0.55); k.rug(1.0, 6.45, 3.95, 8.4); k.sofa(3.0, 6.6, 3.9, 8.3, 'E'); k.box(1.9, 7.15, 2.55, 7.8, 0.32, m.oak);
      k.plant(0.6, 5.5, 1.2); k.plant(5.4, 8.3, 0.8); k.stairs(4.3, 5.0, 5.69, 7.9, true);
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, v === 2 ? 3.4 : 2.96, 3.28], f: 'wood' }, { n: 'Pokój', r: [v === 2 ? 3.58 : 3.08, 0.28, 5.72, 3.86], f: 'wood' },
      { n: 'Łazienka', a: v === 2 ? '4,46 m²' : '4,65 m²', r: [0.28, 3.46, 2.87, 5.33], f: 'tile' }, { n: 'Hol', r: [3.0, 3.4, 4.21, 5.33], f: 'wood' }, { n: 'Sypialnia', a: '12,06 m²', r: [0.28, 5.45, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[v === 2 ? 3.5 : 3.02, 0.28, v === 2 ? 3.5 : 3.02, 2.3], [0.28, 3.4, 2.93, 3.4], [2.93, 3.4, 2.93, 4.5], [2.93, 5.3, 2.93, 5.39], [4.27, 3.3, 4.27, 3.92], [4.27, 3.92, 5.72, 3.92], [4.27, 4.75, 4.27, 6.9], [0.28, 5.39, 3.1, 5.39], [3.9, 5.39, 4.27, 5.39]],
    openings: { N: WIN_N, S: WIN_S },
    furnish(k) {
      const m = k.mat, dx = v === 2 ? 0 : -0.45;
      k.bed(0.32, 0.45, 1.25, 2.45, 'N', m.blue); k.wardrobe(2.75 + dx, 0.3, 3.38 + dx, 1.6); k.rug(1.4, 1.2, 2.5, 2.7, m.sage);
      k.bed(4.75, 0.45, 5.68, 2.45, 'N', m.blanket); k.wardrobe(4.4, 3.25, 5.7, 3.84); k.box(3.65 + dx, 0.32, 4.2 + dx, 1.3, 0.74, m.oak);
      k.tub(0.32, 3.55, 1.1, 5.25); k.toilet(1.75, 5.05, 'N'); k.sink(2.15, 4.7, 2.82, 5.3); k.box(2.0, 3.5, 2.85, 4.1, 0.85, m.white);
      k.wardrobe(0.3, 5.47, 2.9, 5.95); k.bed(0.45, 6.45, 2.45, 8.3, 'W', m.blanket); k.rug(2.6, 6.4, 4.2, 8.3); k.sofa(4.5, 7.35, 5.4, 8.25, 'S'); k.plant(5.4, 7.0, 1.0);
      k.stairs(4.33, 4.0, 5.69, 6.9, false); k.box(4.3, 4.0, 4.32, 6.9, 0.9, m.glass, 0.02, false);
    },
  },
});

// ---------- wersja 4: jak wersja 1, ale schody wzdłuż ściany i pomieszczenie porządkowe ----------
const V4: Layout = {
  parter: {
    rooms: [
      { n: 'Łazienka', a: '4,44 m²', r: [0.28, 0.28, 2.88, 1.92], f: 'tile' }, { n: 'Pokój', a: '8,59 m²', r: [3.0, 0.28, 5.72, 3.44], f: 'wood' },
      { n: 'Wiatrołap', r: [0.28, 2.04, 2.88, 3.9], f: 'stone' }, { n: 'Salon z kuchnią', a: '25,66 m²', r: [0.28, 3.96, 5.72, 8.52], f: 'wood' }, { n: '', r: [2.88, 3.56, 5.72, 3.96], f: 'wood' },
    ],
    walls: [[0.28, 1.98, 1.4, 1.98], [2.3, 1.98, 2.94, 1.98], [2.94, 0.28, 2.94, 2.85], [2.94, 3.5, 2.94, 4.2], [2.94, 3.5, 5.72, 3.5], [0.28, 3.96, 1.55, 3.96], [1.55, 3.96, 1.55, 4.25], [0.28, 4.84, 1.55, 4.84]],
    openings: { N: [{ a: 1.36, b: 2.3, sill: 1.0 }, { a: 3.7, b: 4.64, sill: 1.0 }], S: WIN_S, W: [{ a: 2.74, b: 3.71, sill: 0, door: true }] },
    furnish(k) {
      const m = k.mat;
      k.tub(1.75, 0.3, 2.86, 1.0); k.sink(2.28, 1.3, 2.86, 1.9); k.box(0.32, 1.36, 0.88, 1.92, 0.85, m.white); k.toilet(1.3, 1.62, 'N'); k.wardrobe(0.3, 0.3, 0.8, 1.2);
      k.bed(4.75, 0.45, 5.68, 2.45, 'N', m.sage); k.wardrobe(4.4, 2.85, 5.7, 3.42); k.box(3.05, 0.32, 4.1, 0.85, 0.74, m.oak); k.rug(3.3, 1.2, 4.5, 2.6, m.blue);
      k.wardrobe(0.3, 2.06, 1.5, 2.58); k.rug(0.6, 2.9, 1.9, 3.7, m.sage); k.box(0.32, 4.02, 1.5, 4.8, 0.9, m.white);
      k.box(3.1, 3.58, 5.72, 4.2, 0.86, m.white); k.box(3.08, 3.58, 5.72, 4.22, 0.04, m.top, 0.86); k.box(5.1, 4.2, 5.72, 6.0, 0.86, m.white); k.box(5.08, 4.2, 5.72, 6.02, 0.04, m.top, 0.86);
      k.box(4.15, 3.7, 4.75, 4.1, 0.012, m.cap, 0.9, false); for (const [cx, cy] of [[4.3, 3.8], [4.6, 3.8], [4.3, 4.0], [4.6, 4.0]]) k.cyl(cx, cy, 0.07, 0.006, m.frame, 0.912);
      k.box(5.22, 4.6, 5.62, 5.1, 0.02, m.chrome, 0.9, false); k.cyl(5.62, 4.85, 0.015, 0.25, m.chrome, 0.9); k.box(5.12, 6.0, 5.7, 6.6, 1.25, m.chrome);
      k.box(0.3, 6.4, 0.68, 8.3, 0.42, m.oak); k.box(0.34, 6.6, 0.4, 8.1, 0.65, m.frame, 0.55); k.rug(1.0, 6.1, 3.6, 8.3); k.sofa(2.6, 6.25, 3.5, 8.1, 'E'); k.box(1.55, 6.85, 2.2, 7.5, 0.32, m.oak);
      k.table(4.6, 7.35, 0.5); k.plant(0.6, 8.3, 0.7); k.stairs(0.3, 4.9, 2.2, 5.85, true, 'x');
    },
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, 2.88, 2.64], f: 'wood' }, { n: 'Pokój', r: [3.0, 0.28, 5.72, 3.82], f: 'wood' }, { n: 'Pom. porządkowe', a: '0,71 m²', r: [0.28, 2.76, 1.6, 3.82], f: 'stone' },
      { n: 'Hol', r: [1.72, 2.76, 2.94, 3.82], f: 'wood' }, { n: '', r: [2.3, 3.82, 3.3, 5.81], f: 'wood' }, { n: 'Łazienka', a: '3,43 m²', r: [3.4, 3.94, 5.72, 5.81], f: 'tile' }, { n: 'Sypialnia', a: '10,59 m²', r: [0.28, 5.95, 5.72, 8.52], f: 'wood' },
    ],
    walls: [[2.94, 0.28, 2.94, 2.2], [0.28, 2.7, 1.9, 2.7], [1.66, 2.7, 1.66, 2.9], [1.66, 3.6, 1.66, 3.88], [0.28, 3.88, 2.3, 3.88], [2.94, 3.1, 2.94, 3.88], [2.94, 3.88, 3.34, 3.88], [4.2, 3.88, 5.72, 3.88], [3.34, 3.88, 3.34, 4.6], [3.34, 5.4, 3.34, 5.87], [2.3, 4.7, 2.3, 5.87], [0.28, 5.87, 2.3, 5.87], [3.15, 5.87, 5.72, 5.87]],
    openings: { N: [{ a: 1.36, b: 2.3, sill: 1.0 }, { a: 3.7, b: 4.64, sill: 1.0 }], S: WIN_S },
    furnish(k) {
      const m = k.mat;
      k.bed(0.32, 0.45, 1.25, 2.45, 'N', m.blue); k.box(1.8, 0.32, 2.85, 0.85, 0.74, m.oak); k.rug(1.4, 1.1, 2.6, 2.4, m.sage);
      k.bed(4.75, 0.45, 5.68, 2.45, 'N', m.blanket); k.wardrobe(3.05, 0.3, 3.6, 1.6); k.rug(3.7, 1.3, 4.6, 3.0); k.wardrobe(4.4, 3.2, 5.7, 3.8);
      k.wardrobe(0.3, 2.78, 0.75, 3.8, 1.0);
      k.sink(3.9, 3.98, 4.65, 4.45); k.toilet(4.55, 5.55, 'N'); k.tub(4.95, 4.0, 5.7, 5.78);
      k.bed(3.65, 6.4, 5.62, 8.2, 'E', m.blanket); k.rug(1.6, 6.3, 3.4, 8.3); k.wardrobe(0.3, 5.97, 0.85, 7.6); k.plant(0.65, 8.15, 1.0); k.box(5.25, 5.98, 5.65, 6.35, 0.45, m.oak);
      k.stairs(0.3, 3.94, 2.26, 5.81, false, 'x'); k.box(0.3, 5.83, 2.26, 5.85, 0.9, m.glass, 0.02, false);
    },
  },
};
export const LAYOUTS: Layout[] = [V1, rightStairs(2), rightStairs(3), V4];

function label(text: string, sub?: string) {
  const c = document.createElement('canvas'), s = 3; c.width = 300 * s; c.height = (sub ? 92 : 62) * s; const x = c.getContext('2d')!; x.scale(s, s);
  x.font = '800 24px Manrope, "Manrope Variable", system-ui, sans-serif'; const w1 = x.measureText(text).width; x.font = '800 28px Manrope, "Manrope Variable", system-ui, sans-serif'; const w2 = sub ? x.measureText(sub).width : 0;
  const w = Math.max(w1, w2) + 36, h = sub ? 78 : 50, px = (300 - w) / 2, py = 6;
  x.shadowColor = 'rgba(11,22,42,.25)'; x.shadowBlur = 10; x.shadowOffsetY = 3; x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.roundRect(px, py, w, h, 16); x.fill(); x.shadowColor = 'transparent';
  x.textAlign = 'center'; x.fillStyle = '#0b162a'; x.font = '800 24px Manrope, "Manrope Variable", system-ui, sans-serif'; x.fillText(text, 150, py + (sub ? 30 : 33));
  if (sub) { x.fillStyle = '#cf3f20'; x.font = '800 28px Manrope, "Manrope Variable", system-ui, sans-serif'; x.fillText(sub, 150, py + 63); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(1.95, sub ? 0.6 : 0.4, 1); sp.renderOrder = 10; sp.name = 'label'; return sp;
}

function build(f: Floor, tex: { wood: THREE.Texture; tile: THREE.Texture }) {
  const g = new THREE.Group(), k = kit(g), m = k.mat;
  // płyta i podłogi pomieszczeń
  k.box(-0.02, -0.02, W + 0.02, D + 0.02, 0.1, M(0xd8d2c6), -0.1);
  k.box(T, T, W - T, D - T, 0.02, M(0x7c5233));
  f.rooms.forEach((r) => {
    const w = r.r[2] - r.r[0], d = r.r[3] - r.r[1], map = (r.f === 'tile' ? tex.tile : tex.wood).clone(); map.needsUpdate = true; map.repeat.set(w / (r.f === 'tile' ? 1.2 : 1.1), d / (r.f === 'tile' ? 1.2 : 1.1));
    k.box(r.r[0], r.r[1], r.r[2], r.r[3], 0.03, r.f === 'stone' ? M(0x6b665e, { roughness: 0.75 }) : new THREE.MeshStandardMaterial({ map, roughness: r.f === 'tile' ? 0.65 : 0.7 }), 0, false);
    if (!r.n) return; const l = label(r.n, r.a); l.position.set((r.r[0] + r.r[2]) / 2 - W / 2, H + 0.55, (r.r[1] + r.r[3]) / 2 - D / 2); g.add(l);
  });
  // ściany zewnętrzne z otworami: jasny tynk od środka, deska na zewnątrz, ciemny przekrój u góry
  const C = 0.05;
  const piece = (side: 'N' | 'S' | 'W' | 'E', a: number, b: number, y0: number, h: number, cap = true) => {
    if (b - a < 0.01 || h <= 0) return;
    const r = (i: number, o: number): R4 => side === 'N' ? [a, i, b, o] : side === 'S' ? [a, D - o, b, D - i] : side === 'W' ? [i, a, o, b] : [W - o, a, W - i, b];
    const len = side === 'N' || side === 'S' ? W : D, a0 = a, b0 = b;
    // tynk cofnięty w narożnikach, żeby nie pokrywał się z deską sąsiedniej ściany (migotanie krawędzi)
    a = Math.max(a0, C + 0.002); b = Math.min(b0, len - C - 0.002); k.box(...r(C, T), h, m.wall, y0); a = a0; b = b0; k.box(...r(0, C), h, m.clad, y0); if (cap) k.box(...r(0, T), 0.025, m.cap, y0 + h, false);
  };
  (['N', 'S', 'W', 'E'] as const).forEach((side) => {
    const len = side === 'N' || side === 'S' ? W : D, ops = [...(f.openings[side] ?? [])].sort((p, q) => p.a - q.a); let at = 0;
    ops.forEach((o) => {
      piece(side, at, o.a, 0, H); at = o.b;
      if (o.sill > 0) piece(side, o.a, o.b, 0, o.sill, false);
      const mid = T / 2, r = (i: number, j: number): R4 => side === 'N' ? [o.a, i, o.b, j] : side === 'S' ? [o.a, D - j, o.b, D - i] : side === 'W' ? [i, o.a, j, o.b] : [W - j, o.a, W - i, o.b];
      if (o.door) { const e = side === 'E', leaf = e ? k.box(W - T - 0.05, o.a, W - T, o.b, H, m.oak, 0) : k.box(T, o.a, T + 0.05, o.b, H, m.oak, 0); leaf.position.x += e ? -0.42 : 0.42; leaf.position.z -= 0.3; leaf.rotation.y = e ? -1.05 : 1.05; }
      else { k.box(...r(mid - 0.02, mid + 0.02), H + 0.35 - o.sill, m.glass, o.sill, false); k.box(...r(mid - 0.04, mid + 0.04), 0.05, m.frame, o.sill, false); k.box(...r(mid - 0.04, mid + 0.04), 0.05, m.frame, H + 0.35, false);
        const post = (p: number) => side === 'N' || side === 'S' ? k.box(p - 0.025, r(mid - 0.04, mid + 0.04)[1], p + 0.025, r(mid - 0.04, mid + 0.04)[3], H + 0.35 - o.sill, m.frame, o.sill, false) : null; post(o.a); post(o.b); if (o.b - o.a > 1.5) post((o.a + o.b) / 2); }
    });
    piece(side, at, len, 0, H);
  });
  // ściany działowe
  f.walls.forEach(([x1, y1, x2, y2]) => { const r: R4 = x1 === x2 ? [x1 - 0.06, y1 - 0.06, x1 + 0.06, y2 + 0.06] : [x1 - 0.06, y1 - 0.06, x2 + 0.06, y1 + 0.06]; k.box(...r, H, m.wall); k.box(...r, 0.025, m.cap, H, false); });
  f.furnish(k);
  return g;
}

/** Żółta tablica jak z placu budowy (błyszcząca pleksa): czarna belka z napisem, niżej logo. */
function signBoard(days: number) {
  const CW = 1400, CH = 640, c = document.createElement('canvas'); c.width = CW; c.height = CH; const x = c.getContext('2d')!;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const font = (px: number) => `800 ${px}px Manrope, "Manrope Variable", system-ui, sans-serif`;
  const draw = (logo?: HTMLImageElement) => {
    x.fillStyle = '#ffd400'; x.fillRect(0, 0, CW, CH);
    x.fillStyle = '#111'; x.fillRect(30, 30, CW - 60, 230); // czarna belka z napisem w jednej linii
    x.fillStyle = '#ffd400'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const t = `TEN DOM W ${days} DNI POSTAWI`; let px = 96; x.font = font(px); while (x.measureText(t).width > CW - 140 && px > 40) x.font = font(--px);
    x.fillText(t, CW / 2, 150);
    if (logo) { const w = 760, h = (w * logo.height) / logo.width; x.drawImage(logo, CW / 2 - w / 2, 260 + (CH - 290 - h) / 2, w, h); } else { x.fillStyle = '#111'; x.font = font(170); x.fillText('Budaro.pl', CW / 2, 445); }
    tex.needsUpdate = true;
  };
  draw(); const im = new Image(); im.onload = () => draw(im); im.src = '/logo/logo-dark.svg';
  (document as any).fonts?.ready?.then(() => draw(im.complete && im.naturalWidth ? im : undefined));
  const g = new THREE.Group(), w = 1.7, h = (w * CH) / CW;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, w), new THREE.MeshStandardMaterial({ color: 0xd9b400, roughness: 0.5 })); back.castShadow = true; g.add(back);
  // lakierowana powierzchnia: odbija otoczenie jak pleksa
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.5 })); face.rotation.y = -Math.PI / 2; face.position.x = -0.017; g.add(face);
  for (const [dy, dz] of [[h / 2 - 0.06, w / 2 - 0.06], [h / 2 - 0.06, -w / 2 + 0.06], [-h / 2 + 0.06, w / 2 - 0.06], [-h / 2 + 0.06, -w / 2 + 0.06]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 12), new THREE.MeshStandardMaterial({ color: 0xb8bcc2, metalness: 0.9, roughness: 0.25 })); b.rotation.z = Math.PI / 2; b.position.set(-0.022, dy, dz); g.add(b); }
  g.position.set(-W / 2 - 0.02, 0.66, 6.3 - D / 2); // ściana zachodnia, między wejściem a narożnikiem
  return g;
}

export function mountPlan3d(host: HTMLElement, start = 0, days = 90) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08; renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { touchAction: 'pan-y', width: '100%', height: '100%', display: 'block', cursor: 'grab' });
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 1, 80);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(0xfff6e6, 0xd9cdb8, 0.55));
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.4); sun.position.set(-7, 13, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); scene.add(sun);
  // podłoże: miękki cień pod makietą
  const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.11; ground.receiveShadow = true; scene.add(ground);
  const tex = { wood: woodTex(), tile: tileTex() };
  let parter = build(LAYOUTS[start].parter, tex), poddasze = build(LAYOUTS[start].poddasze, tex); scene.add(parter, poddasze);
  scene.add(signBoard(days));
  const free = (g: THREE.Object3D) => g.traverse((o) => { const me = o as THREE.Mesh; me.geometry?.dispose(); });

  const ctl = new OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.enablePan = false; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.7;
  ctl.minPolarAngle = 0.2; ctl.maxPolarAngle = 1.3; ctl.minDistance = 8; ctl.maxDistance = 34;
  ctl.addEventListener('start', () => { ctl.autoRotate = false; moving = false; });

  // płynne przejścia: docelowe położenie piętra, celu kamery i odległości
  type View = 'parter' | 'poddasze' | 'oba';
  let cur: View = 'parter', moving = true, lift = 0, liftTo = 0, aspect = 1, flat = false;
  const tTarget = new THREE.Vector3(0, 0.5, 0), dir3 = new THREE.Vector3(-0.62, 0.86, 0.8).normalize(), dirTop = new THREE.Vector3(-0.03, 1, 0).normalize(), tan = Math.tan((16 * Math.PI) / 180);
  let dir = dir3;
  // im węższy kadr, tym dalej kamera, żeby makieta mieściła się w całości
  // widok z góry: dłuższy bok domu poziomo, kadr liczony tak, żeby cały rzut mieścił się z marginesem
  const dist = (v: View) => flat ? Math.max((W / 2 + 0.9) / tan, (D / 2 + 0.5) / (tan * aspect)) + H : (v === 'oba' ? 16.8 : 13.6) * Math.sqrt(Math.max(1, 1.95 / aspect)) * (host.clientWidth > 900 ? 1.32 : 1); // desktop: zapas na obrót po przekątnej
  function view(v: View, instant = false) {
    cur = v; parter.visible = v !== 'poddasze'; poddasze.visible = v !== 'parter'; liftTo = v === 'oba' ? 3.4 : 0; if (v === 'poddasze') lift = 0;
    parter.traverse((o) => { if (o.name === 'label') o.visible = v !== 'oba'; });
    tTarget.set(0, flat ? 0 : v === 'oba' ? 2.0 : host.clientWidth > 900 ? -0.4 : 0.5, 0); moving = true;
    if (instant) { lift = liftTo; ctl.target.copy(tTarget); cam.position.copy(tTarget).addScaledVector(dir, dist(v)); }
  }
  const labelScale = () => { const k = (host.clientWidth < 520 ? 1.45 : 1) * (flat ? (host.clientWidth < 520 ? 1.12 : 1.5) : 1); scene.traverse((o) => { if (o.name === 'label') { const sub = (o as THREE.Sprite).scale.y / (o as THREE.Sprite).scale.x > 0.25; o.scale.set(1.95 * k, (sub ? 0.6 : 0.4) * k, 1); } }); };
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); aspect = w / h; labelScale(); cam.aspect = aspect; cam.updateProjectionMatrix(); if (moving) cam.position.copy(ctl.target).addScaledVector(cam.position.clone().sub(ctl.target).normalize(), dist(cur)); };
  /** podmienia układ: stara makieta znika, nowa wysuwa się w tym samym kadrze */
  function layout(i: number) {
    scene.remove(parter, poddasze); free(parter); free(poddasze);
    parter = build(LAYOUTS[i].parter, tex); poddasze = build(LAYOUTS[i].poddasze, tex); scene.add(parter, poddasze);
    labelScale(); view(cur); poddasze.position.y = cur === 'poddasze' ? 0 : lift; intro = 0;
  }
  /** widok z góry bez obracania (czytelny jak rzut) albo swobodna makieta 3D */
  function top(on: boolean) {
    if (on === flat) return; flat = on; dir = on ? dirTop : dir3; ctl.enabled = !on; ctl.autoRotate = !on; ctl.minPolarAngle = on ? 0 : 0.2;
    renderer.domElement.style.cursor = on ? 'default' : 'grab'; labelScale(); view(cur, true);
  }
  const ro = new ResizeObserver(size); ro.observe(host); size(); view('parter', true);
  // wejście: makieta wysuwa się z dołu
  let intro = 0; scene.scale.setScalar(0.86);
  let raf = 0, alive = true, last = performance.now();
  const loop = (now: number) => {
    if (!alive) return; const dt = Math.min(0.05, (now - last) / 1000); last = now, intro = Math.min(1, intro + dt * 1.6);
    const e = 1 - Math.pow(1 - intro, 3); scene.scale.setScalar(0.86 + 0.14 * e);
    lift += (liftTo - lift) * Math.min(1, dt * 6); poddasze.position.y = cur === 'poddasze' ? 0 : lift;
    if (moving) { ctl.target.lerp(tTarget, Math.min(1, dt * 5)); const d = cam.position.clone().sub(ctl.target), want = dist(cur), len = d.length(); cam.position.copy(ctl.target).addScaledVector(d.normalize(), len + (want - len) * Math.min(1, dt * 5)); if (Math.abs(len - want) < 0.02 && ctl.target.distanceTo(tTarget) < 0.01) moving = false; }
    ctl.update(); renderer.render(scene, cam); raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return { view, layout, top, dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); ctl.dispose(); pm.dispose(); renderer.dispose(); renderer.domElement.remove(); } };
}
