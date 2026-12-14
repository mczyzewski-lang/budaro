// Parametry i ceny "od" ze starej strony budaro.pl (pakiet Podstawowy, netto + 8% VAT).
export type Model = {
  slug: string; name: string; size: number; type: 'pietrowy' | 'antresola' | 'parterowy';
  priceFrom: number; tagline: string; desc: string; forWhom: string;
  footprint: string; usable: string; total: string; rooms: string; height: string; roof: string;
  permit: string; images: string[];
  /** ceny netto pakietów [Podstawowy, Deweloperski, Deweloperski Plus]; brak = do uzupełnienia w cenniku */
  packagePrices: [number, number, number];
  /** liczba dostępnych wersji układu pomieszczeń */
  versions: number;
  variants?: { name: string; desc: string; usable: string; rooms: string; plans: { label: string; file: string }[] }[];
  plansPdf?: string;
  /** główna wizualizacja wideo: /video/modele/{slug}.mp4 + .jpg jako plakat */
  video?: boolean;
  /** liczba pokoi wg rzutów, pokazywana na kafelkach */
  roomsLabel: string; plans: { label: string; file: string }[]; video?: string;
};

export const models: Model[] = [
  {
    slug: 'modern-oasis-40', name: 'Modern Oasis', size: 40, type: 'antresola', priceFrom: 229635,
    tagline: 'Kompaktowy dom z antresolą',
    desc: 'Ponad 5 metrów wysokości do szczytu i duże okno na antresoli sprawiają, że 35 m² zabudowy wydaje się znacznie większe. Układ w trzech wersjach: 1-pokojowy lub 2-pokojowy z antresolą.',
    forWhom: 'Dla singla lub pary, jako dom rekreacyjny albo pod wynajem.',
    footprint: 'do 35 m²', usable: '31–32 m²', total: '40,7 m²', rooms: '1–2 + antresola', height: '5,62 m', roof: '45°',
    permit: 'do 35 m² zabudowy',
    video: true,
    roomsLabel: 'salon, opcja z pokojem',
    packagePrices: [229635, 282135, 340935], versions: 3, plansPdf: '/pdf/rzuty/budaro-modern-oasis-rzuty.pdf',
    variants: [
      { name: 'Wersja 1', desc: 'Otwarty salon z kuchnią (20,16 m²), największa przestrzeń dzienna.', usable: '31,81 m²', rooms: 'salon i antresola', plans: [{ label: 'Parter i antresola', file: 'wersje/oasis-w1' }] },
      { name: 'Wersja 2', desc: 'Wydzielona kuchnia (8,02 m²) i osobny salon (12,11 m²).', usable: '31,46 m²', rooms: 'salon, kuchnia i antresola', plans: [{ label: 'Parter i antresola', file: 'wersje/oasis-w2' }] },
      { name: 'Wersja 3', desc: 'Osobny pokój (6,26 m²) kosztem mniejszego salonu z kuchnią.', usable: '31,34 m²', rooms: '1 pokój i antresola', plans: [{ label: 'Parter i antresola', file: 'wersje/oasis-w3' }] },
    ],
    images: ['oasis-1', 'oasis-2', 'oasis-3', 'oasis-4'],
    plans: [{ label: 'Parter', file: 'modernoasis-rzut-parter' }, { label: 'Antresola', file: 'modernoasis-rzut-antresola' }],
  },
  {
    slug: 'modern-family-53', name: 'Modern Family', size: 53, type: 'pietrowy', priceFrom: 234635,
    tagline: 'Do 3 sypialni na 35 m² zabudowy',
    desc: 'Od 3 do 5 pomieszczeń na dwóch kondygnacjach. Pokoje na górze możesz przeznaczyć na pokój dziecka, gabinet albo pokój gościnny. Duże okna wpuszczają dużo światła.',
    forWhom: 'Dla pary lub małej rodziny, która potrzebuje osobnych pokoi.',
    footprint: '35 m²', usable: '45–46 m²', total: '53 m²', rooms: '3–5', height: '6,78 m', roof: '45°',
    permit: 'do 35 m² zabudowy',
    video: true,
    roomsLabel: '1–3 pokoje',
    packagePrices: [234635, 287135, 345935], versions: 3, plansPdf: '/pdf/rzuty/budaro-modern-family-rzuty.pdf',
    variants: [
      { name: 'Wersja 1', desc: 'Wydzielona kuchnia (6,81 m²), dwa pokoje na piętrze.', usable: '44,94 m²', rooms: '2 pokoje', plans: [{ label: 'Parter i piętro', file: 'wersje/family-w1' }] },
      { name: 'Wersja 2', desc: 'W pełni otwarty układ: salon z kuchnią 22,83 m² i jedna duża przestrzeń na piętrze.', usable: '46,27 m²', rooms: '1 pokój', plans: [{ label: 'Parter i piętro', file: 'wersje/family-w2' }] },
      { name: 'Wersja 3', desc: 'Pokój na parterze i dwa pokoje na piętrze, łącznie trzy pokoje.', usable: '44,90 m²', rooms: '3 pokoje', plans: [{ label: 'Parter i piętro', file: 'wersje/family-w3' }] },
    ],
    images: ['family-1', 'family-3', 'family-2', 'family-4', 'family-5'],
    plans: [{ label: 'Parter', file: 'modernfamily-rzut-parter' }, { label: 'Piętro', file: 'modernfamily-rzut-poddasze' }],
  },
  {
    slug: 'modern-harmony-59', name: 'Modern Harmony', size: 59, type: 'parterowy', priceFrom: 257900,
    tagline: 'Dom parterowy bez schodów',
    desc: 'Wszystko na jednym poziomie: otwarty salon z kuchnią i wydzielona część prywatna. Duże przeszklenie w ścianie szczytowej i szerokie drzwi tarasowe łączą wnętrze z ogrodem.',
    forWhom: 'Dla pary lub małej rodziny, także dla osób, które nie chcą schodów.',
    footprint: '70 m²', usable: '58,7 m²', total: '59 m²', rooms: '2–3', height: '4,98 m', roof: '25°',
    permit: 'do 70 m² zabudowy',
    roomsLabel: '2 pokoje',
    packagePrices: [257900, 319900, 379900], versions: 1, plansPdf: '/pdf/rzuty/budaro-harmony-59-rzut.pdf',
    images: ['harmony59-1', 'harmony59-2', 'harmony59-3', 'harmony59-4', 'harmony59-5'],
    plans: [{ label: 'Parter', file: 'modernharmony59-rzut-parter' }],
  },
  {
    slug: 'modern-heaven-63', name: 'Modern Heaven', size: 63, type: 'pietrowy', priceFrom: 229635,
    tagline: 'Otwarte piętro z ogromnym oknem',
    desc: 'Salon z aneksem na parterze (26 m²) i prawie 30 m² otwartej przestrzeni na piętrze. Panoramiczne drzwi tarasowe na dole, wielkie okno szczytowe na górze. Od 3 do 5 pomieszczeń.',
    forWhom: 'Dla osób, które lubią otwartą przestrzeń i dużo światła.',
    footprint: 'do 35 m²', usable: '41–48 m²', total: '63 m²', rooms: '3–5', height: '6,72 m', roof: '45°',
    permit: 'do 35 m² zabudowy',
    video: true,
    roomsLabel: '1–2 pokoje',
    packagePrices: [229635, 282135, 340935], versions: 5, plansPdf: '/pdf/rzuty/budaro-modern-heaven-rzuty.pdf',
    variants: [
      { name: 'Wersja 1', desc: 'Dwa pokoje na piętrze (12,09 i 8,89 m²), największa kuchnia (6,95 m²).', usable: '47,87 m²', rooms: '2 pokoje', plans: [{ label: 'Parter i piętro', file: 'wersje/heaven-w1' }] },
      { name: 'Wersja 2', desc: 'Największy salon przy pełnym piętrze (19,40 m²), garderoba i hol na górze.', usable: '48,08 m²', rooms: '2 pokoje', plans: [{ label: 'Parter i piętro', file: 'wersje/heaven-w2' }] },
      { name: 'Wersja 3', desc: 'Dodatkowe WC na piętrze, największy hol na parterze (3,44 m²).', usable: '47,79 m²', rooms: '2 pokoje', plans: [{ label: 'Parter i piętro', file: 'wersje/heaven-w3' }] },
      { name: 'Wersja 4', desc: 'Antresola zamiast piętra: największy salon (21,81 m²), najmniejszy metraż.', usable: '41,36 m²', rooms: 'salon i antresola', plans: [{ label: 'Parter i antresola', file: 'wersje/heaven-w4' }] },
      { name: 'Wersja 5', desc: 'Otwarta przestrzeń 21,36 m² na piętrze zamiast dwóch pokoi.', usable: '48,24 m²', rooms: '1 duża przestrzeń', plans: [{ label: 'Parter i piętro', file: 'wersje/heaven-w5' }] },
    ],
    images: ['heaven-1', 'heaven-4', 'heaven-3', 'heaven-2', 'heaven-5'],
    plans: [{ label: 'Parter', file: 'modernheaven-rzut-parter' }, { label: 'Piętro', file: 'modernheaven-rzut-poddasze' }],
  },
  {
    slug: 'modern-harmony-83', name: 'Modern Harmony', size: 83, type: 'pietrowy', priceFrom: 333300,
    tagline: 'Pełnowymiarowy dom dla rodziny',
    desc: 'Około 75 m² powierzchni użytkowej, trzy lub cztery pokoje. Jasna strefa dzienna z wyjściem na taras i wydzielona część nocna na piętrze. Cztery warianty układu.',
    forWhom: 'Dla rodziny 2+1 lub 2+2 jako główny dom do życia.',
    footprint: '53 m²', usable: '74–77 m²', total: '83 m²', rooms: '6–9', height: '7,4 m', roof: '45°',
    permit: 'do 70 m² zabudowy',
    video: true,
    roomsLabel: '3–4 pokoje',
    packagePrices: [333300, 410700, 483100], versions: 4, plansPdf: '/pdf/rzuty/budaro-harmony-83-rzuty.pdf',
    variants: [
      { name: 'Wersja 1', desc: 'Kuchnia otwarta na salon i pokój na parterze.', usable: '75,97 m²', rooms: '4 pokoje', plans: [{ label: 'Parter', file: 'wersje/h83-w1-parter' }, { label: 'Piętro', file: 'wersje/h83-w1-poddasze' }] },
      { name: 'Wersja 2', desc: 'Wydzielona kuchnia z jadalnią (11,74 m²) i przedsionek.', usable: '76,86 m²', rooms: '3 pokoje', plans: [{ label: 'Parter', file: 'wersje/h83-w2-parter' }, { label: 'Piętro', file: 'wersje/h83-w2-poddasze' }] },
      { name: 'Wersja 3', desc: 'Wydzielona kuchnia z jadalnią, bez pokoju na parterze.', usable: '77,02 m²', rooms: '3 pokoje', plans: [{ label: 'Parter', file: 'wersje/h83-w3-parter' }, { label: 'Piętro', file: 'wersje/h83-w3-poddasze' }] },
      { name: 'Wersja 4', desc: 'Kuchnia otwarta na salon, pokój na parterze i pomieszczenie porządkowe na piętrze.', usable: '74,06 m²', rooms: '4 pokoje', plans: [{ label: 'Parter', file: 'wersje/h83-w4-parter' }, { label: 'Piętro', file: 'wersje/h83-w4-poddasze' }] },
    ],
    images: ['harmony-1', 'harmony-2', 'harmony-3', 'harmony-4'],
    plans: [{ label: 'Parter', file: 'modernharmony83-rzut-parter' }, { label: 'Piętro', file: 'modernharmony83-rzut-pietro' }],
  },
  {
    slug: 'modern-harmony-115', name: 'Modern Harmony XL', size: 115, type: 'pietrowy', priceFrom: 400500,
    tagline: 'Największy dom na zgłoszenie',
    desc: 'Około 100 m² powierzchni użytkowej przy niespełna 70 m² zabudowy, czyli maksimum tego, co można postawić na zgłoszenie. Cztery pokoje, duże przeszklenia i szerokie drzwi tarasowe.',
    forWhom: 'Dla większej rodziny, która nie chce kompromisów w metrażu.',
    footprint: '69,85 m²', usable: '99–103 m²', total: '115 m²', rooms: '8–10', height: '7,19 m', roof: '40°',
    permit: 'do 70 m² zabudowy',
    video: true,
    roomsLabel: '4 pokoje',
    packagePrices: [400500, 483500, 566000], versions: 2, plansPdf: '/pdf/rzuty/budaro-harmony-115-rzuty.pdf',
    variants: [
      { name: 'Wersja 1', desc: 'Salon z aneksem 30,30 m², duża sypialnia na piętrze (17,72 m²), przedpokój.', usable: '102,93 m²', rooms: '4 pokoje', plans: [{ label: 'Parter', file: 'wersje/h115-w1-parter' }, { label: 'Piętro', file: 'wersje/h115-w1-poddasze' }] },
      { name: 'Wersja 2', desc: 'Spiżarnia i garderoba, trzy porównywalne pokoje na piętrze, duży wiatrołap.', usable: '98,72 m²', rooms: '4 pokoje', plans: [{ label: 'Parter', file: 'wersje/h115-w2-parter' }, { label: 'Piętro', file: 'wersje/h115-w2-poddasze' }] },
    ],
    images: ['harmony-xl-1', 'harmony-xl-2'],
    plans: [{ label: 'Parter', file: 'modernharmony115-rzut-parter' }, { label: 'Piętro', file: 'modernharmony115-rzut-poddasze' }],
  },
];

