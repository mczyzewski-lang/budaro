// Funnel Lab: ekrany wyników. Każdy zwraca HTML; kalkulatory w wyniku podpina bindCalcs().
import { annuity, heating, payback, plotFit, matchModels, budgetFit, BUDGET_MAX, BUDGET_LABEL, type Answers, type M } from './core';
import { keysNote } from '../offer-blocks';

export type Ctx = { models: M[]; pkgs: { name: string; items: string[] }[]; showHomes: { model: string; place: string; woj: string; status: string }[]; floor: string; scan: { name: string; price: number; days: number } };

const zl = (n: number) => Math.round(n).toLocaleString('pl-PL').replace(/\u00a0/g, ' ') + ' zł';
const num = (n: number, d = 0) => n.toLocaleString('pl-PL', { maximumFractionDigits: d });
const card = (inner: string, cls = '') => `<div class="rounded-2xl border border-navy/10 bg-white p-5 ${cls}">${inner}</div>`;
const h = (t: string) => `<h3 class="text-lg font-extrabold text-navy">${t}</h3>`;
const tag = (t: string, c: 'ok' | 'warn' | 'bad' | 'mute') => `<span class="inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${{ ok: 'bg-emerald-100 text-emerald-800', warn: 'bg-sun-100 text-navy', bad: 'bg-ember/10 text-ember', mute: 'bg-navy/5 text-mute' }[c]}">${t}</span>`;
const li = (items: string[], cls = 'tick') => `<ul class="mt-3 space-y-2 text-[15px] leading-snug text-ink">${items.map((i) => `<li class="${cls}">${i}</li>`).join('')}</ul>`;
const dot = (items: string[]) => `<ul class="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-snug text-ink">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const note = (t: string) => `<p class="mt-4 rounded-xl bg-sand px-4 py-3 text-sm leading-snug text-mute">${t}</p>`;
const esc = (s: string) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const pick = (a: Answers, c: Ctx) => c.models.find((m) => m.slug === a.model);
const modelRow = (m: M, right: string, sub = '') => `<div class="flex items-start gap-3 border-t border-navy/10 py-3 first:border-0"><img src="${m.img}" alt="" width="64" height="48" class="h-12 w-16 shrink-0 rounded-lg object-cover" /><div class="min-w-0 flex-1"><p class="font-extrabold text-navy">${m.name}</p><p class="text-sm text-mute">${sub || m.roomsLabel}</p><div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 [&_p]:!mt-0">${right}</div></div></div>`;
const rows = (r: [string, string][]) => `<dl class="mt-3 divide-y divide-navy/10 text-[15px]">${r.map(([k, v]) => `<div class="flex items-start justify-between gap-4 py-2.5"><dt class="text-mute">${k}</dt><dd class="text-right font-bold text-navy">${v}</dd></div>`).join('')}</dl>`;
const PKG = ['Podstawowy', 'Deweloperski', 'Deweloperski Plus'];

function homeMatch(a: Answers, c: Ctx) {
  const r = matchModels(a, c.models), top = r[0], alts = r.slice(1, 3), noneFits = a.budget_fit && a.budget_fit !== 'unknown' && r.every((x) => x.bf === 'none');
  const cheapest = [...c.models].sort((x, y) => x.gross[0] - y.gross[0])[0];
  const big = (x: (typeof r)[0], best: boolean) => card(`
    ${best ? `<p class="text-xs font-extrabold uppercase tracking-wide text-ember">Najlepiej pasuje</p>` : `<p class="text-xs font-extrabold uppercase tracking-wide text-mute">Alternatywa</p>`}
    <div class="mt-2 grid gap-4 sm:grid-cols-2"><img src="${x.m.img}" alt="${x.m.name}" class="aspect-[4/3] w-full rounded-xl object-cover" /><img src="${x.m.plan}" alt="Rzut: ${x.m.name}" class="aspect-[4/3] w-full rounded-xl bg-sand object-contain p-2" /></div>
    <div class="mt-3 flex flex-wrap items-baseline justify-between gap-2"><p class="text-xl font-extrabold text-navy">${x.m.name}</p><p class="font-extrabold text-navy">od ${zl(x.m.gross[0])} <span class="text-sm font-semibold text-mute">brutto, stan Podstawowy</span></p></div>
    <p class="text-sm text-mute">${x.m.roomsLabel}</p>
    ${x.why.length ? `<p class="mt-3 text-sm font-extrabold text-navy">Dlaczego pasuje</p>${li(x.why)}` : ''}
    ${x.minus.length ? `<p class="mt-3 text-sm font-extrabold text-navy">Kompromis</p>${dot(x.minus)}` : ''}
    <p class="mt-3 text-sm">${tag('Zgodność z działką: do weryfikacji', 'warn')} <a href="${x.m.url}" class="ml-1 font-bold text-ember underline">Zobacz dom</a></p>`, best ? 'border-2 !border-ember' : '');
  return `${noneFits ? card(`${h('Żaden projekt nie mieści się w podanym budżecie')}<p class="mt-2 text-[15px] text-ink">Najtańszy dom w ofercie to ${cheapest.name}: od ${zl(cheapest.gross[0])} brutto w stanie Podstawowym. Do budżetu „${BUDGET_LABEL[a.budget_fit]}” brakuje około ${zl(cheapest.gross[0] - BUDGET_MAX[a.budget_fit])}. Poniżej pokazujemy projekty najbliższe Twoim odpowiedziom.</p>`, '!border-ember/40 bg-ember/5') : ''}
    ${big(top, true)}${alts.map((x) => big(x, false)).join('')}
    ${note('Ceny brutto z 8% VAT, za zakres pakietu Podstawowego. Ostateczną cenę i zakres potwierdzamy w umowie.')}`;
}

