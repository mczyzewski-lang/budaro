// Funnel Lab: czysta logika (bez DOM i bez importów), żeby dało się ją testować w Node.
export type Answers = Record<string, any>;
export type M = { slug: string; name: string; size: number; type: string; rooms: number; roomsLabel: string; img: string; plan: string; url: string; gross: [number, number, number]; w: number; d: number; area: number };
export type Tier = 'HOT' | 'WARM' | 'EARLY';

export const BUDGET_MAX: Record<string, number> = { lt300: 299999, '300': 399999, '400': 499999, '500': 600000, gt600: Infinity };
export const BUDGET_LABEL: Record<string, string> = { lt300: 'poniżej 300 tys. zł', '300': '300–399 tys. zł', '400': '400–499 tys. zł', '500': '500–600 tys. zł', gt600: 'powyżej 600 tys. zł' };

/** fit = cena mieści się w górnej granicy budżetu; gap = brakuje najwyżej 10%; none = brakuje więcej */
export function budgetFit(budget: string | undefined, price: number): 'fit' | 'gap' | 'none' | 'unknown' {
  const max = budget ? BUDGET_MAX[budget] : undefined;
  if (max === undefined) return 'unknown';
  if (max >= price) return 'fit';
  return max >= price * 0.9 ? 'gap' : 'none';
}

export const POINTS = {
  plot_status: { own: 25, buying: 15, searching: 0, none: 0 },
  planning_status: { mpzp: 20, wz: 20, wz_pending: 8, unknown: 0 },
  budget_fit: { fit: 20, gap: 8, none: 0, unknown: 0 },
  funding_status: { cash: 20, preapproved: 20, planned: 8, conditional: 4, unknown: 0 },
  decision_timing: { '0-3': 15, '4-6': 10, '7-12': 5, later: 0, unknown: 0 },
} as const;

const BLOCK: Record<string, string> = {
  plot: 'działka nie jest jeszcze Twoją własnością',
  planning: 'brak planu miejscowego albo wydanych warunków zabudowy',
  funding: 'finansowanie nie jest jeszcze potwierdzone',
  budget: 'budżet wymaga weryfikacji z zakresem domu',
  timing: 'decyzja planowana później niż za 6 miesięcy',
  contact: 'nie poproszono o kontakt',
};

/** Kwalifikacja wg sekcji D. refPrice = cena brutto domu, do której porównujemy budżet. */
export function qualify(a: Answers, refPrice: number, contactRequested = false) {
  const pt = (k: keyof typeof POINTS, v: string | undefined) => ((POINTS[k] as Record<string, number>)[v ?? ''] ?? 0);
  const bf = budgetFit(a.budget_fit, refPrice);
  const hasPlot = a.plot_status === 'own' || a.plot_status === 'buying';
  const parts = {
    plot_status: pt('plot_status', a.plot_status),
    planning_status: hasPlot ? pt('planning_status', a.planning_status) : 0,
    budget_fit: POINTS.budget_fit[bf],
    funding_status: pt('funding_status', a.funding_status),
    decision_timing: pt('decision_timing', a.decision_timing),
  };
  const score = Object.values(parts).reduce((s, n) => s + n, 0);
  const blockers: string[] = [];
  if (a.plot_status !== 'own') blockers.push('plot');
  if (!(hasPlot && (a.planning_status === 'mpzp' || a.planning_status === 'wz'))) blockers.push('planning');
  if (!(a.funding_status === 'cash' || a.funding_status === 'preapproved')) blockers.push('funding');
  if (bf !== 'fit') blockers.push('budget');
  if (!(a.decision_timing === '0-3' || a.decision_timing === '4-6')) blockers.push('timing');
  if (!contactRequested) blockers.push('contact');
  let tier: Tier;
  if (!hasPlot || score < 45) tier = 'EARLY';
  else if (score >= 80 && blockers.length === 0) tier = 'HOT';
  else tier = 'WARM';
  return { score, parts, tier, blockers, blockerText: blockers.filter((b) => b !== 'contact').map((b) => BLOCK[b]), budget: bf };
}

// ---- kalkulatory ----
/** Rata równa: P*r/(1-(1+r)^(-n)); przy r = 0 → P/n. */
export function annuity(P: number, yearlyPct: number, years: number) {
  const n = Math.round(years * 12), r = yearlyPct / 100 / 12;
  if (!(P > 0) || !(n > 0) || yearlyPct < 0) return null;
  const m = r === 0 ? P / n : (P * r) / (1 - Math.pow(1 + r, -n));
  return { monthly: m, total: m * n, interest: m * n - P };
}

