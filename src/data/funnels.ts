// Funnel Lab: 10 lejków testowych (prototyp). Teksty hero, quizów i reklam pochodzą z master promptu z 17.12.2026.
// Wszystko, czego nie potwierdza cennik ani umowa, jest oznaczone w `missing` i na stronach jako „do potwierdzenia”.

export type Opt = [value: string, label: string, hint?: string];
export type Field = { id: string; label: string; type: 'text' | 'number'; unit?: string; placeholder?: string; step?: string };
export type Step = {
  id: string; q: string; hint?: string;
  /** single: jedna odpowiedź; multi: kilka (max); tri: lista pozycji tak/nie/nie wiem; fields: pola opcjonalne; model: lista domów z katalogu */
  kind: 'single' | 'multi' | 'tri' | 'fields' | 'model';
  opts?: Opt[]; max?: number; items?: Opt[]; fields?: Field[]; optional?: boolean;
  /** pokaż tylko, gdy wcześniejsza odpowiedź ma jedną z wartości */
  when?: [id: string, values: string[]];
};
export type Ad = { name: string; format: string; hook: string; primary: string; headline: string; cta: string; visual: string; stage: string };
export type Funnel = {
  n: number; id: string; slug: string; name: string; kind: string; goal: string;
  heroA: string; heroB: string; sub: string; cta: string; secondary?: string; heroNote: string;
  steps3: [string, string][];
  preview: { title: string; rows: [string, string][] };
  points: { title: string; items: string[] };
  objection: { title: string; items: string[] };
  faq: { q: string; a: string }[];
  /** pytania własne lejka; id z CORE (plot_status itd.) wstawia pytanie wspólne w tym miejscu */
  quiz: (Step | string)[];
  result: { title: string; ctaHot: string; ctaEarly: string; thanks: string };
  ads: { a: Ad; b: Ad; reels: { name: string; length: string; shots: [string, string][]; overlay: string }; retarget: Ad };
  test: { hypothesis: string; event: string };
};

// ---- D. wspólny rdzeń kwalifikacji ----
export const CORE: Record<string, Step> = {
  plot_status: { id: 'plot_status', kind: 'single', q: 'Na jakim etapie jest działka?', opts: [['own', 'Mam własną działkę'], ['buying', 'Kupuję konkretną działkę'], ['searching', 'Dopiero szukam działki'], ['none', 'Jeszcze nie planuję zakupu']] },
  planning_status: { id: 'planning_status', kind: 'single', q: 'Czy działka ma podstawę planistyczną?', hint: 'Plan miejscowy albo warunki zabudowy nie oznaczają jeszcze, że konkretny dom jest z nimi zgodny. To sprawdzamy osobno.', when: ['plot_status', ['own', 'buying']],
    opts: [['mpzp', 'Jest plan miejscowy (MPZP)'], ['wz', 'Mam wydane warunki zabudowy (WZ)'], ['wz_pending', 'Czekam na warunki zabudowy'], ['unknown', 'Nie wiem']] },
  budget_fit: { id: 'budget_fit', kind: 'single', q: 'Jaki budżet na dom rozważasz, bez zakupu działki?', hint: 'Kwoty brutto. Służą tylko do dobrania projektów.',
    opts: [['lt300', 'Poniżej 300 tys. zł'], ['300', '300–399 tys. zł'], ['400', '400–499 tys. zł'], ['500', '500–600 tys. zł'], ['gt600', 'Powyżej 600 tys. zł'], ['unknown', 'Nie wiem']] },
  funding_status: { id: 'funding_status', kind: 'single', q: 'Jak planujesz sfinansować dom?',
    opts: [['cash', 'Środki mam zabezpieczone'], ['preapproved', 'Kredyt wstępnie potwierdzony w banku'], ['planned', 'Kredyt planowany, jeszcze bez weryfikacji'], ['conditional', 'Sprzedaż nieruchomości albo inny warunek'], ['unknown', 'Nie wiem']] },
  decision_timing: { id: 'decision_timing', kind: 'single', q: 'Kiedy chcesz wybrać wykonawcę?',
    opts: [['0-3', 'W ciągu 3 miesięcy'], ['4-6', 'Za 4–6 miesięcy'], ['7-12', 'Za 7–12 miesięcy'], ['later', 'Później'], ['unknown', 'Nie wiem']] },
};
export const CORE_IDS = Object.keys(CORE);

const MODEL: Step = { id: 'model', kind: 'model', q: 'Który dom albo metraż Cię interesuje?' };
const learn = 'Dowiedz się więcej';