function trueCost(a: Answers, c: Ctx) {
  const m = pick(a, c);
  if (!m) return card(`${h('Wybierz dom, żeby zobaczyć rozpiskę')}<p class="mt-2 text-ink">Wróć do pierwszego pytania i wskaż model.</p>`);
  const p = a.package === 'unknown' || a.package == null ? -1 : Number(a.package), ex: string[] = a.extras ?? [];
  const priced = p < 0 ? card(`${h(`${m.name}: trzy stany wykończenia`)}${rows(PKG.map((n, i) => [n, zl(m.gross[i])] as [string, string]))}<p class="mt-2 text-sm text-mute">Nie wiesz, który stan wybrać? Na rozmowie przejdziemy przez różnice.</p>`)
    : card(`<p class="text-xs font-extrabold uppercase tracking-wide text-emerald-700">Zakres potwierdzony w cenie</p><div class="mt-1 flex flex-wrap items-baseline justify-between gap-2"><p class="text-xl font-extrabold text-navy">${m.name}, ${PKG[p]}</p><p class="text-2xl font-extrabold text-navy">${zl(m.gross[p])} <span class="text-sm font-semibold text-mute">brutto</span></p></div>
      ${li(c.pkgs.slice(0, p + 1).flatMap((k) => k.items).filter((i) => !i.startsWith('Wszystko')))}`, 'border-2 !border-emerald-600/40');
  const opt = p >= 0 && p < 2 ? card(`<p class="text-xs font-extrabold uppercase tracking-wide text-navy">Opcje z ceną</p>${rows(PKG.slice(p + 1).map((n, i) => [`Przejście na ${n}`, `+ ${zl(m.gross[p + 1 + i] - m.gross[p])}`] as [string, string]))}<p class="mt-2 text-sm text-mute">${c.pkgs.slice(p + 1).map((k) => `<b>${k.name}:</b> ${k.items.filter((i) => !i.startsWith('Wszystko')).join(', ').toLowerCase()}`).join('. ')}.</p>`) : '';
  const tbd: string[] = [];
  if (ex.includes('connections') || a.utilities !== 'yes') tbd.push(`Przyłącza mediów${a.utilities === 'yes' ? '' : a.utilities === 'partial' ? ' (działka uzbrojona częściowo)' : a.utilities === 'no' ? ' (działka nieuzbrojona)' : ' (stan uzbrojenia do sprawdzenia)'}`);
  if (ex.includes('ground')) tbd.push('Prace terenowe: niwelacja, dojazd dla transportu i dźwigu');
  if (ex.includes('equipment') || p < 2) tbd.push('Wykończenie wnętrza i wyposażenie (nie jest częścią pakietów)');
  if (a.changes === 'planned') tbd.push('Zmiany w projekcie: wycena po ustaleniu zakresu');
  if (ex.includes('other')) tbd.push('Inne prace, które wskażesz na rozmowie');
  return `${priced}${opt}
    ${card(`<p class="text-xs font-extrabold uppercase tracking-wide text-ember">Do wyceny indywidualnej</p>${tbd.length ? dot(tbd) : '<p class="mt-2 text-ink">Nie wskazano dodatkowych prac.</p>'}<p class="mt-3 text-sm text-mute">Tych kwot nie podajemy bez znajomości działki. Stoją tu po to, żebyś miał je w budżecie.</p>`)}
    ${card(`<p class="text-xs font-extrabold uppercase tracking-wide text-mute">Poza umową z Budaro</p>${dot([a.plot_status === 'own' ? 'Działka: już ją masz' : 'Zakup działki', 'Opłaty zewnętrzne: przyłączeniowe, geodeta, opłaty urzędowe', 'Ogród, ogrodzenie, meble'])}`)}
    ${note('Kwoty brutto z 8% VAT, według aktualnego cennika. Cena za ustalony zakres jest zapisana w umowie.')}`;
}