/** Q = powierzchnia × kWh/m²/rok; maty: E = Q/eta; pompa: E = Q/SCOP; koszt = E × stawka. */
export function heating(i: { area: number; demand: number; price: number; scop?: number; eta?: number }) {
  if (!(i.area > 0) || !(i.demand > 0) || !(i.price > 0)) return null;
  const q = i.area * i.demand, eta = i.eta && i.eta > 0 ? i.eta : 1;
  const mats = { kwh: q / eta, cost: (q / eta) * i.price };
  const pump = i.scop && i.scop > 0 ? { kwh: q / i.scop, cost: (q / i.scop) * i.price } : null;
  return { q, mats, pump, saving: pump ? mats.cost - pump.cost : null };
}
export const payback = (extraOutlay: number, yearlySaving: number | null) => (extraOutlay > 0 && yearlySaving && yearlySaving > 0 ? extraOutlay / yearlySaving : null);

/** Wstępne dopasowanie obrysu domu do działki. fits = min. 4 m od każdej granicy; tight = 3 m; sprawdzamy też dom obrócony. */
export function plotFit(pw: number, pd: number, w: number, d: number): 'fits' | 'tight' | 'no' | 'unknown' {
  if (!(pw > 0) || !(pd > 0)) return 'unknown';
  const ok = (s: number) => (pw - 2 * s >= w && pd - 2 * s >= d) || (pw - 2 * s >= d && pd - 2 * s >= w);
  return ok(4) ? 'fits' : ok(3) ? 'tight' : 'no';
}

// ---- Home Match ----
const SIZE: Record<string, [number, number]> = { '40-60': [40, 60], '61-80': [61, 80], '81-100': [81, 100], '101-115': [101, 115] };
const BY_PEOPLE: Record<string, [number, number]> = { '1-2': [40, 63], '3-4': [53, 83], '5+': [83, 115], varies: [40, 115] };
const NEED: Record<string, number> = { '1-2': 1, '3-4': 2, '5+': 3, varies: 1 };

export function matchModels(a: Answers, ms: M[]) {
  const range = SIZE[a.size] ?? BY_PEOPLE[a.people] ?? [40, 115], need = NEED[a.people] ?? 1, pr: string[] = a.priority ?? [];
  const cheapest = Math.min(...ms.map((m) => m.gross[0]));
  return ms.map((m) => {
    const why: string[] = [], minus: string[] = [];
    let s = 0;
    if (m.size >= range[0] && m.size <= range[1]) { s += 40; why.push(`metraż ${m.size} m² mieści się w wybranym zakresie`); }
    else { const dist = m.size < range[0] ? range[0] - m.size : m.size - range[1]; s -= dist; minus.push(m.size < range[0] ? `mniejszy niż wybrany zakres (${m.size} m²)` : `większy niż wybrany zakres (${m.size} m²)`); }
    if (m.rooms >= need) { s += 20; if (need > 1) why.push(`do ${m.rooms} pokoi, czyli wystarczy dla ${a.people === '5+' ? '5 i więcej' : a.people} osób`); }
    else { s -= 15; minus.push(`najwyżej ${m.rooms} ${m.rooms === 1 ? 'pokój' : 'pokoje'}, może być ciasno`); }
    if (pr.includes('bedrooms')) { s += m.rooms * 5; if (m.rooms >= 3) why.push('dużo osobnych pokoi'); }
    if (pr.includes('living')) s += m.size / 10;
    if (pr.includes('office')) { if (m.rooms >= need + 1) { s += 12; why.push('jeden pokój zostaje na gabinet'); } else minus.push('bez zapasowego pokoju na gabinet'); }
    if (pr.includes('budget')) { s += 15 * (cheapest / m.gross[0]); if (m.gross[0] <= cheapest * 1.05) why.push('jedna z najniższych cen w ofercie'); }
    if (pr.includes('nostairs')) { if (m.type === 'parterowy') { s += 30; why.push('wszystko na jednym poziomie, bez schodów'); } else minus.push('ma schody na piętro lub antresolę'); }
    const bf = budgetFit(a.budget_fit, m.gross[0]);
    if (bf === 'fit') { s += 20; why.push('cena w stanie Podstawowym mieści się w budżecie'); }
    else if (bf === 'gap') { s += 5; minus.push('cena jest na granicy budżetu'); }
    else if (bf === 'none') { s -= 30; minus.push('cena przekracza podany budżet'); }
    return { m, s, why, minus, bf };
  }).sort((x, y) => y.s - x.s);
}

// ---- postęp i zdarzenia: bez danych osobowych ----
/** pola, których nie zapisujemy w przeglądarce ani w zdarzeniach */
export const NO_PERSIST = ['place', 'commune', 'plotno', 'quote_price'];
export const stripPii = (a: Answers) => Object.fromEntries(Object.entries(a).filter(([k]) => !NO_PERSIST.includes(k)));
