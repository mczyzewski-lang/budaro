// Terminy odbioru kluczy liczone od bieżącej daty, żeby miesiące same się przesuwały.
// Najwcześniejszy pewny odbiór = dziś + LEAD miesięcy, ale nie wcześniej niż site.earliestHandover (ręczna dolna granica, gdy moce są zajęte).
export const LEAD = 8;
export const EARLY = 3; // ile miesięcy przed najwcześniejszym pewnym terminem pokazujemy jako „już późno”
export function earliestDate(floor: string, now = new Date()) {
  const [y, mo] = floor.split('-').map(Number), f = new Date(y, mo - 1, 1), a = new Date(now.getFullYear(), now.getMonth() + LEAD, 1);
  return a > f ? a : f;
}
const mn = (x: Date) => x.toLocaleDateString('pl-PL', { month: 'long' });
const span = (a: Date, b: Date) => (a.getFullYear() === b.getFullYear() ? `${mn(a)}–${mn(b)} ${b.getFullYear()}` : `${mn(a)} ${a.getFullYear()} – ${mn(b)} ${b.getFullYear()}`);
const cap = (s: string) => s.replace(/^./, (c) => c.toUpperCase());
export const kmOf = (x: Date) => `${x.getFullYear()}-${x.getMonth() + 1}`;
/** Odpowiedzi na pytanie o klucze. Kody v (0-3, 3-6, 6-12, later) bez zmian dla CRM; wcześniejszy kwartał też wysyła 0-3. */
export function keyOptions(floor: string, now = new Date()) {
  const e = earliestDate(floor, now), d = (i: number) => new Date(e.getFullYear(), e.getMonth() + i, 1);
  return [
    { v: '0-3', km: kmOf(d(-EARLY)), t: `Wcześniej: ${span(d(-EARLY), d(-1))}` },
    { v: '0-3', km: kmOf(d(0)), t: `Jak najszybciej: ${span(d(0), d(2))}` },
    { v: '3-6', km: kmOf(d(3)), t: cap(span(d(3), d(5))) },
    { v: '6-12', km: kmOf(d(6)), t: cap(span(d(6), d(11))) },
    { v: 'later', km: '', t: 'Później albo jeszcze nie wiem' },
  ];
}
export const keyOptionsHtml = (floor: string) => keyOptions(floor).map((o) => `<button class="opt" data-v="${o.v}" data-km="${o.km}">${o.t}</button>`).join('');
/** Miesiące do wyboru w ofercie: wcześniejszy kwartał + 12 miesięcy od najwcześniejszego pewnego terminu. */
export function keyMonthsFrom(floor: string) {
  const e = earliestDate(floor);
  return Array.from({ length: 12 + EARLY }, (_, i) => new Date(e.getFullYear(), e.getMonth() - EARLY + i, 1));
}