function showHome(a: Answers, c: Ctx) {
  const own = c.showHomes.filter((s) => !a.model || a.model === 'any' || s.model === a.model), list = (own.length ? own : c.showHomes).slice(0, 3), m = pick(a, c);
  return `${!own.length && m ? card(`<p class="text-[15px] text-ink">Dla modelu <b>${m.name}</b> nie mamy teraz realizacji do pokazania. Poniżej inne domy, w których zobaczysz ten sam standard wykonania.</p>`, 'bg-sun-100') : ''}
    ${card(`${h('Gdzie możemy zapytać o wizytę')}${list.map((s) => { const mm = c.models.find((x) => x.slug === s.model)!; return modelRow(mm, tag('do potwierdzenia', 'warn'), `${s.place}${s.woj && !s.place.startsWith('woj.') ? `, woj. ${s.woj}` : ''} · ${s.status}`); }).join('')}`)}
    ${card(`${h('Jak to działa')}${dot(['Adresu nie publikujemy. Dostajesz go po potwierdzeniu terminu.', 'O zgodę pytamy gospodarza, dlatego odpowiedź zajmuje do kilku dni.', 'Odległości od Ciebie nie podajemy: w prototypie nie ma jeszcze źródła danych o dojeździe.', 'Jeśli termin się nie uda, wyślemy nagrania z realizacji.'])}`)}
    ${note(`Twoja okolica${a.place ? ` (${esc(a.place)})` : ''} zostaje w tej przeglądarce do momentu, gdy poprosisz o kontakt.`)}`;
}

function plotCheck(a: Answers, c: Ctx) {
  const pw = Number(a.pw), pd = Number(a.pd), given: string[] = [], check: string[] = [], limit: string[] = [];
  if (a.plot_status === 'own') given.push('Działka jest Twoją własnością'); else if (a.plot_status === 'buying') given.push('Kupujesz konkretną działkę'); else limit.push('Nie masz jeszcze konkretnej działki, więc dopasowanie jest ogólne');
  if (a.commune) given.push(`Gmina: ${esc(a.commune)}`); else check.push('Gmina, w której leży działka');
  if (a.planning_status === 'mpzp') { given.push('Jest plan miejscowy'); check.push('Zapisy planu: linie zabudowy, wysokość, kąt dachu, powierzchnia zabudowy'); }
  else if (a.planning_status === 'wz') { given.push('Masz wydane warunki zabudowy'); check.push('Parametry z decyzji WZ: wysokość, kąt dachu, szerokość elewacji frontowej'); }
  else if (a.planning_status === 'wz_pending') limit.push('Czekasz na warunki zabudowy. Wyboru domu nie da się potwierdzić przed decyzją.');
  else if (a.plot_status === 'own' || a.plot_status === 'buying') check.push('Czy działka ma plan miejscowy, czy potrzebne są warunki zabudowy');
  if (pw > 0 && pd > 0) given.push(`Wymiary: około ${num(pw, 1)} × ${num(pd, 1)} m`); else check.push('Wymiary działki i odległości od granic');
  if (a.road === 'yes') given.push('Jest dostęp do drogi'); else if (a.road === 'no') limit.push('Brak dostępu do drogi publicznej wymaga rozwiązania przed budową'); else check.push('Dostęp do drogi publicznej');
  check.push('Dojazd dla transportu modułów i dźwigu', 'Przyłącza: prąd, woda, kanalizacja');
  const fit = c.models.map((m) => ({ m, f: plotFit(pw, pd, m.w, m.d) }));
  const lab = { fits: tag('warunkowo pasuje', 'ok'), tight: tag('ciasno, do sprawdzenia', 'warn'), no: tag('raczej za duży', 'bad'), unknown: tag('brak wymiarów', 'mute') };
  if (pw > 0 && pd > 0 && fit.every((x) => x.f === 'no')) limit.push('Przy podanych wymiarach żaden dom nie mieści się z odsunięciem 3 m od granic');
  const sel = pick(a, c);
  return `${card(`<div class="grid gap-5 sm:grid-cols-3"><div><p class="text-xs font-extrabold uppercase tracking-wide text-emerald-700">Informacja podana</p>${given.length ? li(given) : '<p class="mt-2 text-mute">Brak</p>'}</div><div><p class="text-xs font-extrabold uppercase tracking-wide text-navy">Do sprawdzenia</p>${dot(check)}</div><div><p class="text-xs font-extrabold uppercase tracking-wide text-ember">Możliwe ograniczenia</p>${limit.length ? dot(limit) : '<p class="mt-2 text-mute">Na razie nie widać</p>'}</div></div>`)}
    ${card(`${h('Domy do wstępnej analizy')}<p class="mt-1 text-sm text-mute">${pw > 0 && pd > 0 ? 'Porównaliśmy obrys domu z wymiarami działki, przyjmując 4 m od każdej granicy.' : 'Bez wymiarów działki nie porównujemy obrysów.'}</p>${fit.map((x) => modelRow(x.m, lab[x.f], `obrys ${num(x.m.w, 2)} × ${num(x.m.d, 2)} m${sel && sel.slug === x.m.slug ? ' · Twój wybór' : ''}`)).join('')}`)}
    ${card(`${h(`Pełne sprawdzenie: ${c.scan.name}`)}<p class="mt-2 text-[15px] text-ink">Sprawdzamy plan miejscowy albo warunki zabudowy, usytuowanie domu i dojazd. Koszt: ${c.scan.price} zł, odliczane od ceny domu. Wynik w ${c.scan.days} dni roboczych.</p>`, 'bg-sun-100')}
    ${note('To wynik wstępny, a nie analiza techniczna. Nie zastępuje decyzji urzędu. Usytuowanie domu potwierdza projektant. Numer działki nie jest zapisywany w przeglądarce ani wysyłany do systemów reklamowych.')}`;
}

