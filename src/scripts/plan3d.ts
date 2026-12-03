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
  x.fillStyle = '#d9b98c'; x.fillRect(0, 0, s, s);
  for (let i = 0; i < 8; i++) { const y = (s / 8) * i; x.fillStyle = ['#d4b183', '#dcbf95', '#cfa978', '#e0c49b'][i % 4]; x.fillRect(0, y, s, s / 8 - 2);
    x.fillStyle = 'rgba(90,60,30,.18)'; x.fillRect(0, y + s / 8 - 2, s, 2); const off = (i * 173) % s; x.fillRect(off, y, 2, s / 8); x.fillRect((off + 260) % s, y, 2, s / 8);
    x.strokeStyle = 'rgba(120,80,40,.10)'; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(0, y + 6 + k * 10); x.bezierCurveTo(s / 3, y + 2 + k * 10, (2 * s) / 3, y + 12 + k * 10, s, y + 6 + k * 10); x.stroke(); } }
}, 1);
const tileTex = () => canvasTex((x, s) => { x.fillStyle = '#e9edf0'; x.fillRect(0, 0, s, s); x.strokeStyle = '#cfd6dc'; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((s / 4) * i, 0); x.lineTo((s / 4) * i, s); x.moveTo(0, (s / 4) * i); x.lineTo(s, (s / 4) * i); x.stroke(); } }, 1);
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
    table(x: number, y: number, r: number) { cyl(x, y, r, 0.04, mat.oak, 0.72); cyl(x, y, 0.05, 0.72, mat.oak); cyl(x, y, 0.2, 0.03, mat.oak);
      for (let i = 0; i < 4; i++) { const a = (Math.PI / 2) * i + Math.PI / 4, cx = x + Math.cos(a) * (r + 0.22), cy = y + Math.sin(a) * (r + 0.22); cyl(cx, cy, 0.2, 0.06, mat.fabric2, 0.42); cyl(cx, cy, 0.03, 0.42, mat.oak); const bx = x + Math.cos(a) * (r + 0.4), by = y + Math.sin(a) * (r + 0.4), back = cyl(bx, by, 0.19, 0.4, mat.fabric2, 0.46); back.scale.set(1, 1, 0.22); back.rotation.y = -a + Math.PI / 2; } },
    plant(x: number, y: number, s = 1) { cyl(x, y, 0.13 * s, 0.26 * s, mat.pot, 0, 0.17 * s); sph(x, y, 0.26 * s, mat.plant, 0.5 * s); sph(x + 0.12 * s, y - 0.06 * s, 0.18 * s, mat.plant, 0.72 * s); sph(x - 0.1 * s, y + 0.08 * s, 0.16 * s, mat.plant, 0.66 * s); },
    wardrobe(x1: number, y1: number, x2: number, y2: number, h = 1.15) { box(x1, y1, x2, y2, h, mat.white); const v = x2 - x1 > y2 - y1, n = Math.max(2, Math.round((v ? x2 - x1 : y2 - y1) / 0.5));
      for (let i = 1; i < n; i++) v ? box(x1 + ((x2 - x1) / n) * i - 0.006, y1 - 0.004, x1 + ((x2 - x1) / n) * i + 0.006, y2 + 0.004, h - 0.04, mat.cap, 0.02, false) : box(x1 - 0.004, y1 + ((y2 - y1) / n) * i - 0.006, x2 + 0.004, y1 + ((y2 - y1) / n) * i + 0.006, h - 0.04, mat.cap, 0.02, false); },
    toilet(x: number, y: number, face: 'S' | 'N' | 'W' | 'E') { const dx = face === 'E' ? 1 : face === 'W' ? -1 : 0, dy = face === 'S' ? 1 : face === 'N' ? -1 : 0; box(x - 0.19, y - 0.19, x + 0.19, y + 0.19, 0.7, mat.white).scale.set(dx ? 0.45 : 1, 1, dy ? 0.45 : 1); const c = cyl(x + dx * 0.28, y + dy * 0.28, 0.19, 0.38, mat.white); c.scale.set(dx ? 1.2 : 1, 1, dy ? 1.2 : 1); },
    sink(x1: number, y1: number, x2: number, y2: number) { box(x1, y1, x2, y2, 0.8, mat.oak); box(x1 - 0.01, y1 - 0.01, x2 + 0.01, y2 + 0.01, 0.04, mat.white, 0.8); cyl((x1 + x2) / 2, (y1 + y2) / 2, 0.14, 0.02, mat.blue, 0.83); },
    shower(x1: number, y1: number, x2: number, y2: number) { box(x1, y1, x2, y2, 0.06, mat.white); box(x1, y2 - 0.02, x2, y2, 1.1, mat.glass, 0.06, false); box(x2 - 0.02, y1, x2, y2, 1.1, mat.glass, 0.06, false); cyl(x1 + 0.12, y1 + 0.12, 0.02, 1.2, mat.chrome); },
    rug(x1: number, y1: number, x2: number, y2: number, m = mat.rug) { box(x1, y1, x2, y2, 0.015, m, 0.03, false); },
    stairs(x1: number, y1: number, x2: number, y2: number, up: boolean) { const n = 10, d = (y2 - y1) / n; for (let i = 0; i < n; i++) { const y = y1 + d * i; up ? box(x1, y, x2, y + d - 0.015, 0.045, mat.oak, 0.13 * (n - i)) : box(x1, y, x2, y + d - 0.015, 0.045, mat.oak, 0.02); if (up) box(x1, y + d - 0.03, x2, y + d - 0.015, 0.13, mat.wall, 0.13 * (n - i) - 0.13); }
    },
  };
}

