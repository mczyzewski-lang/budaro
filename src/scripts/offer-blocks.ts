// Wspólne fragmenty oferty dla obu konfiguratorów.
import { earliestDate } from './keys';

const mY = (d: Date) => d.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });

/** Komunikat pod osią „droga do kluczy”. Pewność = 10 mies. przed kluczami (umowa do 1 mies., formalności 6, produkcja 3); szansa = 7 mies. (formalności w 3). */
export function keysNote(y: number, mo: number, floor: string) {
  const T = new Date(y, mo - 1, 1), bk = (n: number) => new Date(y, mo - 1 - n, 1), safe = bk(10), last = bk(7), now = new Date(), cur = new Date(now.getFullYear(), now.getMonth(), 1);
  const e = earliestDate(floor), sure = new Date(e.getFullYear(), e.getMonth() + 2, 1), hot = cur >= safe;
  const big = (label: string, month: string) => `<div class="mt-3 rounded-2xl px-4 py-4 text-center ${hot ? 'bg-ember text-white' : 'bg-sun-100 text-navy'}"><p class="text-base font-bold leading-snug">${label}</p><p class="mt-1.5 text-3xl font-extrabold leading-none sm:text-4xl ${hot ? '' : 'text-ember'}">${month}</p></div>`;
  const small = (t: string) => `<p class="mt-2.5 text-[15px] leading-snug text-ink">${t}</p>`;
  if (cur <= safe) return big(`${cur.getTime() === safe.getTime() ? 'To ostatni dzwonek. ' : ''}Chcesz mieć pewność terminu? Umowę podpisz do:`, mY(safe)) + small(`Na formalności liczymy 6 miesięcy. Przy umowie podpisanej później, najpóźniej: <b>${mY(last)}</b>, jest szansa na ${mY(T)}, ale nie pewność, bo formalności musiałyby zamknąć się w 3 miesiące.`);
  if (cur <= last) return big(`Na ${mY(T)} jest jeszcze szansa, jeśli podpiszesz umowę do:`, mY(last)) + small(`Pewności już nie ma: na formalności liczymy 6 miesięcy, a tu musiałyby zamknąć się w około 3. Pewny termin przy umowie podpisanej teraz: <b>${mY(sure)}</b>.`);
  if (cur <= bk(6)) return big(`Na ${mY(T)} jest już bardzo ciasno. Pewny termin przy umowie podpisanej teraz:`, mY(sure)) + small('Wcześniej zdążymy tylko wtedy, gdy formalności pójdą wyjątkowo szybko. Trzeba zacząć od razu.');
  return big(`Na ${mY(T)} jest już za późno. Pewny termin przy umowie podpisanej teraz:`, mY(sure)) + small(`Same formalności i produkcja trwają dłużej. Przy szybkich formalnościach realny jest ${mY(e)}. Opiekun Budowy sprawdzi, co da się przyspieszyć.`);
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