function roadmap(a: Answers, c: Ctx) {
  const km: string = a.movein_km || '', have: string[] = [], todo: string[] = [];
  (a.plot_status === 'own' ? have : todo).push(a.plot_status === 'own' ? 'Działka' : a.plot_status === 'buying' ? 'Zakup działki (w toku)' : 'Działka');
  if (a.planning_status === 'mpzp' || a.planning_status === 'wz') have.push(a.planning_status === 'mpzp' ? 'Plan miejscowy' : 'Warunki zabudowy'); else todo.push(a.planning_status === 'wz_pending' ? 'Decyzja o warunkach zabudowy (czekasz)' : 'Podstawa planistyczna: plan miejscowy albo warunki zabudowy');
  (a.project === 'yes' ? have : todo).push('Wybór projektu');
  if (a.permit === 'done') have.push('Zgłoszenie albo pozwolenie'); else todo.push(a.permit === 'progress' ? 'Zgłoszenie albo pozwolenie (w trakcie)' : 'Zgłoszenie albo pozwolenie: prowadzimy je po podpisaniu umowy');
  const steps: [string, string, string][] = [['Umowa', '2–4 tygodnie', 'Ustalamy projekt, zakres i cenę.'], ['Formalności', a.permit === 'done' ? 'masz już za sobą' : '3–6 miesięcy', 'Projekt, zgłoszenie i urząd są po naszej stronie.'], ['Produkcja i postawienie domu', '3 miesiące', 'Fundament, produkcja w hali, montaż na działce.'], ['Odbiór', 'na końcu', 'Przekazanie kluczy.']];
  const [y, mo] = km.split('-').map(Number);
  return `${km ? card(keysNote(y, mo, c.floor)) : card(`${h('Nie masz jeszcze terminu')}<p class="mt-2 text-[15px] text-ink">To w porządku. Poniżej kolejność etapów. Gdy wybierzesz miesiąc, policzymy, do kiedy podpisać umowę.</p>`)}
    ${card(`${h('Etapy po kolei')}<ol class="mt-3 space-y-3">${steps.map(([t, d, s], i) => `<li class="flex gap-3"><span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-white">${i + 1}</span><div><p class="font-extrabold text-navy">${t} <span class="font-semibold text-ember">· ${d}</span></p><p class="text-sm text-mute">${s}</p></div></li>`).join('')}</ol>`)}
    ${card(`<div class="grid gap-5 sm:grid-cols-2"><div><p class="text-xs font-extrabold uppercase tracking-wide text-emerald-700">Masz już</p>${have.length ? li(have) : '<p class="mt-2 text-mute">Jeszcze nic z listy</p>'}</div><div><p class="text-xs font-extrabold uppercase tracking-wide text-ember">Przed Tobą</p>${dot(todo)}</div></div>`)}
    ${note('Harmonogram orientacyjny. Czas formalności zależy od urzędu. Termin realizacji zapisujemy w umowie.')}`;
}

