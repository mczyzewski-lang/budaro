// Makiety 3D układów: przekrój w stylu architektonicznym. Dane układów (wymiary z rzutów) w ./layouts, meble są poglądowe.
// Ładowany dopiero, gdy klient otworzy podgląd, żeby three.js nie obciążał reszty strony.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import type { Floor, Layout, R4, Side, Kit } from './layouts/types';
import { layoutOf } from './layouts';

// wymiary bieżącego układu: obrys W × D, ściany zewnętrzne T, działowe PT; H: wysokość przekroju ścian
let W = 6, D = 8.8, T = 0.28, PT = 0.12; const H = 1.3;
const use = (l: Layout) => { W = l.w; D = l.d; T = l.t ?? 0.28; PT = l.pt ?? 0.12; };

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

function kit(g: THREE.Group): Kit {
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
    bed(x1: number, y1: number, x2: number, y2: number, head: Side, cover = mat.blanket) {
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
    stairs(x1: number, y1: number, x2: number, y2: number, up: boolean, axis: 'y' | 'x' = 'y', o: { n?: number; from?: number; rev?: boolean } = {}) {
      // bieg na pełną wysokość kondygnacji, ponad przekrój ścian; biegi łamane składa się z kilku wywołań (n stopni od poziomu from)
      const n = o.n ?? (up ? 15 : 10), rise = 0.175, len = axis === 'y' ? y2 - y1 : x2 - x1, d = len / n;
      for (let j = 0; j < n; j++) { const i = o.rev ? n - 1 - j : j, p = (axis === 'y' ? y1 : x1) + d * j, h0 = up ? rise * ((o.from ?? 0) + n - i) : 0.02;
        axis === 'y' ? box(x1, p, x2, p + d - 0.015, 0.045, mat.oak, h0) : box(p, y1, p + d - 0.015, y2, 0.045, mat.oak, h0);
        if (up) { const q = o.rev ? p : p + d - 0.03; axis === 'y' ? box(x1, q, x2, q + 0.015, rise, mat.wall, h0 - rise) : box(q, y1, q + 0.015, y2, rise, mat.wall, h0 - rise); } }
    },
  };
}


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

function build(f: Floor | undefined, tex: { wood: THREE.Texture; tile: THREE.Texture }) {
  const g = new THREE.Group(); if (!f) return g; const k = kit(g), m = k.mat;
  // płyta i podłogi pomieszczeń
  k.box(-0.02, -0.02, W + 0.02, D + 0.02, 0.1, M(0xd8d2c6), -0.1);
  (f.slab ?? [[T, T, W - T, D - T] as R4]).forEach((r) => k.box(r[0], r[1], r[2], r[3], 0.02, M(0x7c5233)));
  if (f.slab) f.slab.forEach((r) => k.box(r[0], r[1], r[2], r[3], 0.16, M(0xe9e2d6), -0.16));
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
      if (o.door) { // skrzydło uchylone do środka, zawias przy a
        const L = o.b - o.a, leaf = new THREE.Mesh(new THREE.BoxGeometry(L, H, 0.05), m.oak), piv = new THREE.Group(); leaf.position.set(L / 2, H / 2, 0); leaf.castShadow = true; piv.add(leaf);
        const hx = side === 'W' ? T : side === 'E' ? W - T : o.a, hy = side === 'N' ? T : side === 'S' ? D - T : o.a; piv.position.set(hx - W / 2, 0, hy - D / 2);
        piv.rotation.y = side === 'N' ? -1.05 : side === 'S' ? 1.05 : side === 'W' ? -Math.PI / 2 + 1.05 : -Math.PI / 2 - 1.05; g.add(piv); }
      else { k.box(...r(mid - 0.02, mid + 0.02), H + 0.35 - o.sill, m.glass, o.sill, false); k.box(...r(mid - 0.04, mid + 0.04), 0.05, m.frame, o.sill, false); k.box(...r(mid - 0.04, mid + 0.04), 0.05, m.frame, H + 0.35, false);
        const post = (p: number) => side === 'N' || side === 'S' ? k.box(p - 0.025, r(mid - 0.04, mid + 0.04)[1], p + 0.025, r(mid - 0.04, mid + 0.04)[3], H + 0.35 - o.sill, m.frame, o.sill, false) : null; post(o.a); post(o.b); if (o.b - o.a > 1.5) post((o.a + o.b) / 2); }
    });
    piece(side, at, len, 0, H);
  });
  // ściany działowe
  f.walls.forEach(([x1, y1, x2, y2]) => { const e = PT / 2, r: R4 = x1 === x2 ? [x1 - e, y1 - e, x1 + e, y2 + e] : [x1 - e, y1 - e, x2 + e, y1 + e]; k.box(...r, H, m.wall); k.box(...r, 0.025, m.cap, H, false); });
  f.furnish(k);
  return g;
}

