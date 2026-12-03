// Poglądowy model 3D układu Harmony 83, wersja 1. Wymiary z rzutów (obrys 6,00 × 8,80 m, ściany 28 cm).
// Ładowany dopiero, gdy klient otworzy podgląd, żeby three.js nie obciążał reszty strony.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

type Room = { n: string; a?: string; r: [number, number, number, number]; c: number };
type Floor = { rooms: Room[]; walls: [number, number, number, number][]; stairs: [number, number, number, number, 'up' | 'down']; extra?: [number, number, number, number, number][] };
const W = 6, D = 8.8, T = 0.28;
const FLOORS: Record<'parter' | 'poddasze', Floor> = {
  parter: {
    rooms: [
      { n: 'Łazienka', a: '4,94 m²', r: [0.28, 0.28, 3.22, 1.96], c: 0xcfe6f5 },
      { n: 'Pokój', a: '8,05 m²', r: [3.34, 0.28, 5.72, 3.76], c: 0xfde9b8 },
      { n: 'Wiatrołap', r: [0.28, 2.08, 2.94, 3.88], c: 0xe6e2da },
      { n: 'Salon z kuchnią', a: '25,74 m²', r: [0.28, 3.88, 5.72, 8.52], c: 0xf6dccb },
    ],
    walls: [[0.28, 2.02, 1.6, 2.02], [2.5, 2.02, 3.28, 2.02], [3.28, 0.28, 3.28, 2.02], [3.0, 2.02, 3.0, 2.9], [3.0, 3.7, 3.0, 3.82], [3.0, 3.82, 5.72, 3.82], [0.28, 3.94, 1.71, 3.94]],
    stairs: [0.28, 4.0, 1.71, 6.9, 'up'],
    extra: [[3.1, 3.9, 5.72, 4.5, 0.9], [5.1, 4.5, 5.72, 6.3, 0.9]], // blat kuchenny
  },
  poddasze: {
    rooms: [
      { n: 'Pokój', r: [0.28, 0.28, 2.92, 3.94], c: 0xfde9b8 },
      { n: 'Pokój', r: [3.04, 0.28, 5.72, 3.48], c: 0xd9ecd0 },
      { n: 'Hol', r: [1.83, 3.94, 3.0, 5.33], c: 0xe6e2da },
      { n: 'Łazienka', a: '3,09 m²', r: [3.1, 3.6, 4.6, 5.33], c: 0xcfe6f5 },
      { n: 'Garderoba', r: [4.72, 3.6, 5.72, 5.33], c: 0xe9dcef },
      { n: 'Sypialnia', a: '12,07 m²', r: [0.28, 5.45, 5.72, 8.52], c: 0xf6dccb },
    ],
    walls: [[2.98, 0.28, 2.98, 2.3], [2.98, 3.1, 2.98, 3.54], [2.98, 3.54, 5.72, 3.54], [0.28, 4.0, 1.83, 4.0], [1.83, 3.3, 1.83, 4.0], [3.04, 3.54, 3.04, 4.6], [4.66, 3.6, 4.66, 5.39], [1.5, 5.39, 2.0, 5.39], [2.9, 5.39, 5.72, 5.39]],
    stairs: [0.28, 4.06, 1.71, 5.39, 'down'],
  },
};

function label(text: string, sub?: string) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 200; const x = c.getContext('2d')!;
  x.font = '800 64px Manrope, system-ui, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#0b162a'; x.fillText(text, 256, sub ? 84 : 118);
  if (sub) { x.font = '600 52px Manrope, system-ui, sans-serif'; x.fillStyle = '#5d6878'; x.fillText(sub, 256, 156); }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); s.scale.set(2.7, 1.05, 1); s.renderOrder = 5; return s;
}

function build(f: Floor) {
  const g = new THREE.Group(), H = 1.25; // ściany ucięte na wysokości 1,25 m, żeby było widać wnętrze
  const wallM = new THREE.MeshStandardMaterial({ color: 0x1c3157 }), innerM = new THREE.MeshStandardMaterial({ color: 0x5d6878 });
  const box = (x1: number, y1: number, x2: number, y2: number, h: number, m: THREE.Material, y0 = 0) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(Math.max(x2 - x1, 0.001), h, Math.max(y2 - y1, 0.001)), m); b.position.set((x1 + x2) / 2 - W / 2, y0 + h / 2, (y1 + y2) / 2 - D / 2); b.castShadow = b.receiveShadow = true; g.add(b); return b;
  };
  box(0, 0, W, D, 0.06, new THREE.MeshStandardMaterial({ color: 0x0b162a }), -0.06);
  f.rooms.forEach((r) => { box(r.r[0], r.r[1], r.r[2], r.r[3], 0.03, new THREE.MeshStandardMaterial({ color: r.c })); const l = label(r.n, r.a); l.position.set((r.r[0] + r.r[2]) / 2 - W / 2, 1.7, (r.r[1] + r.r[3]) / 2 - D / 2); l.name = 'label'; g.add(l); });
  [[0, 0, W, T], [0, D - T, W, D], [0, 0, T, D], [W - T, 0, W, D]].forEach(([a, b, c, d]) => box(a, b, c, d, H, wallM));
  f.walls.forEach(([x1, y1, x2, y2]) => (x1 === x2 ? box(x1 - 0.06, y1, x1 + 0.06, y2, H, innerM) : box(x1, y1 - 0.06, x2, y1 + 0.06, H, innerM)));
  f.extra?.forEach(([a, b, c, d, h]) => box(a, b, c, d, h, new THREE.MeshStandardMaterial({ color: 0xffffff })));
  const [sx1, sy1, sx2, sy2, dir] = f.stairs, n = 9, stepM = new THREE.MeshStandardMaterial({ color: 0xc9a06a });
  for (let i = 0; i < n; i++) { const y = sy1 + ((sy2 - sy1) / n) * i, h = dir === 'up' ? 0.14 * (n - i) : 0.05; box(sx1, y, sx2, y + (sy2 - sy1) / n - 0.02, h, stepM); }
  return g;
}

export function mountPlan3d(host: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true;
  host.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { touchAction: 'pan-y', width: '100%', height: '100%', display: 'block' });
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a6, 1.15));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(6, 12, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); scene.add(sun);
  const parter = build(FLOORS.parter), poddasze = build(FLOORS.poddasze); scene.add(parter, poddasze);
  const ctl = new OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.enablePan = false; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.9;
  ctl.minPolarAngle = 0.25; ctl.maxPolarAngle = 1.35; ctl.minDistance = 7; ctl.maxDistance = 30;
  ctl.addEventListener('start', () => (ctl.autoRotate = false));
  function view(v: 'parter' | 'poddasze' | 'oba') {
    parter.visible = v !== 'poddasze'; poddasze.visible = v !== 'parter';
    poddasze.position.y = v === 'oba' ? 3.1 : 0; ctl.target.set(0, v === 'oba' ? 1.6 : 0.4, 0);
    parter.traverse((o) => { if (o.name === 'label') o.visible = v !== 'oba'; });
    cam.position.set(6.6, v === 'oba' ? 11 : 9, 8.6); ctl.update();
  }
  view('parter');
  const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(size); ro.observe(host); size();
  let raf = 0, alive = true; const loop = () => { if (!alive) return; ctl.update(); renderer.render(scene, cam); raf = requestAnimationFrame(loop); }; loop();
  return { view, dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); ctl.dispose(); renderer.dispose(); renderer.domElement.remove(); } };
}