const SCOPE: Record<string, [string, string]> = {
  docs: ['Dokumentacja projektowa', 'w cenie każdego pakietu'], formal: ['Formalności w urzędzie', 'po naszej stronie, w cenie'], foundation: ['Fundament', 'płyta fundamentowa w cenie'], transport: ['Transport', 'w cenie'], assembly: ['Montaż', 'w cenie'],
  install: ['Instalacje', 'od pakietu Deweloperskiego'], finish: ['Wykończenie', 'nie jest częścią pakietów'],
  scope_desc: ['Dokładny zakres prac', 'lista w ofercie i w umowie'], indexation: ['Waloryzacja ceny', 'cena za ustalony zakres zapisana w umowie'], schedule: ['Harmonogram', 'zapisany w umowie'], warranty: ['Gwarancja', '25 lat na konstrukcję'], extra: ['Koszty dodatkowe', 'pokazane osobno jako pozycje do wyceny'],
};
const ASK: Record<string, string> = {
  docs: 'Czy projekt i jego adaptacja są w cenie?', formal: 'Kto składa zgłoszenie albo wniosek o pozwolenie i kto za to płaci?', foundation: 'Czy fundament jest w cenie? Jaki rodzaj i grubość?', transport: 'Czy transport na moją działkę jest w cenie? Co z dźwigiem?', assembly: 'Czy montaż na działce jest w cenie i ile trwa?',
  install: 'Które instalacje są w cenie: elektryczna, wodna, kanalizacyjna?', finish: 'Do jakiego stanu dom jest wykończony w tej cenie?', scope_desc: 'Czy dostanę pisemną listę wszystkiego, co obejmuje cena?', indexation: 'Czy cena może wzrosnąć po podpisaniu umowy? Na jakich zasadach?', schedule: 'Jaki jest termin i co się dzieje przy opóźnieniu?', warranty: 'Na co jest gwarancja i na jak długo?', extra: 'Jakie koszty poniosę poza tą ofertą?',
};
function quoteAudit(a: Answers, c: Ctx) {
  const all = { ...(a.scope ?? {}), ...(a.terms ?? {}) } as Record<string, string>, keys = Object.keys(SCOPE), m = pick(a, c), collecting = a.has_quote === 'collecting';
  const st = (k: string) => (collecting ? 'unknown' : all[k] ?? 'unknown');
  const yes = keys.filter((k) => st(k) === 'yes'), no = keys.filter((k) => st(k) === 'no'), unk = keys.filter((k) => st(k) === 'unknown');
  const qp = Number(a.quote_price);
  return `${collecting ? card(`<p class="text-[15px] text-ink">Nie masz jeszcze oferty, więc dostajesz pełną listę pytań. Zadaj je każdemu wykonawcy, zanim porównasz kwoty.</p>`, 'bg-sun-100')
    : card(`<div class="grid grid-cols-3 gap-2 text-center"><div class="rounded-xl bg-emerald-50 p-3"><p class="text-3xl font-extrabold text-emerald-700">${yes.length}</p><p class="text-xs font-bold text-emerald-800">podane</p></div><div class="rounded-xl bg-ember/10 p-3"><p class="text-3xl font-extrabold text-ember">${no.length}</p><p class="text-xs font-bold text-ember">brak</p></div><div class="rounded-xl bg-sun-100 p-3"><p class="text-3xl font-extrabold text-navy">${unk.length}</p><p class="text-xs font-bold text-navy">do wyjaśnienia</p></div></div>`)}
    ${card(`${h('Pozycja po pozycji')}<div class="mt-3 divide-y divide-navy/10">${keys.map((k) => `<div class="flex items-start justify-between gap-3 py-2.5 text-[15px]"><div><p class="font-bold text-navy">${SCOPE[k][0]}</p><p class="text-sm text-mute">Budaro: ${SCOPE[k][1]}</p></div>${{ yes: tag('podane', 'ok'), no: tag('brak', 'bad'), unknown: tag('do wyjaśnienia', 'warn') }[st(k) as 'yes']}</div>`).join('')}</div>`)}
    ${[...no, ...unk].length ? card(`${h('Pytania do wykonawcy')}${dot([...no, ...unk].map((k) => ASK[k]))}`) : card(`${h('Oferta wygląda na kompletną')}<p class="mt-2 text-ink">Wszystkie pozycje są opisane. Zostaje porównać szczegóły: materiały i warunki umowy.</p>`)}
    ${m ? card(`${h(`Dla porównania: ${m.name} w Budaro`)}${rows(PKG.map((n, i) => [n, zl(m.gross[i]) + ' brutto'] as [string, string]))}${qp > 0 ? `<p class="mt-2 text-sm text-mute">Cena z Twojej oferty: ${zl(qp)}. Nie mówimy, która jest lepsza, dopóki zakresy nie są takie same.</p>` : ''}`) : ''}
    ${note('To porównanie zakresu, nie ocena prawna umowy. Cena z oferty zostaje w tej przeglądarce i nie jest nigdzie wysyłana.')}`;
}