/** Żółta tablica jak z placu budowy (błyszcząca pleksa): czarna belka z napisem, niżej logo. */
function signBoard(days: number) {
  const inner = new THREE.Group();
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
  const g = inner, w = 1.7, h = (w * CH) / CW;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, w), new THREE.MeshStandardMaterial({ color: 0xd9b400, roughness: 0.5 })); back.castShadow = true; g.add(back);
  // lakierowana powierzchnia: odbija otoczenie jak pleksa
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.5 })); face.rotation.y = -Math.PI / 2; face.position.x = -0.017; g.add(face);
  for (const [dy, dz] of [[h / 2 - 0.06, w / 2 - 0.06], [h / 2 - 0.06, -w / 2 + 0.06], [-h / 2 + 0.06, w / 2 - 0.06], [-h / 2 + 0.06, -w / 2 + 0.06]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 12), new THREE.MeshStandardMaterial({ color: 0xb8bcc2, metalness: 0.9, roughness: 0.25 })); b.rotation.z = Math.PI / 2; b.position.set(-0.022, dy, dz); g.add(b); }
  const out = new THREE.Group(); out.add(inner);
  /** ustawia tablicę na ścianie bieżącego układu (domyślnie zachodnia) */
  const place = (l: Layout) => { const { side, at } = l.sign ?? { side: 'W' as Side, at: l.d * 0.7 };
    out.rotation.y = side === 'W' ? 0 : side === 'E' ? Math.PI : side === 'N' ? -Math.PI / 2 : Math.PI / 2;
    out.position.set(side === 'W' ? -W / 2 - 0.02 : side === 'E' ? W / 2 + 0.02 : at - W / 2, 0.66, side === 'N' ? -D / 2 - 0.02 : side === 'S' ? D / 2 + 0.02 : at - D / 2); };
  return { g: out, place };
}

export function mountPlan3d(host: HTMLElement, slug: string, start = 0, days = 90) {
  const pick = (sl: string, i: number) => { const l = layoutOf(sl, i)!; use(l); return l; };
  let L = pick(slug, start);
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
  let parter = build(L.parter, tex), poddasze = build(L.poddasze, tex); scene.add(parter, poddasze);
  const board = signBoard(days); board.place(L); scene.add(board.g);
  const free = (g: THREE.Object3D) => g.traverse((o) => { const me = o as THREE.Mesh; me.geometry?.dispose(); });

  const ctl = new OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.enablePan = false; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.7;
  ctl.minPolarAngle = 0.2; ctl.maxPolarAngle = 1.3; ctl.minDistance = 8; ctl.maxDistance = 34;
  ctl.addEventListener('start', () => { ctl.autoRotate = false; moving = false; });

  // płynne przejścia: docelowe położenie piętra, celu kamery i odległości
  type View = 'parter' | 'poddasze' | 'oba';
  let cur: View = 'parter', moving = true, lift = 0, liftTo = 0, aspect = 1, flat = false;
  const tTarget = new THREE.Vector3(0, 0.5, 0), dir3 = new THREE.Vector3(-0.62, 0.86, 0.8).normalize(), dirTopP = new THREE.Vector3(-0.03, 1, 0).normalize(), dirTopL = new THREE.Vector3(0, 1, 0.03).normalize(), tan = Math.tan((16 * Math.PI) / 180);
  let dir = dir3;
  // im węższy kadr, tym dalej kamera, żeby makieta mieściła się w całości
  // widok z góry: dłuższy bok domu poziomo, kadr liczony tak, żeby cały rzut mieścił się z marginesem
  const wide = () => W >= D, size3 = () => Math.max(0.82, Math.hypot(W, D) / 10.65);
  const dist = (v: View) => flat ? Math.max(((wide() ? D : W) / 2 + 0.9) / tan, ((wide() ? W : D) / 2 + 0.5) / (tan * aspect)) + H : (v === 'oba' ? 16.8 : 13.6) * size3() * Math.sqrt(Math.max(1, 1.95 / aspect)) * (host.clientWidth > 900 ? 1.32 : 1); // desktop: zapas na obrót po przekątnej
  function view(v: View, instant = false) {
    cur = v; parter.visible = v !== 'poddasze'; poddasze.visible = v !== 'parter'; liftTo = v === 'oba' ? 3.4 : 0; if (v === 'poddasze') lift = 0;
    parter.traverse((o) => { if (o.name === 'label') o.visible = v !== 'oba'; });
    tTarget.set(0, flat ? 0 : v === 'oba' ? 2.0 : host.clientWidth > 900 ? -0.4 : 0.5, 0); moving = true;
    if (instant) { lift = liftTo; ctl.target.copy(tTarget); cam.position.copy(tTarget).addScaledVector(dir, dist(v)); }
  }
  const labelScale = () => { const k = (host.clientWidth < 520 ? 1.45 : 1) * (flat ? (host.clientWidth < 520 ? 1.12 : 1.5) : 1); scene.traverse((o) => { if (o.name === 'label') { const sub = (o as THREE.Sprite).scale.y / (o as THREE.Sprite).scale.x > 0.25; o.scale.set(1.95 * k, (sub ? 0.6 : 0.4) * k, 1); } }); };
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); aspect = w / h; labelScale(); cam.aspect = aspect; cam.updateProjectionMatrix(); if (moving) cam.position.copy(ctl.target).addScaledVector(cam.position.clone().sub(ctl.target).normalize(), dist(cur)); };
  /** podmienia układ: stara makieta znika, nowa wysuwa się w tym samym kadrze */
  function layout(sl: string, i: number) {
    scene.remove(parter, poddasze); free(parter); free(poddasze); L = pick(sl, i); board.place(L); if (flat) dir = wide() ? dirTopL : dirTopP;
    parter = build(L.parter, tex); poddasze = build(L.poddasze, tex); scene.add(parter, poddasze); if (!L.poddasze && cur !== 'parter') cur = 'parter';
    labelScale(); view(cur, flat); poddasze.position.y = cur === "poddasze" ? 0 : lift; intro = 0;
  }
  /** widok z góry bez obracania (czytelny jak rzut) albo swobodna makieta 3D */
  function top(on: boolean) {
    if (on === flat) return; flat = on; dir = on ? (wide() ? dirTopL : dirTopP) : dir3; ctl.enabled = !on; ctl.autoRotate = !on; ctl.minPolarAngle = on ? 0 : 0.2;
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