export const funnels: Funnel[] = [
  {
    n: 1, id: 'home-match', slug: 'dobierz-dom', name: 'Home Match: znajdź swój idealny dom', kind: 'pierwszy krok', goal: 'szeroki prospecting z kwalifikacją',
    heroA: 'Który dom będzie idealny dla Ciebie?', heroB: '6 projektów domów. Znajdź ten, który pasuje do Twoich planów i budżetu.',
    sub: 'Odpowiedz na kilka pytań. Dopasujemy projekty Budaro do potrzeb, budżetu i etapu inwestycji — od około 40 do 115 m².',
    cta: 'Dobierz swój dom', secondary: 'Zobacz, jak działa dopasowanie', heroNote: 'Bezpłatnie, bez podawania danych do wyniku wstępnego.',
    steps3: [['Odpowiadasz na pytania', 'Przeznaczenie, liczba osób, metraż i to, co dla Ciebie najważniejsze.'], ['Dostajesz rekomendację', 'Najlepiej pasujący projekt i 1–2 alternatywy z rzutem i ceną orientacyjną.'], ['Rozmawiamy o działce', 'Sprawdzamy, czy wybrany dom pasuje do Twojej działki.']],
    preview: { title: 'Przykładowa karta rekomendacji', rows: [['Projekt', 'najlepiej pasujący dom z katalogu'], ['Dlaczego', 'metraż, liczba pokoi, Twoje priorytety'], ['Kompromis', 'co tracisz, wybierając mniejszy lub większy'], ['Działka', 'zgodność do weryfikacji']] },
    points: { title: 'Jak dopasowujemy dom', items: ['Najpierw metraż i liczba pokoi, których potrzebujesz', 'Potem Twoje priorytety: sypialnie, salon, gabinet, budżet', 'Na końcu budżet i ograniczenia działki', 'Jeśli nic nie pasuje, mówimy dlaczego, zamiast wciskać „zwycięzcę”'] },
    objection: { title: 'Co możesz zmienić w projekcie', items: ['Układ ścian działowych ustalamy na etapie projektu', 'Każdy dom ma od 1 do 5 gotowych wersji układu', 'Trzy stany wykończenia: Podstawowy, Deweloperski, Deweloperski Plus', 'Zgodność z planem miejscowym lub warunkami zabudowy sprawdzamy przed umową'] },
    faq: [
      { q: 'Czy mogę zmienić układ pomieszczeń?', a: 'Tak. Każdy projekt ma gotowe wersje układu, a zmiany ścian działowych ustalamy na etapie projektu, zanim ruszy produkcja.' },
      { q: 'Czy cena z rekomendacji jest ostateczna?', a: 'Nie. To cena orientacyjna dla wybranego stanu wykończenia. Ostateczną cenę za ustalony zakres zapisujemy w umowie.' },
      { q: 'Skąd wiem, że dom zmieści się na mojej działce?', a: 'Rekomendacja tego nie rozstrzyga. Zgodność z planem miejscowym albo warunkami zabudowy sprawdzamy osobno, przed podpisaniem umowy.' },
    ],
    quiz: [
      { id: 'purpose', kind: 'single', q: 'Do czego ma służyć dom?', opts: [['live', 'Do stałego mieszkania'], ['weekend', 'Weekendowy'], ['invest', 'Inwestycyjny, na wynajem'], ['other', 'Inne']] },
      { id: 'people', kind: 'single', q: 'Ile osób będzie w nim mieszkało?', opts: [['1-2', '1–2 osoby'], ['3-4', '3–4 osoby'], ['5+', '5 lub więcej'], ['varies', 'Zmiennie']] },
      { id: 'size', kind: 'single', q: 'Jaki metraż rozważasz?', opts: [['40-60', '40–60 m²'], ['61-80', '61–80 m²'], ['81-100', '81–100 m²'], ['101-115', '101–115 m²'], ['help', 'Pomóż mi wybrać']] },
      { id: 'priority', kind: 'multi', max: 2, q: 'Co jest dla Ciebie najważniejsze?', hint: 'Wybierz maksymalnie dwie rzeczy.', opts: [['bedrooms', 'Liczba sypialni'], ['living', 'Duży salon'], ['office', 'Dodatkowy gabinet'], ['budget', 'Niski budżet'], ['nostairs', 'Dostępność, bez schodów']] },
      'budget_fit',
    ],
    result: { title: 'Projekty dopasowane do Twoich odpowiedzi', ctaHot: 'Omów dopasowanie domu do działki', ctaEarly: 'Zapisz listę projektów', thanks: 'Opiekun Budowy przygotuje rozmowę o projekcie, działce, zakresie i budżecie.' },
    ads: {
      a: { name: 'HM_prosp_A_karuzela_4x5', format: '4:5 karuzela', stage: 'prospecting', hook: 'Nie każdy dom pasuje do każdego stylu życia.', primary: 'Mały dom, przestronny salon, dodatkowa sypialnia? Porównaj projekty Budaro i sprawdź, który najlepiej odpowiada Twoim planom. Bezpłatne dopasowanie, orientacyjny budżet i jasne kolejne kroki.', headline: 'Dobierz swój dom', cta: learn, visual: 'Trzy realne elewacje i rzuty.' },
      b: { name: 'HM_prosp_B_1x1', format: '1:1', stage: 'prospecting', hook: '40, 80 czy ponad 100 m²?', primary: 'Zamiast przeglądać dziesiątki katalogów, zacznij od potrzeb i budżetu. Zobacz, które projekty Budaro warto rozważyć.', headline: 'Znajdź odpowiedni projekt', cta: learn, visual: 'Dwa różne domy i karta dopasowania.' },
      reels: { name: 'HM_reels_25s', length: '25 s', overlay: 'Który pasuje do Twojego życia?', shots: [['0–3 s', 'Szybkie cięcia trzech domów, overlay „Który pasuje do Twojego życia?”'], ['3–12 s', 'Głos: „Liczba pokoi, metraż, działka i budżet — to od nich powinien zacząć się wybór domu.”'], ['12–20 s', 'Nagranie quizu.'], ['20–25 s', '„Sprawdź dopasowane projekty Budaro.”']] },
      retarget: { name: 'HM_retarget', format: '4:5', stage: 'retargeting', hook: 'Wybór projektu to dopiero początek.', primary: 'Wybór projektu to dopiero początek. Sprawdź również, jak pasuje do działki i planowanego budżetu.', headline: 'Porozmawiaj o swoim projekcie', cta: learn, visual: 'Karta rekomendacji na tle domu.' },
    },
    test: { hypothesis: 'Konkretne dopasowanie i widoczne ramy cenowe zwiększą liczbę kwalifikowanych konsultacji na 100 sesji.', event: 'appointment_requested' },
  },
  {
    n: 2, id: 'true-cost', slug: 'koszt-domu', name: 'True Cost: całkowity koszt domu', kind: 'ujawnienie problemu', goal: 'budżet i porównanie pełnego zakresu',
    heroA: 'Ile naprawdę będzie kosztował Twój dom?', heroB: 'Cena domu to nie zawsze koszt całej budowy. Sprawdź swój budżet.',
    sub: 'Poznaj orientacyjny koszt inwestycji, zakres prac i pozycje, które mogą wymagać osobnego budżetu.',
    cta: 'Oblicz koszt mojego domu', heroNote: 'Kalkulacja orientacyjna. Pokazujemy osobno to, co wycenione, i to, czego jeszcze nie znamy.',
    steps3: [['Wybierasz dom i stan', 'Model albo metraż oraz stan wykończenia z aktualnej oferty.'], ['Opisujesz działkę', 'Uzbrojenie i prace, które mogą być potrzebne dodatkowo.'], ['Dostajesz rozpiskę', 'Co jest w cenie, co jest opcją, a co trzeba wycenić osobno.']],
    preview: { title: 'Przykładowa rozpiska', rows: [['Zakres potwierdzony', 'cena pakietu dla wybranego domu'], ['Opcje', 'elementy do dodania, z ceną albo do wyceny'], ['Do wyceny', 'przyłącza, prace terenowe, wyposażenie'], ['Poza umową', 'działka, opłaty zewnętrzne']] },
    points: { title: 'Cena katalogowa a koszt inwestycji', items: ['Cena pakietu obejmuje ściśle opisany zakres', 'Przyłącza i prace na działce zależą od działki i wyceniamy je osobno', 'Wykończenie wnętrza nie jest częścią pakietów', 'Zakup działki to osobny budżet'] },
    objection: { title: 'Jak działa stała cena', items: ['Cena za ustalony zakres jest zapisana w umowie', 'W cenie pakietu są fundament i transport', 'Zmiany zakresu po podpisaniu wyceniamy osobno', 'Stawka VAT dla domu mieszkalnego z montażem to 8%'] },
    faq: [
      { q: 'Czy fundament jest w cenie?', a: 'Tak. Płyta fundamentowa jest w każdym pakiecie, także w Podstawowym.' },
      { q: 'Czy transport jest w cenie?', a: 'Tak. Transport na terenie Polski jest ujęty w wycenie, którą dostajesz przed podpisaniem umowy.' },
      { q: 'Ile kosztują przyłącza?', a: 'Tego nie da się podać bez znajomości działki. Dlatego w rozpisce stoją jako pozycja „do wyceny”, a nie zgadnięta kwota.' },
      { q: 'Jaki VAT?', a: 'Dla domu mieszkalnego budowanego z montażem stosujemy 8% VAT. Kwoty w kalkulatorze są brutto.' },
    ],
    quiz: [
      MODEL,
      { id: 'package', kind: 'single', q: 'Jaki stan docelowy Cię interesuje?', opts: [['0', 'Podstawowy', 'Dom zamknięty z zewnątrz, ze ścianami działowymi'], ['1', 'Deweloperski', 'Dodatkowo instalacje i płyty wewnętrzne'], ['2', 'Deweloperski Plus', 'Dodatkowo ogrzewanie, klimatyzacja, wylewka, schody'], ['unknown', 'Nie wiem']] },
      'plot_status',
      { id: 'utilities', kind: 'single', q: 'Czy działka jest uzbrojona?', when: ['plot_status', ['own', 'buying']], opts: [['yes', 'Tak, media są na działce'], ['partial', 'Częściowo'], ['no', 'Nie'], ['unknown', 'Nie wiem']] },
      { id: 'extras', kind: 'multi', max: 4, q: 'Jakie dodatkowe prace mogą być potrzebne?', opts: [['connections', 'Przyłącza mediów'], ['ground', 'Prace terenowe'], ['equipment', 'Wyposażenie i wykończenie wnętrza'], ['other', 'Inne'], ['unknown', 'Nie wiem']] },
      { id: 'changes', kind: 'single', q: 'Planujesz zmiany w projekcie?', opts: [['none', 'Nie, biorę gotowy układ'], ['planned', 'Tak, planuję zmiany'], ['unknown', 'Nie wiem']] },
    ],
    result: { title: 'Rozpiska kosztów Twojego domu', ctaHot: 'Zweryfikuj budżet z doradcą', ctaEarly: 'Zapisz rozpiskę kosztów', thanks: 'Na rozmowie przejdziemy przez pozycje „do wyceny” i potwierdzimy zakres.' },
    ads: {
      a: { name: 'TC_prosp_A_4x5', format: '4:5', stage: 'prospecting', hook: 'Co jeszcze trzeba doliczyć do ceny domu?', primary: 'Fundamenty, transport, dokumentacja, instalacje i zakres wykończenia. To, co wliczono w ofertę, ma znaczenie. Sprawdź orientacyjny budżet budowy z Budaro i zobacz, o co warto zapytać przed podpisaniem umowy.', headline: 'Oblicz całkowity koszt budowy', cta: learn, visual: 'Dom + lista kosztów.' },
      b: { name: 'TC_prosp_B_1x1', format: '1:1', stage: 'prospecting', hook: 'Porównuj koszt całego domu, nie tylko cenę za m².', primary: 'Kalkulator Budaro porządkuje zakres inwestycji i pokazuje pozycje wymagające dodatkowej wyceny. Zacznij od liczby, którą da się zaplanować.', headline: 'Sprawdź budżet inwestycji', cta: learn, visual: 'Karta kalkulacji z pozycjami.' },
      reels: { name: 'TC_reels_30s', length: '30 s', overlay: 'Cena domu ≠ pełny koszt inwestycji', shots: [['0–4 s', 'Kartka „Cena domu ≠ pełny koszt inwestycji”.'], ['4–16 s', 'Doradca wymienia dokumentację, fundament, transport i standard.'], ['16–24 s', 'Ekran kalkulatora.'], ['24–30 s', '„Sprawdź, co zawiera Twój budżet, zanim wybierzesz wykonawcę.”']] },
      retarget: { name: 'TC_retarget', format: '4:5', stage: 'retargeting', hook: 'Masz już orientacyjny budżet?', primary: 'Masz już orientacyjny budżet? Zweryfikuj zakres i elementy dodatkowe, zanim podejmiesz decyzję.', headline: 'Porozmawiaj o kosztach', cta: learn, visual: 'Rozpiska kosztów z zaznaczonymi pozycjami.' },
    },
    test: { hypothesis: 'Jawna cena i rozpiska ograniczą niedopasowane budżety, nawet przy wyższym koszcie leada.', event: 'lead_qualified' },
  },
  {
    n: 3, id: 'show-home', slug: 'zobacz-dom', name: 'Show Home: odwiedź dom Budaro', kind: 'próbka produktu', goal: 'dowód produktu i silna intencja',
    heroA: 'Zanim zbudujesz swój dom, wejdź do domu, który już zbudowaliśmy.', heroB: 'Nie musisz wierzyć wizualizacjom. Zobacz dom Budaro na żywo.',
    sub: 'Zobacz przestrzeń, jakość wykonania i rozwiązania, z których korzystają prawdziwi klienci Budaro. Wizyty po indywidualnym potwierdzeniu.',
    cta: 'Sprawdź możliwość wizyty', heroNote: 'Nie publikujemy adresów. Termin potwierdzamy z gospodarzem.',
    steps3: [['Podajesz region', 'Miejscowość albo kod pocztowy i dojazd, który akceptujesz.'], ['Pokazujemy możliwe miejsca', 'Do trzech realizacji na poziomie miejscowości, z modelem domu.'], ['Potwierdzamy z gospodarzem', 'Wizyta jest umówiona dopiero po zgodzie właściciela.']],
    preview: { title: 'Przykładowy wynik', rows: [['Lokalizacja', 'miejscowość lub region, bez adresu'], ['Model', 'który dom zobaczysz'], ['Dostępność', 'do potwierdzenia z gospodarzem'], ['Alternatywa', 'wideo z realizacji']] },
    points: { title: 'Czego dowiesz się na wizycie', items: ['Jak duża jest przestrzeń w rzeczywistości, a nie na rzucie', 'Jak wygląda jakość wykonania i detale', 'Jak mieszka się w domu modułowym przez cały rok', 'Które rozwiązania warto wziąć do swojego projektu'] },
    objection: { title: 'Zasady wizyt', items: ['To prywatne domy naszych klientów, więc liczbę wizyt ograniczamy', 'Adres dostajesz dopiero po potwierdzeniu terminu', 'Jeśli w Twoim regionie nie ma dostępnej realizacji, proponujemy wideo', 'Nie pokazujemy domów w budowie jako gotowych'] },
    faq: [
      { q: 'Czy wizyta jest płatna?', a: 'Nie.' },
      { q: 'Dlaczego nie mogę od razu wybrać terminu?', a: 'Bo dom należy do naszego klienta. Najpierw pytamy gospodarza, potem potwierdzamy termin z Tobą.' },
      { q: 'A jeśli nie ma realizacji blisko mnie?', a: 'Wyślemy nagrania z realizacji i opinie wideo klientów, a wizytę zaproponujemy w najbliższym możliwym miejscu.' },
    ],
    quiz: [
      { id: 'where', kind: 'fields', q: 'Skąd będziesz jechać?', hint: 'Wystarczy miejscowość albo kod pocztowy. Dokładnego adresu nie potrzebujemy.', fields: [{ id: 'place', label: 'Miejscowość lub kod pocztowy', type: 'text', placeholder: 'np. Poznań albo 62-020' }] },
      { id: 'travel', kind: 'single', q: 'Jaki dojazd akceptujesz?', opts: [['50', 'Do 50 km'], ['100', 'Do 100 km'], ['200', 'Do 200 km'], ['far', 'Dalej też pojadę']] },
      MODEL,
      { id: 'check', kind: 'multi', max: 4, q: 'Co chcesz sprawdzić na miejscu?', opts: [['space', 'Przestrzeń'], ['tech', 'Technologię'], ['standard', 'Standard wykonania'], ['owners', 'Doświadczenia mieszkańców']] },
      { id: 'when', kind: 'single', q: 'Kiedy wolisz przyjechać?', opts: [['week', 'W tygodniu'], ['weekend', 'W weekend'], ['any', 'Bez różnicy']] },
    ],
    result: { title: 'Realizacje, które możemy pokazać', ctaHot: 'Poproś o potwierdzenie wizyty', ctaEarly: 'Wyślij mi nagrania z realizacji', thanks: 'Sprawdzimy dostępność gospodarza i skontaktujemy się zgodnie z wybraną formą.' },
    ads: {
      a: { name: 'SH_prosp_A_9x16', format: '9:16', stage: 'prospecting', hook: 'Tak wygląda dom Budaro, kiedy już się w nim mieszka.', primary: 'Zobacz prawdziwe realizacje — przestrzeń, materiały i detale. Sprawdź, czy w wybranym regionie można umówić wizytę w domu Budaro.', headline: 'Zobacz gotowy dom na żywo', cta: learn, visual: 'Prawdziwy walkthrough, za zgodą właściciela.' },
      b: { name: 'SH_prosp_B_4x5_lokalna', format: '4:5 lokalna', stage: 'prospecting', hook: 'Domów nie powinno kupować się wyłącznie na podstawie renderów.', primary: 'Chcesz poznać standard wykonania? Sprawdź możliwość wizyty w realizacji Budaro w wybranym regionie. Terminy po indywidualnym uzgodnieniu.', headline: 'Sprawdź wizyty w regionie', cta: learn, visual: 'Wersja lokalna tylko przy potwierdzonym gospodarzu.' },
      reels: { name: 'SH_reels_30s', length: '30 s', overlay: 'Zobacz dom na żywo', shots: [['0–3 s', 'Otwarcie drzwi prawdziwego domu.'], ['3–15 s', 'Salon, okna, detale, podpis modelu.'], ['15–24 s', 'Doradca: „Możesz zobaczyć, jak wygląda przestrzeń, zanim zdecydujesz o projekcie.”'], ['24–30 s', 'Mapa regionów i CTA. Nie inscenizuj wypowiedzi właściciela.']] },
      retarget: { name: 'SH_retarget', format: '4:5', stage: 'retargeting', hook: 'Projekt na ekranie to jedno. Przestrzeń na żywo to drugie.', primary: 'Projekt na ekranie to jedno. Przestrzeń na żywo to drugie. Sprawdź możliwość odwiedzenia realizacji Budaro.', headline: 'Poproś o termin wizyty', cta: learn, visual: 'Wnętrze prawdziwej realizacji.' },
    },
    test: { hypothesis: 'Wysoki udział kwalifikowanych spotkań i umów, ale ograniczona skala ze względu na dostępność gospodarzy.', event: 'appointment_requested' },
  },
  {
    n: 4, id: 'plot-check', slug: 'sprawdz-dzialke', name: 'Plot Check: analiza działki', kind: 'pierwszy krok', goal: 'osoby z konkretną działką',
    heroA: 'Masz działkę? Sprawdź, jaki dom możesz na niej wybudować.', heroB: 'Zanim wybierzesz projekt, sprawdź możliwości swojej działki.',
    sub: 'Uporządkuj informacje o MPZP lub WZ i zobacz, które projekty Budaro warto skierować do wstępnej analizy.',
    cta: 'Sprawdź możliwości działki', heroNote: 'Wynik wstępny, nie analiza techniczna. Nie zastępuje decyzji urzędu.',
    steps3: [['Opisujesz działkę', 'Gmina, podstawa planistyczna i przybliżone wymiary.'], ['Widzisz, co już wiemy', 'Lista: informacja podana, do sprawdzenia, możliwe ograniczenia.'], ['Wybieramy domy do analizy', 'Projekty, które warto sprawdzić pod Twoją działkę.']],
    preview: { title: 'Przykładowa checklista', rows: [['Podane', 'własność, gmina, wymiary'], ['Do sprawdzenia', 'linie zabudowy, wysokość, kąt dachu'], ['Możliwe ograniczenie', 'wąski front działki'], ['Domy do analizy', 'warunkowo, po wymiarach']] },
    points: { title: 'Co sprawdzamy na działce', items: ['Wymiary i odsunięcia od granic', 'Zapisy planu miejscowego albo warunków zabudowy', 'Dostęp do drogi i przyłącza', 'Dojazd dla transportu i dźwigu przy montażu'] },
    objection: { title: 'Czego ten wynik nie obiecuje', items: ['Nie jest decyzją urzędu ani pozwoleniem', 'Nie potwierdza zgodności konkretnego projektu', 'Ostateczne usytuowanie domu wymaga specjalisty', 'Pełne sprawdzenie robimy w płatnym Skanie Działki'] },
    faq: [
      { q: 'Po co numer działki?', a: 'Pozwala odszukać plan miejscowy i granice. Jest opcjonalny i nie trafia do systemów reklamowych.' },
      { q: 'Nie znam wymiarów działki. Co wtedy?', a: 'Zaznacz „nie wiem”. Wtedy listę domów pokażemy bez wstępnego dopasowania do wymiarów.' },
      { q: 'Czy analiza jest bezpłatna?', a: 'Wynik wstępny w quizie tak. Pełne sprawdzenie, czyli Skan Działki, kosztuje 300 zł i jest odliczane od ceny domu.' },
    ],
    quiz: [
      'plot_status',
      { id: 'commune', kind: 'fields', q: 'W jakiej gminie jest działka?', hint: 'Numer działki jest opcjonalny. Służy tylko do odszukania planu miejscowego.', fields: [{ id: 'commune', label: 'Gmina lub miejscowość', type: 'text', placeholder: 'np. Kórnik' }, { id: 'plotno', label: 'Numer działki (opcjonalnie)', type: 'text', placeholder: 'np. 123/4' }] },
      'planning_status',
      { id: 'dims', kind: 'fields', optional: true, q: 'Jakie są przybliżone wymiary działki?', hint: 'Jeśli nie znasz, zostaw puste.', fields: [{ id: 'pw', label: 'Szerokość frontu', type: 'number', unit: 'm', placeholder: 'np. 18' }, { id: 'pd', label: 'Głębokość', type: 'number', unit: 'm', placeholder: 'np. 35' }] },
      { id: 'road', kind: 'single', q: 'Czy działka ma dostęp do drogi?', opts: [['yes', 'Tak'], ['no', 'Nie'], ['unknown', 'Nie wiem']] },
      MODEL,
    ],
    result: { title: 'Wstępny obraz Twojej działki', ctaHot: 'Zapytaj o analizę działki', ctaEarly: 'Zapisz checklistę działki', thanks: 'Opiekun Budowy wróci z informacją, co da się ustalić od razu, a co wymaga Skanu Działki.' },
    ads: {
      a: { name: 'PC_prosp_A_4x5', format: '4:5', stage: 'prospecting', hook: 'Nie każdy projekt pasuje do każdej działki.', primary: 'MPZP, WZ, wymiary, dojazd — te informacje mogą wpłynąć na wybór domu. Sprawdź, co warto zweryfikować, zanim wybierzesz projekt Budaro.', headline: 'Sprawdź możliwości działki', cta: learn, visual: 'Plan zagospodarowania z neutralnymi danymi.' },
      b: { name: 'PC_prosp_B_1x1', format: '1:1', stage: 'prospecting', hook: 'Od działki do projektu, nie odwrotnie.', primary: 'Wstępnie uporządkuj informacje o działce i zobacz kolejne kroki do dopasowania domu. Ostateczne rozwiązanie wymaga weryfikacji technicznej.', headline: 'Dobierz dom do działki', cta: learn, visual: 'Rzut domu na obrysie działki.' },
      reels: { name: 'PC_reels_25s', length: '25 s', overlay: 'Czy ten dom tu zmieści się zgodnie z przepisami?', shots: [['0–4 s', 'Działka + overlay „Czy ten dom tu zmieści się zgodnie z przepisami?”'], ['4–15 s', 'Specjalista pokazuje trzy dane: wymiary, MPZP/WZ, dojazd.'], ['15–21 s', 'Quiz.'], ['21–25 s', 'CTA „Zacznij od analizy działki”.']] },
      retarget: { name: 'PC_retarget', format: '4:5', stage: 'retargeting', hook: 'Masz już dokumenty dotyczące działki?', primary: 'Masz już dokumenty dotyczące działki? Uporządkujmy informacje i omówmy, które projekty warto sprawdzić.', headline: 'Umów rozmowę o działce', cta: learn, visual: 'Checklista działki.' },
    },
    test: { hypothesis: 'Mniej leadów, ale wyższy udział działek gotowych do analizy i niższy koszt wartościowego spotkania.', event: 'lead_qualified' },
  },
  {
    n: 5, id: 'roadmap', slug: 'harmonogram-budowy', name: 'Move-in Roadmap: harmonogram budowy', kind: 'pierwszy krok', goal: 'intencja czasowa',
    heroA: 'Kiedy możesz zamieszkać w swoim domu?', heroB: 'Od działki do kluczy. Zobacz swój plan budowy.',
    sub: 'Sprawdź etapy, zależności i formalności, które wpływają na termin realizacji domu.',
    cta: 'Ułóż mój harmonogram', heroNote: 'Harmonogram orientacyjny. Terminy potwierdzamy w umowie.',
    steps3: [['Podajesz termin', 'Kiedy chcesz zamieszkać, jeśli już wiesz.'], ['Opisujesz, co masz', 'Działka, dokumenty, projekt, formalności.'], ['Widzisz plan', 'Etapy po kolei i miesiąc, do którego warto podpisać umowę.']],
    preview: { title: 'Przykładowa oś czasu', rows: [['Umowa', '2–4 tygodnie'], ['Formalności', '3–6 miesięcy, po naszej stronie'], ['Produkcja i postawienie', '3 miesiące'], ['Wniosek', 'do kiedy podpisać, żeby mieć pewność']] },
    points: { title: 'Co wpływa na termin', items: ['Formalności w urzędzie trwają dłużej niż sama budowa', 'Stan dokumentów działki: plan miejscowy albo warunki zabudowy', 'Wolne terminy produkcji', 'Przygotowanie działki do montażu'] },
    objection: { title: 'Montaż to nie cały proces', items: ['Postawienie domu na działce trwa kilka dni', 'Produkcja w hali jest niezależna od pogody', 'Najdłuższy etap to projekt, zgłoszenie i urząd', 'Dlatego dom na lato zamawia się kilka miesięcy wcześniej'] },
    faq: [
      { q: 'Kiedy najwcześniej mogę odebrać klucze?', a: 'To zależy od formalności i terminów produkcji. Harmonogram pokaże miesiąc, który jest pewny przy umowie podpisanej teraz, i ten, na który jest szansa.' },
      { q: 'Kto załatwia formalności?', a: 'My, po podpisaniu umowy: projekt, zgłoszenie i urząd są po naszej stronie.' },
      { q: 'Czy termin jest gwarantowany?', a: 'Termin i karę umowną za opóźnienie zapisujemy w umowie. Harmonogram z quizu jest orientacyjny.' },
    ],
    quiz: [
      { id: 'movein', kind: 'single', q: 'Kiedy chcesz zamieszkać?', opts: [] },
      'plot_status', 'planning_status',
      { id: 'project', kind: 'single', q: 'Czy masz już wybrany projekt?', opts: [['yes', 'Tak, wiem, który dom'], ['no', 'Jeszcze nie']] },
      { id: 'permit', kind: 'single', q: 'Na jakim etapie jest zgłoszenie albo pozwolenie?', opts: [['done', 'Mam uzyskane'], ['progress', 'W trakcie'], ['no', 'Jeszcze nie zaczęte'], ['unknown', 'Nie wiem']] },
      { id: 'blocker', kind: 'single', optional: true, q: 'Co dziś najbardziej blokuje start?', opts: [['plot', 'Działka'], ['docs', 'Dokumenty'], ['money', 'Finansowanie'], ['choice', 'Wybór wykonawcy'], ['nothing', 'Nic, mogę zaczynać']] },
    ],
    result: { title: 'Twój plan od dziś do kluczy', ctaHot: 'Zweryfikuj mój plan budowy', ctaEarly: 'Zapisz mój harmonogram', thanks: 'Na rozmowie potwierdzimy terminy produkcji i to, co da się przyspieszyć.' },
    ads: {
      a: { name: 'RM_prosp_A_4x5', format: '4:5', stage: 'prospecting', hook: 'Termin montażu to nie to samo co termin zamieszkania.', primary: 'Formalności, działka, projekt, produkcja i odbiór. Ułóż plan inwestycji z Budaro i sprawdź, które etapy trzeba zaplanować wcześniej.', headline: 'Zaplanuj termin budowy', cta: learn, visual: 'Oś czasu z etapami.' },
      b: { name: 'RM_prosp_B_1x1', format: '1:1', stage: 'prospecting', hook: 'Od czego zacząć, żeby móc zaplanować przeprowadzkę?', primary: 'Spersonalizowany harmonogram pomoże uporządkować kolejne kroki i wskazać, czego jeszcze brakuje.', headline: 'Ułóż harmonogram domu', cta: learn, visual: 'Kalendarz i klucze.' },
      reels: { name: 'RM_reels_25s', length: '25 s', overlay: 'Kiedy zamieszkasz?', shots: [['0–3 s', 'Kalendarz i klucze.'], ['3–16 s', 'Doradca pokazuje kolejno dokumenty, projekt, przygotowanie, montaż.'], ['16–22 s', 'Podgląd osi czasu.'], ['22–25 s', '„Sprawdź swój plan”.']] },
      retarget: { name: 'RM_retarget', format: '4:5', stage: 'retargeting', hook: 'Znasz już kolejne etapy.', primary: 'Znasz już kolejne etapy. Zweryfikujmy terminy i zależności dla konkretnej działki.', headline: 'Omów harmonogram', cta: learn, visual: 'Oś czasu z zaznaczonym „Dziś”.' },
    },
    test: { hypothesis: 'Wyższy udział osób planujących decyzję w najbliższych miesiącach.', event: 'appointment_requested' },
  },
  {
    n: 6, id: 'quote-audit', slug: 'porownaj-oferty', name: 'Quote Audit: porównanie ofert budowy', kind: 'ujawnienie problemu', goal: 'osoby aktywnie rozmawiające z wykonawcami',
    heroA: 'Masz ofertę na budowę domu? Sprawdź, co naprawdę zawiera.', heroB: 'Dwie oferty, podobny dom, zupełnie inny zakres. Porównaj je.',
    sub: 'Sprawdź dokumentację, fundamenty, transport, instalacje, materiały, wykończenie i warunki umowy w jednym miejscu.',
    cta: 'Porównaj moją ofertę', heroNote: 'Nie oceniamy umów prawnie i nie wymagamy przesłania dokumentów.',
    steps3: [['Zaznaczasz, co jest w ofercie', 'Pozycja po pozycji: tak, nie albo nie wiem.'], ['Widzisz luki', 'Co jest podane, czego brakuje, co trzeba wyjaśnić.'], ['Dostajesz pytania', 'Gotowa lista pytań do wykonawcy.']],
    preview: { title: 'Przykładowy audyt', rows: [['Podane', 'dokumentacja, montaż'], ['Brak', 'fundament, transport'], ['Do wyjaśnienia', 'waloryzacja, harmonogram'], ['Pytania', 'lista do zadania wykonawcy']] },
    points: { title: 'Co porównać poza ceną', items: ['Dokumentacja i formalności', 'Fundament, transport i dźwig', 'Instalacje i stan wykończenia', 'Waloryzacja, harmonogram, gwarancja i koszty dodatkowe'] },
    objection: { title: 'Jak wycenia Budaro', items: ['Fundament i transport są w cenie każdego pakietu', 'Formalności prowadzimy po podpisaniu umowy', 'Instalacje są w pakiecie Deweloperskim', 'Cena za ustalony zakres jest zapisana w umowie'] },
    faq: [
      { q: 'Czy muszę przesyłać ofertę konkurencji?', a: 'Nie. Wystarczy, że zaznaczysz, co zawiera. Dokument możesz przekazać później, jeśli sam zdecydujesz, i możesz usunąć z niego dane.' },
      { q: 'Czy tańsza oferta jest gorsza?', a: 'Niekoniecznie. Często po prostu obejmuje inny zakres. Dlatego porównujemy zakres, a nie same kwoty.' },
      { q: 'Czy ocenicie moją umowę?', a: 'Nie oceniamy umów pod względem prawnym. Pokazujemy, o co warto zapytać.' },
    ],
    quiz: [
      { id: 'has_quote', kind: 'single', q: 'Czy masz już ofertę od wykonawcy?', opts: [['written', 'Tak, pisemną'], ['verbal', 'Tak, ustną'], ['several', 'Mam kilka ofert'], ['collecting', 'Dopiero zbieram']] },
      MODEL,
      { id: 'scope', kind: 'tri', q: 'Co zawiera ta oferta?', when: ['has_quote', ['written', 'verbal', 'several']], items: [['docs', 'Dokumentacja projektowa'], ['formal', 'Formalności w urzędzie'], ['foundation', 'Fundament'], ['transport', 'Transport'], ['assembly', 'Montaż'], ['install', 'Instalacje'], ['finish', 'Wykończenie']] },
      { id: 'terms', kind: 'tri', q: 'Czy w ofercie jest opisane:', when: ['has_quote', ['written', 'verbal', 'several']], items: [['scope_desc', 'Dokładny zakres prac'], ['indexation', 'Waloryzacja ceny'], ['schedule', 'Harmonogram'], ['warranty', 'Gwarancja'], ['extra', 'Koszty dodatkowe']] },
      { id: 'price', kind: 'fields', optional: true, q: 'Jaka jest cena z oferty?', when: ['has_quote', ['written', 'verbal', 'several']], hint: 'Opcjonalnie. Zostaje w Twojej przeglądarce.', fields: [{ id: 'quote_price', label: 'Cena', type: 'number', unit: 'zł', placeholder: 'np. 350000' }] },
    ],
    result: { title: 'Audyt zakresu Twojej oferty', ctaHot: 'Poproś o porównanie z ofertą Budaro', ctaEarly: 'Zapisz checklistę porównania', thanks: 'Przygotujemy zestawienie zakresu Budaro dla tego samego metrażu.' },
    ads: {
      a: { name: 'QA_prosp_A_4x5', format: '4:5', stage: 'prospecting', hook: 'Oferta na dom za 350 tys. zł — co dokładnie obejmuje?', primary: 'Dwie wyceny mogą zawierać różne prace. Porównaj dokumentację, fundament, transport, instalacje i standard, zanim porównasz końcowe kwoty.', headline: 'Sprawdź zakres swojej oferty', cta: learn, visual: 'Dwie neutralne karty ofert. Kwota 350 tys. zł to jawny przykład, nie cena modelu.' },
      b: { name: 'QA_prosp_B_1x1', format: '1:1', stage: 'prospecting', hook: 'Porównujesz wykonawców? Zacznij od jednej checklisty.', primary: 'Audyt zakresu pomaga znaleźć pytania, na które warto uzyskać odpowiedzi przed podpisaniem umowy.', headline: 'Porównaj oferty budowy', cta: learn, visual: 'Checklista z zaznaczonymi pozycjami.' },
      reels: { name: 'QA_reels_30s', length: '30 s', overlay: 'Czy porównujesz to samo?', shots: [['0–4 s', 'Dwie oferty (bez danych realnych firm).'], ['4–18 s', 'Specjalista zaznacza zakres, waloryzację, fundamenty i transport.'], ['18–25 s', 'Pokaz tabeli wynikowej.'], ['25–30 s', '„Sprawdź, czy porównujesz to samo”.']] },
      retarget: { name: 'QA_retarget', format: '4:5', stage: 'retargeting', hook: 'Masz już checklistę porównawczą.', primary: 'Masz już checklistę porównawczą. Możesz teraz omówić pełny zakres z doradcą Budaro.', headline: 'Porównaj zakres A–Z', cta: learn, visual: 'Tabela podane / brak / do wyjaśnienia.' },
    },
    test: { hypothesis: 'Mniejszy wolumen, wyższa konwersja na ofertę i umowę; możliwy większy udział negocjacji cenowych.', event: 'offer_sent' },
  },
  {
    n: 7, id: 'a-z', slug: 'dom-bez-zarzadzania-budowa', name: 'A–Z: dom bez zarządzania budową', kind: 'ujawnienie problemu / pierwszy krok', goal: 'wyróżnienie kompleksowości',
    heroA: 'Chcesz mieć dom. Nie musisz zajmować się jego budową.', heroB: 'Budowa domu nie musi być Twoim drugim etatem.',
    sub: 'Sprawdź, które etapy inwestycji może przejąć Budaro, a które decyzje pozostają po Twojej stronie.',
    cta: 'Zobacz mój plan A–Z', heroNote: 'Zakres zawsze zgodny z aktualną ofertą i umową.',
    steps3: [['Mówisz, co Cię zniechęca', 'Formalności, ekipy, koszty, czas albo jakość.'], ['Wybierasz etapy do zlecenia', 'Od formalności po instalacje.'], ['Dostajesz podział zadań', 'Kto za co odpowiada: Budaro, Ty albo wspólnie.']],
    preview: { title: 'Przykładowa matryca', rows: [['Budaro', 'dokumentacja, formalności, fundament, konstrukcja, montaż'], ['Wspólna decyzja', 'układ pomieszczeń, elewacja'], ['Ty', 'działka, finansowanie'], ['Do uzgodnienia', 'przyłącza, wykończenie wnętrza']] },
    points: { title: 'Jeden partner zamiast koordynacji', items: ['Jedna umowa i jedna osoba do kontaktu', 'Formalności w urzędzie po naszej stronie', 'Fundament, produkcja i montaż w jednych rękach', 'Jasne, które decyzje zostają u Ciebie'] },
    objection: { title: 'Co nie jest w zakresie automatycznie', items: ['Przyłącza mediów zależą od działki', 'Wykończenie wnętrza ustalamy osobno', 'Ogród, ogrodzenie i meble są poza umową', 'Zakup działki i finansowanie zostają po Twojej stronie'] },
    faq: [
      { q: 'Czy „od A do Z” znaczy pod klucz?', a: 'Nie automatycznie. Zakres zależy od pakietu. Matryca z quizu pokaże, co jest w nim na pewno, a co trzeba uzgodnić.' },
      { q: 'Ile mojego czasu to zajmie?', a: 'Tego nie mierzymy liczbą godzin. Po Twojej stronie zostają kluczowe decyzje: projekt, zakres i finansowanie.' },
      { q: 'Kto odpowiada, gdy coś pójdzie źle?', a: 'W ustalonym zakresie jeden wykonawca, czyli Budaro. Zakres odpowiedzialności jest w umowie.' },
    ],
    quiz: [
      { id: 'pain', kind: 'single', q: 'Co najbardziej zniechęca Cię w budowie?', opts: [['formal', 'Formalności'], ['crews', 'Organizacja ekip'], ['costs', 'Koszty'], ['time', 'Czas'], ['quality', 'Ryzyko jakości']] },
      { id: 'involve', kind: 'single', q: 'Jak bardzo chcesz angażować się w koordynację?', opts: [['key', 'Tylko kluczowe decyzje'], ['partly', 'Częściowo'], ['self', 'Chcę koordynować samodzielnie']] },
      { id: 'stages', kind: 'multi', max: 5, q: 'Które etapy chcesz zlecić?', opts: [['formal', 'Formalności'], ['foundation', 'Fundament'], ['build', 'Budowa domu'], ['install', 'Instalacje'], ['finish', 'Wykończenie']] },
      MODEL,
    ],
    result: { title: 'Twój podział zadań przy budowie', ctaHot: 'Omów kompleksową budowę', ctaEarly: 'Zapisz mój plan A–Z', thanks: 'Na rozmowie przejdziemy przez pozycje „do uzgodnienia”.' },
    ads: {
      a: { name: 'AZ_prosp_A_9x16', format: '9:16', stage: 'prospecting', hook: 'Budowa domu nie musi być drugim etatem.', primary: 'Dokumentacja, koordynacja, wykonawcy, terminy. Budaro prowadzi inwestycję w uzgodnionym zakresie od A do Z. Zobacz, które zadania możemy przejąć.', headline: 'Sprawdź swój plan budowy', cta: learn, visual: 'Przebitki: dokumenty, telefon, budowa.' },
      b: { name: 'AZ_prosp_B_4x5', format: '4:5', stage: 'prospecting', hook: 'Jeden odpowiedzialny partner zamiast samodzielnej koordynacji.', primary: 'Wybierz dom i kluczowe decyzje. Sprawdź, jak wygląda podział odpowiedzialności w kompleksowej budowie Budaro.', headline: 'Dom od A do Z', cta: learn, visual: 'Matryca odpowiedzialności.' },
      reels: { name: 'AZ_reels_30s', length: '30 s', overlay: 'Czym możemy się zająć?', shots: [['0–4 s', 'Przebitki dokumenty/telefon/budowa.'], ['4–15 s', 'Doradca: „W budowie domu chodzi też o czas i odpowiedzialność.”'], ['15–25 s', 'Prawdziwy montaż, kontrola prac, gotowe wnętrze.'], ['25–30 s', 'CTA „Sprawdź, czym możemy się zająć”.']] },
      retarget: { name: 'AZ_retarget', format: '4:5', stage: 'retargeting', hook: 'Wiesz już, które etapy chcesz zlecić.', primary: 'Wiesz już, które etapy chcesz zlecić. Ustalmy, jak wygląda to w konkretnym projekcie.', headline: 'Omów budowę A–Z', cta: learn, visual: 'Matryca z zaznaczonymi etapami.' },
    },
    test: { hypothesis: 'Wysoki potencjał komunikacji marki; trzeba mierzyć jakość, bo angle może przyciągać osoby na bardzo wczesnym etapie.', event: 'lead_qualified' },
  },
  {
    n: 8, id: 'budget-match', slug: 'dom-na-twoj-budzet', name: 'Budget Match: budżet i finansowanie', kind: 'pierwszy krok', goal: 'dopasowanie finansowe bez udawania doradztwa kredytowego',
    heroA: 'Jaki dom mieści się w planowanym budżecie?', heroB: 'Zacznij od budżetu. Dopasuj projekt domu.',
    sub: 'Porównaj projekty Budaro z planowanymi środkami własnymi i kwotą finansowania. To orientacyjna symulacja, nie decyzja kredytowa.',
    cta: 'Sprawdź projekty w budżecie', heroNote: 'Nie oceniamy zdolności kredytowej. Kwoty zostają w Twojej przeglądarce.',
    steps3: [['Podajesz budżet', 'Przedział kwot na dom, bez działki.'], ['Wybierasz metraż', 'Albo liczbę pokoi, której potrzebujesz.'], ['Widzisz, co się mieści', 'Domy w budżecie, domy do weryfikacji i orientacyjna luka.']],
    preview: { title: 'Przykładowy wynik', rows: [['W budżecie', 'projekty mieszczące się w kwocie'], ['Do weryfikacji', 'projekty na granicy'], ['Luka', 'ile brakuje do większego domu'], ['Poza kwotą', 'przyłącza, wykończenie, działka']] },
    points: { title: 'Co oznacza budżet inwestycji', items: ['Cena domu w wybranym stanie wykończenia', 'Osobno: przyłącza, wykończenie wnętrza, otoczenie', 'Osobno: zakup działki', 'Środki własne i kredyt to dwie różne kwoty'] },
    objection: { title: 'Czego ta symulacja nie robi', items: ['Nie ocenia zdolności kredytowej', 'Nie podaje oprocentowania ani RRSO', 'Nie przekazuje Twoich kwot do banku ani reklam', 'Kalkulator raty liczy tylko na liczbach, które sam wpiszesz'] },
    faq: [
      { q: 'Czy pomagacie z kredytem?', a: 'Pomagamy przygotować dokumenty, których wymaga bank. Decyzję kredytową podejmuje bank.' },
      { q: 'Czy ceny są brutto?', a: 'Tak, kwoty w wyniku są brutto, z 8% VAT.' },
      { q: 'Co jeśli żaden dom nie mieści się w budżecie?', a: 'Pokażemy, ile brakuje do najtańszego projektu, zamiast udawać, że coś pasuje.' },
    ],
    quiz: [
      'budget_fit',
      { id: 'source', kind: 'single', q: 'Skąd będą pieniądze?', opts: [['cash', 'Środki własne'], ['credit', 'Kredyt'], ['mixed', 'Częściowo własne, częściowo kredyt'], ['unknown', 'Nie wiem']] },
      'funding_status',
      { id: 'rooms', kind: 'single', q: 'Ile pokoi potrzebujesz?', opts: [['1', '1–2 pokoje'], ['3', '3 pokoje'], ['4', '4 pokoje'], ['any', 'Nie wiem, pokaż wszystko']] },
    ],
    result: { title: 'Domy a Twój budżet', ctaHot: 'Zweryfikuj zakres i budżet', ctaEarly: 'Zapisz listę domów w budżecie', thanks: 'Na rozmowie przejdziemy przez zakres i pozycje, których budżet jeszcze nie obejmuje.' },
    ads: {
      a: { name: 'BM_prosp_A_4x5', format: '4:5', stage: 'prospecting', hook: 'Wybór projektu warto zacząć od budżetu.', primary: 'Porównaj metraże i zakresy domów Budaro z planowanym budżetem inwestycji. Zobacz, które projekty warto rozważyć.', headline: 'Dobierz dom do budżetu', cta: learn, visual: 'Rzut i orientacyjny budżet.' },
      b: { name: 'BM_prosp_B_1x1', format: '1:1', stage: 'prospecting', hook: 'Metraż, zakres, środki własne — co warto policzyć przed budową?', primary: 'Przygotuj orientacyjny plan finansowy domu, bez deklaracji zdolności kredytowej.', headline: 'Zaplanuj budżet domu', cta: learn, visual: 'Jeśli kreacja zostanie zakwalifikowana jako reklama finansowa, trzeba ją dostosować przed publikacją.' },
      reels: { name: 'BM_reels_25s', length: '25 s', overlay: 'Najpierw koszt, potem projekt', shots: [['0–3 s', 'Rzut i orientacyjny budżet.'], ['3–14 s', 'Doradca: „Najpierw pełny koszt, potem wybór projektu i sposób finansowania.”'], ['14–21 s', 'Ekran dopasowania.'], ['21–25 s', 'CTA.']] },
      retarget: { name: 'BM_retarget', format: '4:5', stage: 'retargeting', hook: 'Porównaj zakres domu z planowanym budżetem.', primary: 'Porównaj zakres domu z planowanym budżetem, zanim wybierzesz wykonawcę.', headline: 'Zweryfikuj plan inwestycji', cta: learn, visual: 'Lista domów w budżecie.' },
    },
    test: { hypothesis: 'Wysoki udział klientów kredytowych, ale ryzyko wczesnych leadów; testować później niż Plot Check.', event: 'lead_qualified' },
  },
  {
    n: 9, id: 'quality-check', slug: 'porownaj-technologie', name: 'Quality Check: technologia i standard', kind: 'ujawnienie problemu', goal: 'redukcja obiekcji cenowej i zaufanie',
    heroA: 'Dwa podobne domy mogą być zbudowane zupełnie inaczej.', heroB: 'Zobacz, co kryje się pod elewacją domu modułowego.',
    sub: 'Porównaj konstrukcję, izolację, instalacje i dokumentację techniczną, zanim zdecydujesz na podstawie samego wyglądu lub ceny.',
    cta: 'Sprawdź standard domu', heroNote: 'Podajemy tylko parametry, które mamy potwierdzone.',
    steps3: [['Wybierasz priorytety', 'Komfort cieplny, trwałość, akustyka, koszty albo materiały.'], ['Zaznaczasz, co już wiesz', 'Które parametry znasz z innych ofert.'], ['Dostajesz checklistę', 'Pytania techniczne dopasowane do Twoich priorytetów.']],
    preview: { title: 'Przykładowa checklista', rows: [['Konstrukcja', 'klasa drewna, sposób suszenia'], ['Izolacja', 'grubość i rodzaj w ścianach i dachu'], ['Okna', 'liczba szyb, sposób montażu'], ['Dokumenty', 'atesty i gwarancja']] },
    points: { title: 'Standard Budaro, który możemy potwierdzić', items: ['Drewno konstrukcyjne klasy C24', 'Ściany: 20 cm wełny mineralnej', 'Dach: 25 cm wełny mineralnej', 'Okna trzyszybowe, ciepły montaż', 'Płyta żelbetowa 200 mm na XPS 100 mm', '25 lat gwarancji na konstrukcję'] },
    objection: { title: 'Czego nie widać na wizualizacji', items: ['Grubości i rodzaju izolacji', 'Klasy drewna w konstrukcji', 'Sposobu montażu okien', 'Tego, czy fundament jest w cenie'] },
    faq: [
      { q: 'Jaki współczynnik U mają ściany?', a: 'Tej wartości nie podajemy tutaj, dopóki nie potwierdzimy jej w dokumentacji technicznej. Na rozmowie pokażemy dokument.' },
      { q: 'Czy to dom całoroczny?', a: 'Tak. Ściany mają 20 cm wełny mineralnej, dach 25 cm, a okna są trzyszybowe z ciepłym montażem.' },
      { q: 'Jaka jest gwarancja?', a: '25 lat na konstrukcję. Zakres gwarancji jest w umowie.' },
    ],
    quiz: [
      { id: 'prio', kind: 'multi', max: 3, q: 'Co jest dla Ciebie najważniejsze w standardzie?', opts: [['thermal', 'Komfort cieplny'], ['durable', 'Trwałość'], ['acoustic', 'Akustyka'], ['cost', 'Koszty'], ['materials', 'Jakość materiałów']] },
      { id: 'comparing', kind: 'single', q: 'Co już porównujesz?', opts: [['quotes', 'Konkretne oferty'], ['traditional', 'Technologię tradycyjną'], ['modular', 'Domy modułowe'], ['start', 'Dopiero zaczynam']] },
      { id: 'known', kind: 'multi', max: 5, q: 'Które parametry już znasz z innych ofert?', opts: [['structure', 'Konstrukcja'], ['insulation', 'Izolacja'], ['windows', 'Okna'], ['ventilation', 'Wentylacja'], ['none', 'Żadnych']] },
      MODEL,
    ],
    result: { title: 'Twoja checklista pytań technicznych', ctaHot: 'Omów technologię z Budaro', ctaEarly: 'Zapisz checklistę standardu', thanks: 'Na rozmowie pokażemy dokumentację techniczną dla wybranego domu.' },
    ads: {
      a: { name: 'QC_prosp_A_9x16', format: '9:16', stage: 'prospecting', hook: 'Tego nie widać na wizualizacji domu.', primary: 'Konstrukcja, izolacja, okna i sposób wykonania mogą wpływać na komfort domu. Zobacz, które parametry warto porównać.', headline: 'Zajrzyj pod elewację', cta: learn, visual: 'Elewacja przechodząca w rzeczywisty przekrój ściany.' },
      b: { name: 'QC_prosp_B_4x5', format: '4:5', stage: 'prospecting', hook: 'Cena za m² nie pokazuje jakości ściany.', primary: 'Poznaj elementy standardu technicznego i przygotuj pytania, które pomogą porównać oferty.', headline: 'Sprawdź standard wykonania', cta: learn, visual: 'Przekrój ściany z warstwami.' },
      reels: { name: 'QC_reels_30s', length: '30 s', overlay: 'Co jest pod elewacją?', shots: [['0–3 s', 'Elewacja → rzeczywisty przekrój.'], ['3–18 s', 'Specjalista tłumaczy trzy warstwy wyłącznie na danych Budaro.'], ['18–24 s', 'Checklista.'], ['24–30 s', 'CTA.']] },
      retarget: { name: 'QC_retarget', format: '4:5', stage: 'retargeting', hook: 'Jeśli porównujesz domy, porównaj też ich standard.', primary: 'Jeśli porównujesz domy, warto porównać również ich standard. Omów konkretne rozwiązania Budaro.', headline: 'Zapytaj o technologię', cta: learn, visual: 'Checklista standardu.' },
    },
    test: { hypothesis: 'Najlepszy jako retargeting i wsparcie sprzedaży, słabszy jako samodzielny lejek na zimny ruch.', event: 'result_viewed' },
  },
  {
    n: 10, id: 'running-cost', slug: 'koszty-ogrzewania', name: 'Running Cost: koszty ogrzewania', kind: 'ujawnienie problemu', goal: 'obiekcja kosztów eksploatacji',
    heroA: 'Ile może kosztować ogrzewanie Twojego domu?', heroB: 'Maty grzewcze czy pompa ciepła? Porównaj koszty.',
    sub: 'Zobacz orientacyjną różnicę w kosztach inwestycji i ogrzewania dla wybranego metrażu i założeń energetycznych.',
    cta: 'Porównaj ogrzewanie', heroNote: 'Liczymy wyłącznie na założeniach, które sam wpiszesz. Nie obiecujemy rachunku.',
    steps3: [['Wybierasz dom', 'Metraż i sposób użytkowania.'], ['Wpisujesz założenia', 'Cena prądu z rachunku, zapotrzebowanie na ciepło, sprawność.'], ['Porównujesz scenariusze', 'Maty i pompa obok siebie, z zakresem wrażliwości.']],
    preview: { title: 'Przykładowe porównanie', rows: [['Wejścia', 'metraż, kWh/m², cena prądu, SCOP'], ['Maty grzewcze', 'roczne zużycie i koszt'], ['Pompa ciepła', 'roczne zużycie i koszt'], ['Zwrot', 'tylko gdy znamy nakłady']] },
    points: { title: 'Od czego zależy zużycie', items: ['Powierzchnia ogrzewana', 'Zapotrzebowanie na ciepło z projektu (kWh/m² na rok)', 'Sprawność urządzenia: maty albo SCOP pompy', 'Cena energii z Twojego rachunku'] },
    objection: { title: 'Czego kalkulator nie liczy', items: ['Ciepłej wody użytkowej', 'Pozostałych urządzeń w domu', 'Opłat stałych i dystrybucyjnych, jeśli ich nie wliczysz w cenę', 'Zmian cen energii w kolejnych latach'] },
    faq: [
      { q: 'Dlaczego muszę wpisać zapotrzebowanie na ciepło?', a: 'Bo nie mamy zatwierdzonej wartości dla każdego modelu. Zamiast zgadywać, liczymy na liczbie z projektu albo pokazujemy, o co zapytać.' },
      { q: 'Czy pompa ciepła zawsze się zwraca?', a: 'Nie. To zależy od zapotrzebowania domu i cen energii. Przy niskim zużyciu oszczędność może nie pokryć dopłaty.' },
      { q: 'Czy maty grzewcze są w ofercie?', a: 'Maty grzewcze na parterze są w pakiecie Deweloperskim Plus. Dobór ogrzewania do działki i mediów ustalamy na rozmowie.' },
    ],
    quiz: [
      MODEL,
      { id: 'use', kind: 'single', q: 'Jak będziesz korzystać z domu?', opts: [['live', 'Mieszkam na stałe'], ['seasonal', 'Okresowo']] },
      { id: 'compare', kind: 'single', q: 'Co chcesz porównać?', opts: [['both', 'Maty i pompę ciepła'], ['mats', 'Tylko maty grzewcze'], ['pump', 'Tylko pompę ciepła']] },
      { id: 'energy', kind: 'fields', q: 'Twoje założenia', hint: 'Cena energii: weź z rachunku łączną kwotę za 1 kWh razem z dystrybucją. Zapotrzebowanie na ciepło znajdziesz w projekcie; jeśli go nie znasz, zostaw puste.', fields: [
        { id: 'kwh_price', label: 'Cena energii', type: 'number', unit: 'zł/kWh', placeholder: 'np. 1.10', step: '0.01' },
        { id: 'demand', label: 'Zapotrzebowanie na ciepło', type: 'number', unit: 'kWh/m² na rok', placeholder: 'z projektu' },
        { id: 'scop', label: 'SCOP pompy ciepła', type: 'number', unit: '', placeholder: 'z karty urządzenia', step: '0.1' },
      ] },
    ],
    result: { title: 'Scenariusze kosztów ogrzewania', ctaHot: 'Omów ogrzewanie dla projektu', ctaEarly: 'Zapisz moje porównanie', thanks: 'Na rozmowie dobierzemy ogrzewanie do działki i dostępnych mediów.' },
    ads: {
      a: { name: 'RC_prosp_A_4x5', format: '4:5', stage: 'prospecting', hook: 'Koszt domu to także koszt jego ogrzewania.', primary: 'Porównaj maty grzewcze i pompę ciepła, korzystając z założeń, które możesz zmienić. Zobacz, od czego zależy orientacyjna różnica w kosztach.', headline: 'Porównaj koszty ogrzewania', cta: learn, visual: 'Karty dwóch systemów i jawne założenia.' },
      b: { name: 'RC_prosp_B_1x1', format: '1:1', stage: 'prospecting', hook: 'Czy dopłata do pompy ciepła może się zwrócić?', primary: 'To zależy od domu, zapotrzebowania na ciepło i cen energii. Kalkulator pokazuje scenariusze zamiast obiecywać jeden rachunek.', headline: 'Sprawdź scenariusze ogrzewania', cta: learn, visual: 'Suwak założeń i wynik.' },
      reels: { name: 'RC_reels_25s', length: '25 s', overlay: 'Maty czy pompa?', shots: [['0–3 s', 'Termostat i jednostka pompy.'], ['3–15 s', 'Doradca: „Metraż, izolacja, taryfa i sprawność — od tego zacznij porównanie.”'], ['15–22 s', 'Suwak założeń i wynik.'], ['22–25 s', 'CTA.']] },
      retarget: { name: 'RC_retarget', format: '4:5', stage: 'retargeting', hook: 'Wybierz ogrzewanie pod konkretny projekt.', primary: 'Wybierz sposób ogrzewania w kontekście konkretnego projektu i jego standardu energetycznego.', headline: 'Omów instalacje domu', cta: learn, visual: 'Porównanie dwóch scenariuszy.' },
    },
    test: { hypothesis: 'Użyteczne przy domykaniu sprzedaży; zimny ruch może być zdominowany przez osoby, które nie kupują domu.', event: 'result_viewed' },
  },
];