function aToZ(a: Answers, c: Ctx) {
  const st: string[] = a.stages ?? [], self = a.involve === 'self';
  const budaro = ['Dokumentacja projektowa', 'Formalności w urzędzie', 'Płyta fundamentowa', 'Konstrukcja, dach, okna, elewacja', 'Transport i montaż na działce'];
  const joint = ['Wybór wersji układu pomieszczeń', 'Wybór elewacji i stanu wykończenia', 'Usytuowanie domu na działce'];
  const you = ['Działka i jej dokumenty', 'Finansowanie', 'Decyzje w ustalonych terminach'];
  const tbd = ['Przyłącza mediów', 'Prace terenowe na działce'];
  if (st.includes('install')) budaro.push('Instalacje elektryczna i wodno-kanalizacyjna (od pakietu Deweloperskiego)'); else tbd.push('Instalacje: w pakiecie Deweloperskim albo we własnym zakresie');
  if (st.includes('finish')) tbd.push('Wykończenie wnętrza: pakiet Deweloperski Plus obejmuje wylewkę, szpachlowanie, ogrzewanie; reszta do uzgodnienia'); else you.push('Wykończenie wnętrza');
  const PAIN: Record<string, string> = { formal: 'Formalności prowadzimy za Ciebie po podpisaniu umowy.', crews: 'Nie szukasz i nie umawiasz ekip. Jest jedna umowa i jedna osoba do kontaktu.', costs: 'Cena za ustalony zakres jest zapisana w umowie. Pozycje poza zakresem widzisz od początku.', time: 'Po Twojej stronie zostają decyzje, nie codzienna koordynacja.', quality: 'Dom powstaje w hali, w powtarzalnym procesie. Konstrukcja ma 25 lat gwarancji.' };
  const col = (t: string, cls: string, items: string[]) => `<div><p class="text-xs font-extrabold uppercase tracking-wide ${cls}">${t}</p>${dot(items)}</div>`;
  return `${a.pain && PAIN[a.pain] ? card(`<p class="text-[15px] font-semibold text-navy">${PAIN[a.pain]}</p>`, 'bg-sun-100') : ''}
    ${self ? card(`<p class="text-[15px] text-ink">Chcesz koordynować budowę samodzielnie. Budaro pracuje w modelu jednego wykonawcy, więc poniższy podział pokazuje, co i tak byłoby po naszej stronie.</p>`) : ''}
    ${card(`${h('Kto za co odpowiada')}<div class="mt-3 grid gap-5 sm:grid-cols-2">${col('Budaro', 'text-emerald-700', budaro)}${col('Wspólna decyzja', 'text-navy', joint)}${col('Ty', 'text-mute', you)}${col('Do uzgodnienia', 'text-ember', tbd)}</div>`)}
    ${note('Zakres zgodny z aktualnymi pakietami. Szczegółowy podział odpowiedzialności jest w umowie. Nie obiecujemy liczby zaoszczędzonych godzin.')}`;
}

function budgetMatch(a: Answers, c: Ctx) {
  const b = a.budget_fit, need = a.rooms === 'any' || !a.rooms ? 0 : Number(a.rooms), ms = c.models.filter((m) => m.rooms >= Math.min(need, 4) || !need);
  const calc = `<div data-calc="annuity">${h('Orientacyjna rata (opcjonalnie)')}<p class="mt-1 text-sm text-mute">Liczymy wyłącznie na liczbach, które wpiszesz. Oprocentowanie weź z oferty banku. To nie jest oferta kredytu ani ocena zdolności.</p>
    <div class="mt-3 grid gap-3 sm:grid-cols-3">${[['P', 'Kwota kredytu', 'zł', 'np. 300000'], ['r', 'Oprocentowanie roczne', '%', 'z oferty banku'], ['n', 'Okres', 'lat', 'np. 25']].map(([k, l, u, p]) => `<label class="block text-sm font-bold text-navy">${l}<span class="mt-1 flex items-center rounded-xl border-2 border-navy/15 bg-white focus-within:border-ember"><input data-i="${k}" type="number" inputmode="decimal" min="0" step="any" placeholder="${p}" class="w-full min-w-0 rounded-xl px-3 py-3 text-base font-bold outline-none" /><span class="pr-3 text-sm text-mute">${u}</span></span></label>`).join('')}</div>
    <p data-out class="mt-3 text-[15px] text-mute">Wpisz trzy wartości, żeby zobaczyć ratę.</p></div>`;
  if (!b || b === 'unknown') return `${card(`${h('Bez budżetu pokazujemy pełen cennik')}<p class="mt-1 text-sm text-mute">Ceny brutto w stanie Podstawowym i Deweloperskim Plus.</p>${ms.map((m) => modelRow(m, `<p class="font-extrabold text-navy">${zl(m.gross[0])}</p><p class="text-xs text-mute">do ${zl(m.gross[2])}</p>`)).join('')}`)}${card(calc)}`;
  const max = BUDGET_MAX[b], inB: string[] = [], edge: string[] = [], out: string[] = [];
  ms.forEach((m) => {
    const fits = m.gross.map((g) => g <= max), best = fits.lastIndexOf(true);
    if (best >= 0) inB.push(modelRow(m, `${tag(`do stanu: ${PKG[best]}`, 'ok')}<p class="mt-1 text-sm font-bold text-navy">${zl(m.gross[best])}</p>`));
    else if (budgetFit(b, m.gross[0]) === 'gap') edge.push(modelRow(m, `${tag('do weryfikacji', 'warn')}<p class="mt-1 text-sm font-bold text-navy">brakuje ok. ${zl(m.gross[0] - max)}</p>`));
    else out.push(modelRow(m, `${tag('poza budżetem', 'bad')}<p class="mt-1 text-sm font-bold text-navy">brakuje ok. ${zl(m.gross[0] - max)}</p>`));
  });
  return `${card(`${h(`W budżecie ${BUDGET_LABEL[b]}`)}${inB.length ? inB.join('') : `<p class="mt-2 text-[15px] text-ink">Żaden dom${need ? ' o tej liczbie pokoi' : ''} nie mieści się w tej kwocie w stanie Podstawowym.</p>`}`, inB.length ? 'border-2 !border-emerald-600/40' : '!border-ember/40 bg-ember/5')}
    ${edge.length ? card(`${h('Na granicy budżetu')}${edge.join('')}`) : ''}${out.length ? card(`${h('Powyżej budżetu')}${out.join('')}`) : ''}
    ${card(`<p class="text-xs font-extrabold uppercase tracking-wide text-ember">Czego ta kwota nie obejmuje</p>${dot(['Przyłączy mediów i prac terenowych', 'Wykończenia wnętrza i wyposażenia', 'Zakupu działki'])}`)}
    ${card(calc)}
    ${note(`Ceny brutto z 8% VAT. Liczbę pokoi podajemy jako maksymalną dla danego domu.${a.funding_status === 'planned' ? ' Kredyt nie jest jeszcze zweryfikowany, więc budżet traktujemy jako wstępny.' : ''}`)}`;
}

