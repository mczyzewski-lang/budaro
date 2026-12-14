# Szuka obrysu zewnętrznego ścian na rysunku rzutu: python3 tools/plan-bbox.py <rzut.webp> [y_od y_do]
# Wypisuje kandydatów x,y,w,h (px): najdłuższe ciemne pasy poziome i pionowe. Wynik sprawdź na nałożeniu w plan-check.
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('L'); W, H = im.size; px = im.load()
y0, y1 = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, H)
thr = int(sys.argv[4]) if len(sys.argv) > 4 else 130
def run(line):
    best = (0, 0, 0); s = None
    for i, v in enumerate(line + [255]):
        if v < thr and s is None: s = i
        elif v >= thr and s is not None:
            if i - s > best[0]: best = (i - s, s, i)
            s = None
    return best
def band(lines):
    # tylko pasy grube (ściana), nie pojedyncze linie wymiarowe
    L = 0; ok = []
    for i in range(len(lines) - 3):
        m = min(l[0] for l in lines[i:i + 4]); L = max(L, m)
    for i in range(len(lines) - 3):
        if min(l[0] for l in lines[i:i + 4]) > 0.9 * L: ok += lines[i:i + 4]
    return min(l[1] for l in ok), max(l[2] for l in ok), L
xa, xb, Lx = band([run([px[x, y] for x in range(W)]) for y in range(y0, y1)])
ya, yb, Ly = band([run([px[x, y] for y in range(y0, y1)]) for x in range(W)])
print(f'obrys: {xa},{ya + y0},{xb - xa},{yb - ya}   (obraz {W}x{H}; skala pozioma {Lx}px, pionowa {Ly}px na cały bok)')