export const modelBySlug = (s: string) => models.find((m) => m.slug === s)!;
export const fullName = (m: Model) => `${m.name} ${m.size} m²`;

// Zakres pakietów zgodny z ofertą handlową (grudzień 2026).
export const packages = [
  { key: 'podstawowy', name: 'Podstawowy', short: 'Dom zamknięty z zewnątrz, ze ścianami działowymi',
    items: ['Dokumentacja projektowa i formalności', 'Fundament', 'Konstrukcja', 'Okna', 'Drzwi wejściowe', 'Dach', 'Transport', 'Elewacja (deska w cenie)', 'Ściany działowe'] },
  { key: 'deweloperski', name: 'Deweloperski', short: 'Dodatkowo instalacje i płyty wewnętrzne',
    items: ['Wszystko z pakietu Podstawowego', 'Instalacja elektryczna', 'Instalacja wodno-kanalizacyjna', 'Płyty wewnętrzne'] },
  { key: 'deweloperski-plus', name: 'Deweloperski Plus', short: 'Dodatkowo ogrzewanie, klimatyzacja, wylewka i schody',
    items: ['Wszystko z pakietu Deweloperskiego', 'Klimatyzacja', 'Maty grzewcze na parterze', 'Wylewka', 'Szpachlowanie', 'Schody (domy dwukondygnacyjne)'] },
];

export const facades = [
  { key: 'drewno', name: 'Świerk impregnowany', img: 'drewniana', desc: 'Naturalna deska, w cenie podstawowej.' },
  { key: 'blacha', name: 'Blacha na rąbek', img: 'blacha', desc: 'Nowoczesna, w kolorze wybranym przez Ciebie.' },
  { key: 'tynk', name: 'Tynk silikonowy', img: 'tynk', desc: 'Klasyczny, w standardzie biały.' },
];

/** modele najczęściej wybierane przez klientów (plakietka na kafelkach) */
export const popular = ['modern-harmony-59', 'modern-heaven-63', 'modern-harmony-83'];