const QQ: Record<string, [string, string[]]> = {
  thermal: ['Komfort cieplny', ['Jaka jest grubość i rodzaj izolacji ścian i dachu?', 'Ile szyb mają okna i jak są montowane?', 'Jaki jest współczynnik U ściany i z jakiego dokumentu pochodzi?']],
  durable: ['Trwałość', ['Jaka jest klasa drewna konstrukcyjnego i jak było suszone?', 'Jak konstrukcja jest zabezpieczona przed wilgocią?', 'Na co i na ile lat jest gwarancja?']],
  acoustic: ['Akustyka', ['Jak zbudowane są ściany działowe i strop?', 'Czy są dane o izolacyjności akustycznej przegród?']],
  cost: ['Koszty', ['Co dokładnie obejmuje cena, a co jest dodatkowo płatne?', 'Czy fundament i transport są w cenie?', 'Jakie jest zapotrzebowanie domu na ciepło?']],
  materials: ['Jakość materiałów', ['Jakich producentów są okna, pokrycie dachu i elewacja?', 'Czy materiały mają atesty i deklaracje właściwości?']],
};
function quality(a: Answers, _c: Ctx) {
  const pr: string[] = a.prio?.length ? a.prio : ['thermal', 'durable'], known: string[] = a.known ?? [];
  const params: [string, string, string][] = [['structure', 'Konstrukcja', 'drewno klasy C24; 25 lat gwarancji'], ['insulation', 'Izolacja', 'ściany 20 cm wełny mineralnej, dach 25 cm'], ['windows', 'Okna', 'trzyszybowe, ciepły montaż'], ['foundation', 'Fundament', 'płyta żelbetowa 200 mm na XPS 100 mm'], ['ventilation', 'Wentylacja', 'brak danych w tym prototypie, do potwierdzenia']];
  return `${card(`${h('Pytania, które warto zadać każdemu wykonawcy')}${pr.map((p) => `<p class="mt-4 text-sm font-extrabold uppercase tracking-wide text-ember">${QQ[p][0]}</p>${dot(QQ[p][1])}`).join('')}`)}
    ${card(`${h('Jak odpowiada na nie Budaro')}<div class="mt-3 divide-y divide-navy/10">${params.map(([k, n, v]) => `<div class="flex items-start justify-between gap-3 py-2.5 text-[15px]"><div><p class="font-bold text-navy">${n}</p><p class="text-sm text-mute">${v}</p></div>${k === 'ventilation' ? tag('brak danych', 'mute') : known.includes(k) ? tag('porównaj z ofertą', 'ok') : tag('zapytaj innych', 'warn')}</div>`).join('')}</div>`)}
    ${note('Podajemy tylko parametry potwierdzone w specyfikacji. Współczynnika U i klas akustycznych nie podajemy bez dokumentu technicznego.')}`;
}

function runningCost(a: Answers, c: Ctx) {
  const m = pick(a, c), area0 = m ? m.area : 0;
  const inp = (k: string, l: string, u: string, v: string | number, step = 'any') => `<label class="block text-sm font-bold text-navy">${l}<span class="mt-1 flex items-center rounded-xl border-2 border-navy/15 bg-white focus-within:border-ember"><input data-i="${k}" type="number" inputmode="decimal" min="0" step="${step}" value="${v ?? ''}" class="w-full min-w-0 rounded-xl px-3 py-3 text-base font-bold outline-none" /><span class="whitespace-nowrap pr-3 text-sm text-mute">${u}</span></span></label>`;
  return `${card(`<div data-calc="heating" data-mode="${a.compare || 'both'}">${h('Twoje założenia')}<p class="mt-1 text-sm text-mute">Zmieniaj liczby, wynik przelicza się od razu.</p>
      <div class="mt-3 grid gap-3 sm:grid-cols-2">${inp('area', 'Powierzchnia ogrzewana', 'm²', area0 || '')}${inp('demand', 'Zapotrzebowanie na ciepło', 'kWh/m² na rok', a.demand ?? '')}${inp('price', 'Cena energii', 'zł/kWh', a.kwh_price ?? '', '0.01')}${inp('scop', 'SCOP pompy ciepła', '', a.scop ?? '', '0.1')}${inp('outlay', 'Dopłata do pompy (opcjonalnie)', 'zł', '')}</div>
      <div data-out class="mt-4"></div></div>`)}
    ${card(`${h('Skąd wziąć te liczby')}${dot(['Zapotrzebowanie na ciepło: z charakterystyki energetycznej projektu. Dla domów Budaro nie mamy jeszcze zatwierdzonej wartości dla każdego modelu, dlatego jej nie podstawiamy.', 'Cena energii: łączna kwota za 1 kWh z Twojego rachunku, razem z dystrybucją.', 'SCOP: z karty konkretnej pompy ciepła, dla klimatu umiarkowanego.', 'Maty grzewcze liczymy ze sprawnością 100%: 1 kWh prądu daje 1 kWh ciepła.'])}`)}
    ${note(`${a.use === 'seasonal' ? 'Dom używany okresowo zużyje mniej niż wynika z rocznego zapotrzebowania. ' : ''}Kalkulator nie obejmuje ciepłej wody, innych urządzeń ani zmian cen energii. To scenariusz, nie prognoza rachunku.`)}`;
}

