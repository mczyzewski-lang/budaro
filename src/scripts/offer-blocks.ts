// Wspólne fragmenty oferty dla obu konfiguratorów.
import { earliestDate } from './keys';

const mY = (d: Date) => d.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });

/** Komunikat pod osią „droga do kluczy”. Pewność = 10 mies. przed kluczami (umowa do 1 mies., formalności 6, produkcja 3); szansa = 7 mies. (formalności w 3). */
export function keysNote(y: number, mo: number, floor: string) {
  const T = new Date(y, mo - 1, 1), bk = (n: number) => new Date(y, mo - 1 - n, 1), safe = bk(10), last = bk(7), now = new Date(), cur = new Date(now.getFullYear(), now.getMonth(), 1);
  const e = earliestDate(floor), sure = new Date(e.getFullYear(), e.getMonth() + 2, 1), hot = cur >= safe;
  const big = (label: string, month: string) => `<div class="mt-3 rounded-2xl px-4 py-4 text-center ${hot ? 'bg-ember text-white' : 'bg-sun-100 text-navy'}"><p class="text-base font-bold leading-snug">${label}</p><p class="mt-1.5 text-3xl font-extrabold leading-none sm:text-4xl ${hot ? '' : 'text-ember'}">${month}</p></div>`;
  const small = (t: string) => `<p class="mt-2.5 text-[15px] leading-snug text-ink">${t}</p>`;
  // oś podpisania umowy: pewność (do safe), szansa (do last), za późno; znacznik „Dziś”
  const ix = (d: Date) => d.getFullYear() * 12 + d.getMonth(), c = ix(cur) + (now.getDate() - 1) / 31, s0 = Math.max(Math.min(ix(cur), ix(safe) - 1), ix(safe) - 4), e0 = Math.max(ix(last) + 3, ix(cur) + 1), w = e0 - s0;
  const pc = (a: number, b: number) => `${(Math.max(0, Math.min(e0, b) - Math.max(s0, a)) / w) * 100}%`, pos = Math.max(6, Math.min(94, ((c - s0) / w) * 100));
  const leg = (col: string, t: string) => `<li class="flex items-start gap-2"><span class="mt-1 h-3 w-3 shrink-0 rounded-full" style="background:${col}"></span><span>${t}</span></li>`;
  const axis = `<div class="mt-4 border-t border-navy/10 pt-4"><p class="text-sm font-extrabold uppercase tracking-wide text-mute">Kiedy podpisać umowę</p>
    <div class="relative mt-7"><div class="flex h-3 overflow-hidden rounded-full"><span style="width:${pc(s0, ix(safe) + 1)};background:#059669"></span><span style="width:${pc(ix(safe) + 1, ix(last) + 1)};background:#fbbf24"></span><span style="width:${pc(ix(last) + 1, e0)};background:#e8502f"></span></div>
      <span class="absolute -top-6 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy px-2 py-0.5 text-xs font-extrabold text-white" style="left:${pos}%">Dziś</span><span class="absolute -top-1 h-5 w-1 -translate-x-1/2 rounded-full bg-navy" style="left:${pos}%"></span></div>
    <ul class="mt-3 space-y-1.5 text-[15px] leading-snug text-navy">${leg('#059669', `<b>Jest pewność:</b> umowa do: ${mY(safe)}. Na formalności liczymy wtedy pełne 6 miesięcy.`)}${leg('#fbbf24', `<b>Jest szansa:</b> umowa do: ${mY(last)}, jeśli formalności w urzędzie przejdą szybko, w około 3 miesiące.`)}${leg('#e8502f', `<b>Za późno</b> na ${mY(T)}: umowa po tym terminie.`)}</ul></div>`;
  if (cur <= safe) return big(`${cur.getTime() === safe.getTime() ? 'To ostatni dzwonek. ' : ''}Chcesz mieć pewność terminu? Umowę podpisz do:`, mY(safe)) + axis;
  if (cur <= last) return big(`Na ${mY(T)} jest jeszcze szansa, jeśli podpiszesz umowę do:`, mY(last)) + axis + small(`Pewny termin przy umowie podpisanej teraz: <b>${mY(sure)}</b>.`);
  if (cur <= bk(6)) return big(`Na ${mY(T)} jest już bardzo ciasno. Pewny termin przy umowie podpisanej teraz:`, mY(sure)) + axis + small('Wcześniej zdążymy tylko wtedy, gdy formalności pójdą wyjątkowo szybko. Trzeba zacząć od razu.');
  return big(`Na ${mY(T)} jest już za późno. Pewny termin przy umowie podpisanej teraz:`, mY(sure)) + axis + small(`Same formalności i produkcja trwają dłużej. Przy szybkich formalnościach realny jest ${mY(e)}. Opiekun Budowy sprawdzi, co da się przyspieszyć.`);
}