const FLOORS: Record<'parter' | 'poddasze', Floor> = {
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

function label(text: string, sub?: string) {
  const c = document.createElement('canvas'), s = 3; c.width = 300 * s; c.height = (sub ? 92 : 62) * s; const x = c.getContext('2d')!; x.scale(s, s);
  x.font = '800 26px Manrope, "Manrope Variable", system-ui, sans-serif'; const w1 = x.measureText(text).width; x.font = '600 20px Manrope, "Manrope Variable", system-ui, sans-serif'; const w2 = sub ? x.measureText(sub).width : 0;
  const w = Math.max(w1, w2) + 36, h = sub ? 78 : 50, px = (300 - w) / 2, py = 6;
  x.shadowColor = 'rgba(11,22,42,.25)'; x.shadowBlur = 10; x.shadowOffsetY = 3; x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.roundRect(px, py, w, h, 16); x.fill(); x.shadowColor = 'transparent';
  x.textAlign = 'center'; x.fillStyle = '#0b162a'; x.font = '800 26px Manrope, "Manrope Variable", system-ui, sans-serif'; x.fillText(text, 150, py + 33);
  if (sub) { x.fillStyle = '#e8502f'; x.font = '700 20px Manrope, "Manrope Variable", system-ui, sans-serif'; x.fillText(sub, 150, py + 62); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(1.95, sub ? 0.6 : 0.4, 1); sp.renderOrder = 10; sp.name = 'label'; return sp;
}

function build(f: Floor, tex: { wood: THREE.Texture; tile: THREE.Texture }) {
  const g = new THREE.Group(), k = kit(g), m = k.mat;
  // płyta i podłogi pomieszczeń
  k.box(-0.02, -0.02, W + 0.02, D + 0.02, 0.1, M(0xd8d2c6), -0.1);
  k.box(T, T, W - T, D - T, 0.02, M(0xcdb38d));
  f.rooms.forEach((r) => {
    const w = r.r[2] - r.r[0], d = r.r[3] - r.r[1], map = (r.f === 'tile' ? tex.tile : tex.wood).clone(); map.needsUpdate = true; map.repeat.set(w / (r.f === 'tile' ? 1.2 : 1.6), d / (r.f === 'tile' ? 1.2 : 1.6));
    k.box(r.r[0], r.r[1], r.r[2], r.r[3], 0.03, r.f === 'stone' ? M(0xc9c4bb, { roughness: 0.6 }) : new THREE.MeshStandardMaterial({ map, roughness: r.f === 'tile' ? 0.35 : 0.7 }), 0, false);
    const l = label(r.n, r.a); l.position.set((r.r[0] + r.r[2]) / 2 - W / 2, H + 0.55, (r.r[1] + r.r[3]) / 2 - D / 2); g.add(l);
  });
  // ściany zewnętrzne z otworami: jasny tynk od środka, deska na zewnątrz, ciemny przekrój u góry
  const C = 0.05;
  const piece = (side: 'N' | 'S' | 'W' | 'E', a: number, b: number, y0: number, h: number, cap = true) => {
    if (b - a < 0.01 || h <= 0) return;
    const r = (i: number, o: number): R4 => side === 'N' ? [a, i, b, o] : side === 'S' ? [a, D - o, b, D - i] : side === 'W' ? [i, a, o, b] : [W - o, a, W - i, b];
    k.box(...r(C, T), h, m.wall, y0); k.box(...r(0, C), h, m.clad, y0); if (cap) k.box(...r(0, T), 0.025, m.cap, y0 + h, false);
  };
  (['N', 'S', 'W', 'E'] as const).forEach((side) => {
    const len = side === 'N' || side === 'S' ? W : D, ops = [...(f.openings[side] ?? [])].sort((p, q) => p.a - q.a); let at = 0;
    ops.forEach((o) => {
      piece(side, at, o.a, 0, H); at = o.b;
      if (o.sill > 0) piece(side, o.a, o.b, 0, o.sill, false);
      const mid = T / 2, r = (i: number, j: number): R4 => side === 'N' ? [o.a, i, o.b, j] : side === 'S' ? [o.a, D - j, o.b, D - i] : side === 'W' ? [i, o.a, j, o.b] : [W - j, o.a, W - i, o.b];
      if (o.door) { const leaf = k.box(T, o.a, T + 0.05, o.b, H, m.oak, 0); leaf.position.x += 0.42; leaf.position.z -= 0.3; leaf.rotation.y = 1.05; }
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

export function mountPlan3d(host: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08; renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { touchAction: 'pan-y', width: '100%', height: '100%', display: 'block', cursor: 'grab' });
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(0xfff6e6, 0xd9cdb8, 0.55));
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.4); sun.position.set(-7, 13, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); scene.add(sun);
  // podłoże: miękki cień pod makietą
  const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.11; ground.receiveShadow = true; scene.add(ground);
  const tex = { wood: woodTex(), tile: tileTex() };
  const parter = build(FLOORS.parter, tex), poddasze = build(FLOORS.poddasze, tex); scene.add(parter, poddasze);

  const ctl = new OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.enablePan = false; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.7;
  ctl.minPolarAngle = 0.2; ctl.maxPolarAngle = 1.3; ctl.minDistance = 8; ctl.maxDistance = 34;
  ctl.addEventListener('start', () => { ctl.autoRotate = false; moving = false; });

  // płynne przejścia: docelowe położenie piętra, celu kamery i odległości
  type View = 'parter' | 'poddasze' | 'oba';
  let cur: View = 'parter', moving = true, lift = 0, liftTo = 0, aspect = 1;
  const tTarget = new THREE.Vector3(0, 0.5, 0), dir = new THREE.Vector3(-0.62, 0.86, 0.8).normalize();
  // im węższy kadr, tym dalej kamera, żeby makieta mieściła się w całości
  const dist = (v: View) => (v === 'oba' ? 16.8 : 13.6) * Math.sqrt(Math.max(1, 1.95 / aspect));
  function view(v: View, instant = false) {
    cur = v; parter.visible = v !== 'poddasze'; poddasze.visible = v !== 'parter'; liftTo = v === 'oba' ? 3.4 : 0; if (v === 'poddasze') lift = 0;
    parter.traverse((o) => { if (o.name === 'label') o.visible = v !== 'oba'; });
    tTarget.set(0, v === 'oba' ? 2.0 : 0.5, 0); moving = true;
    if (instant) { lift = liftTo; ctl.target.copy(tTarget); cam.position.copy(tTarget).addScaledVector(dir, dist(v)); }
  }
  const labelScale = () => { const k = host.clientWidth < 520 ? 1.45 : 1; scene.traverse((o) => { if (o.name === 'label') { const sub = (o as THREE.Sprite).scale.y / (o as THREE.Sprite).scale.x > 0.25; o.scale.set(1.95 * k, (sub ? 0.6 : 0.4) * k, 1); } }); };
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); aspect = w / h; labelScale(); cam.aspect = aspect; cam.updateProjectionMatrix(); if (moving) cam.position.copy(ctl.target).addScaledVector(cam.position.clone().sub(ctl.target).normalize(), dist(cur)); };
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
  return { view, dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); ctl.dispose(); pm.dispose(); renderer.dispose(); renderer.domElement.remove(); } };
}