export const RESULT: Record<string, (a: Answers, c: Ctx) => string> = {
  'home-match': homeMatch, 'true-cost': trueCost, 'show-home': showHome, 'plot-check': plotCheck, roadmap, 'quote-audit': quoteAudit, 'a-z': aToZ, 'budget-match': budgetMatch, 'quality-check': quality, 'running-cost': runningCost,
};

/** Kalkulatory działające w wyniku: liczą lokalnie, niczego nie wysyłają. */
export function bindCalcs(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-calc]').forEach((box) => {
    const v = (k: string) => parseFloat((box.querySelector<HTMLInputElement>(`[data-i="${k}"]`)?.value || '').replace(',', '.')), out = box.querySelector<HTMLElement>('[data-out]')!;
    const run = () => {
      if (box.dataset.calc === 'annuity') {
        const r = annuity(v('P'), v('r'), v('n'));
        out.innerHTML = r ? `<span class="block rounded-xl bg-sun-100 px-4 py-3 text-navy"><b class="text-2xl font-extrabold">${zl(r.monthly)}</b> miesięcznie · łącznie ${zl(r.total)}, w tym odsetki ${zl(r.interest)}. Rata równa, bez prowizji i ubezpieczeń.</span>` : 'Wpisz trzy wartości, żeby zobaczyć ratę.';
        return;
      }
      const r = heating({ area: v('area'), demand: v('demand'), price: v('price'), scop: v('scop') }), mode = box.dataset.mode;
      if (!r) { out.innerHTML = `<p class="rounded-xl bg-sand px-4 py-3 text-[15px] text-mute"><b class="text-navy">Brak danych do wyliczenia.</b> Potrzebne są: powierzchnia, zapotrzebowanie na ciepło i cena energii.</p>`; return; }
      const col = (t: string, x: { kwh: number; cost: number }) => `<div class="rounded-xl border border-navy/10 p-4"><p class="text-sm font-extrabold uppercase tracking-wide text-mute">${t}</p><p class="mt-1 text-2xl font-extrabold text-navy">${zl(x.cost)} <span class="text-sm font-semibold text-mute">rocznie</span></p><p class="text-sm text-mute">${num(x.kwh)} kWh · około ${zl(x.cost / 12)} miesięcznie średnio</p><p class="mt-1 text-xs text-mute">Przy cenie energii ±20%: ${zl(x.cost * 0.8)} – ${zl(x.cost * 1.2)}</p></div>`;
      const pb = payback(v('outlay'), r.saving);
      out.innerHTML = `<div class="grid gap-3 sm:grid-cols-2">${mode !== 'pump' ? col('Maty grzewcze', r.mats) : ''}${mode !== 'mats' ? (r.pump ? col('Pompa ciepła', r.pump) : `<div class="rounded-xl bg-sand p-4 text-[15px] text-mute"><b class="text-navy">Pompa ciepła: brak danych.</b> Wpisz SCOP z karty urządzenia.</div>`) : ''}</div>
        ${r.pump && mode === 'both' ? `<p class="mt-3 text-[15px] text-ink">Różnica: <b>${zl(r.saving!)}</b> rocznie na korzyść ${r.saving! >= 0 ? 'pompy ciepła' : 'mat grzewczych'}. ${pb ? `Dopłata zwraca się po około <b>${num(pb, 1)} roku/lat</b> przy stałych cenach energii.` : 'Okres zwrotu policzymy, gdy wpiszesz dopłatę do pompy.'}</p>` : ''}
        <p class="mt-2 text-xs text-mute">Zapotrzebowanie na ciepło: ${num(r.q)} kWh rocznie (${num(v('area'), 1)} m² × ${num(v('demand'), 1)} kWh/m²).</p>`;
    };
    box.addEventListener('input', run); run();
  });
}