const BUILD: [string, string, string][] = [
  ['C24', '', 'klasa drewna konstrukcyjnego'],
  ['20', ' cm', 'wełny mineralnej w ścianach'],
  ['25', ' cm', 'wełny mineralnej w dachu'],
  ['3', ' szyby', 'okna z ciepłym montażem'],
  ['200', ' mm', 'płyta żelbetowa na XPS 100 mm'],
  ['25', ' lat', 'gwarancji na konstrukcję'],
];
/** „Z czego jest zbudowany” jako kafle z liczbami. */
export const buildHtml = () => `<div class="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">${BUILD.map(([v, u, t], i) => { const last = i === BUILD.length - 1; return `<div class="rounded-2xl p-3.5 ${last ? 'bg-emerald-600 text-white' : 'bg-white ring-1 ring-navy/10'}"><p class="text-3xl font-extrabold leading-none ${last ? '' : 'text-navy'}">${v}<span class="text-base">${u}</span></p><p class="mt-1.5 text-sm font-semibold leading-snug ${last ? 'text-white/90' : 'text-ink'}">${t}</p></div>`; }).join('')}</div>`;

/** Uroczyste przypisanie oferty po potwierdzeniu numeru: pełnoekranowa plansza z konfetti, znika sama albo po kliknięciu. */
export function celebrate(o: { name: string; sub: string; thumbs: string[] }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  if (!document.getElementById('cel-css')) {
    const st = document.createElement('style'); st.id = 'cel-css';
    st.textContent = `.cel{animation:cel-in .35s ease-out both}.cel.out{animation:cel-out .45s ease-in both}
.cel-card{animation:cel-card .6s cubic-bezier(.2,1.3,.4,1) .15s both}
.cel-ring{stroke-dasharray:190;stroke-dashoffset:190;animation:cel-draw .7s ease-out .35s forwards}
.cel-tick{stroke-dasharray:50;stroke-dashoffset:50;animation:cel-draw .4s ease-out .95s forwards}
.cel-th{animation:cel-th .5s cubic-bezier(.2,1.4,.4,1) both}
.cel-up{animation:cel-up .5s ease-out both}
.cel-c{position:absolute;top:-24px;width:10px;height:16px;border-radius:2px;animation:cel-fall linear both}
@keyframes cel-in{from{opacity:0}to{opacity:1}}@keyframes cel-out{to{opacity:0;transform:scale(1.04)}}
@keyframes cel-card{from{opacity:0;transform:translateY(40px) scale(.85)}to{opacity:1;transform:none}}
@keyframes cel-draw{to{stroke-dashoffset:0}}
@keyframes cel-th{from{opacity:0;transform:translateY(30px) scale(.4) rotate(-12deg)}to{opacity:1;transform:none}}
@keyframes cel-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes cel-fall{from{transform:translateY(0) rotate(0)}to{transform:translateY(110vh) rotate(720deg)}}
@media (prefers-reduced-motion:reduce){.cel,.cel-card,.cel-th,.cel-up{animation:none}.cel-ring,.cel-tick{animation:none;stroke-dashoffset:0}}`;
    document.head.append(st);
  }
  const colors = ['#e8502f', '#fbbf24', '#059669', '#ffffff', '#fde68a'];
  const confetti = reduce ? '' : Array.from({ length: 60 }, (_, i) => `<span class="cel-c" style="left:${(i * 37) % 100}%;background:${colors[i % colors.length]};animation-duration:${2.2 + ((i * 13) % 20) / 10}s;animation-delay:${0.3 + ((i * 7) % 16) / 10}s;${i % 3 ? '' : 'border-radius:50%;height:10px;'}"></span>`).join('');
  const th = o.thumbs.slice(0, 5), el = document.createElement('div');
  el.className = 'cel fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-navy/95 p-5 backdrop-blur';
  el.setAttribute('role', 'status');
  el.innerHTML = `<div class="pointer-events-none absolute inset-0" aria-hidden="true">${confetti}</div>
    <div class="cel-card relative w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
      <svg viewBox="0 0 72 72" class="mx-auto h-20 w-20" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="36" cy="36" r="30" fill="#ecfdf5" /><circle class="cel-ring" cx="36" cy="36" r="30" stroke="#059669" stroke-width="5" transform="rotate(-90 36 36)" /><path class="cel-tick" d="M22 37l10 10 18-21" stroke="#059669" stroke-width="6" /></svg>
      <p class="cel-up mt-4 text-sm font-extrabold uppercase tracking-wider text-emerald-700" style="animation-delay:1.1s">Numer potwierdzony</p>
      <h2 class="cel-up mt-1 text-3xl leading-tight" style="animation-delay:1.2s">${o.name ? esc(o.name) + ', ta' : 'Ta'} oferta jest Twoja</h2>
      <div class="mt-5 flex justify-center">${th.map((src, i) => `<img src="${src}" alt="" class="cel-th h-16 w-16 rounded-2xl border-4 border-white object-cover shadow-lg ${i ? '-ml-4' : ''}" style="animation-delay:${1.4 + i * 0.18}s" />`).join('')}</div>
      <p class="cel-up mt-4 text-lg font-bold leading-snug text-navy" style="animation-delay:${1.5 + th.length * 0.18}s">${o.sub}</p>
      <p class="cel-up mt-1 text-base text-ink" style="animation-delay:${1.6 + th.length * 0.18}s">Jest imienna i gotowa do pobrania w PDF.</p>
      <span class="cel-up btn-primary mt-5 w-full !py-3.5" style="animation-delay:${1.8 + th.length * 0.18}s">Zobacz moją ofertę</span>
    </div>`;
  document.body.append(el);
  let done = false; const close = () => { if (done) return; done = true; el.classList.add('out'); setTimeout(() => el.remove(), reduce ? 0 : 450); };
  el.addEventListener('click', close); setTimeout(close, reduce ? 3500 : 6500);
}