export const funnelBySlug = (s: string) => funnels.find((f) => f.slug === s)!;

/** Domy pokazowe z briefu (17.12.2026). Statusy wymagają potwierdzenia; bez adresów. */
export const showHomes = [
  { model: 'modern-family-53', place: 'Skwierzyna', woj: 'lubuskie', status: 'do potwierdzenia z gospodarzem' },
  { model: 'modern-family-53', place: 'Rewal', woj: 'zachodniopomorskie', status: 'do potwierdzenia z gospodarzem' },
  { model: 'modern-heaven-63', place: 'Grodków', woj: 'opolskie', status: 'do potwierdzenia z gospodarzem' },
  { model: 'modern-heaven-63', place: 'woj. mazowieckie', woj: 'mazowieckie', status: 'miejscowość do potwierdzenia' },
  { model: 'modern-oasis-40', place: 'Drawsko Pomorskie', woj: 'zachodniopomorskie', status: 'zależne od dostępności gospodarzy' },
  { model: 'modern-harmony-83', place: 'Chełm Śląski', woj: 'śląskie', status: 'etap budowy do potwierdzenia, nie pokazujemy jako gotowy' },
];

/** G. Dane i integracje potrzebne przed publikacją. */
export const missing = [
  'Umowa: dokładny zapis kary 1000 zł za dzień, od kiedy biegnie termin (brief mówi o 150 dniach od pozwolenia, strona o 90 dniach od skompletowania formalności), wyjątki i limity.',
  'Aktualne terminy produkcji i odbioru: brief podaje lipiec/sierpień 2027 bez wskazania, czy to start, montaż czy odbiór.',
  'Domy pokazowe: aktualna dostępność, zgody gospodarzy, zasady wizyt; miejscowość w woj. mazowieckim; etap domu w Chełmie Śląskim.',
  'Stawki elementów dodatkowych: przyłącza, prace terenowe, wyposażenie, ceny pojedynczych dodatków z pakietu Deweloperski Plus.',
  'Parametry energetyczne: zapotrzebowanie na ciepło dla każdego modelu, współczynnik U ścian z dokumentacji, zakresy SCOP i ceny konfiguracji ogrzewania.',
  'CRM i kalendarz: formularze w lejkach działają w trybie demo i niczego nie wysyłają. Podłączenie wymaga sprawdzenia kontraktu crm.budaro.pl.',
  'Źródło odległości (kod pocztowy → km) dla domów pokazowych; bez niego nie pokazujemy kilometrów.',
  'Zgody na płatne referencje i ich oznaczenie; prawa do zdjęć i rzutów w reklamach.',
  'Weryfikacja prawna formularza i zgód, consent manager, zasady Meta dla kategorii mieszkaniowej i kredytowej.',
  'Bezpieczny upload dokumentów (MPZP/WZ, oferty): w prototypie go nie ma, dokumenty przekazuje się po kontakcie.',
];
