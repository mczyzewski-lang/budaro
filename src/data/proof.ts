// Opinie wideo (Vimeo) i tekstowe — ze starej strony i obecnego landingu.
// Nazwiska, modele i miejscowości zgodne z podpisami w samych filmach i tytułami na Vimeo.
// `pos` = który fragment pionowego kadru pokazać na miniaturze (żeby nie ucinać twarzy).
export const videoTestimonials = [
  { id: '1156777134', name: 'Zbigniew Ziółkowski', region: 'Modern Oasis · Potasze k. Poznania', woj: 'wielkopolskie', pos: '50% 22%', quote: 'Budaro to partnerska firma, z którą warto rozpocząć współpracę.' },
  { id: '1156776918', name: 'Arkadiusz K.', region: 'Modern Heaven · Grodków k. Opola', woj: 'opolskie', pos: '50% 12%', quote: 'Od podpisania umowy do momentu odbioru nic nas nie interesuje.' },
  { id: '1156776996', name: 'Cezary Słupski-Kartaczowski', region: 'Modern Heaven · woj. dolnośląskie', woj: 'dolnośląskie', pos: '50% 15%', quote: 'Firma Budaro załatwiała wszystkie dokumenty i pozwolenia.' },
  { id: '1156777111', name: 'Jacek M.', region: 'Skwierzyna · woj. lubuskie', woj: 'lubuskie', pos: '50% 25%', quote: 'Dużo rzeczy było w cenie. Firmę Budaro poleciłbym na 5+. Czas zamieszkać!' },
  { id: '1156777024', name: 'Diana', region: 'Modern Oasis · Drawsko Pomorskie', woj: 'zachodniopomorskie', pos: '50% 20%', quote: 'Budaro zajęło się wszystkim. Niczym się nie martwiłam.' },
  { id: '1156777050', name: 'Diana', region: 'Modern Oasis · Drawsko Pomorskie, dom z lotu ptaka', woj: 'zachodniopomorskie', pos: '50% 45%', quote: 'Budaro jest firmą godną polecenia.' },
];
export const handoverVideoId = '1156776944';

export const reviews = [
  { name: 'Tomasz', text: 'Zależało mi na firmie, która zrealizuje moją budowę od początku do końca. Budowa przebiegła sprawnie i terminowo i co najważniejsze bez niespodzianek w stylu, że coś podrożało i musimy więcej zapłacić.' },
  { name: 'Andrzej', text: 'Szybko i sprawnie, zgodnie z umową. Budowa bez niespodzianek i stresu. Ostatecznie powierzyłem całą budowę Budaro i jestem zadowolonym posiadaczem domku.' },
  { name: 'Marek', text: 'Profesjonalne podejście od A do Z. Niczym nie musiałem się przejmować podczas budowy, nawet formalności w urzędach załatwili za mnie.' },
  { name: 'Stanisław i Joanna', text: 'Od pierwszego kontaktu wykazywali pełne zaangażowanie, cierpliwie odpowiadali na nasze pytania, tłumaczyli procesy i postępy prac. Cała budowa przebiegła sprawnie, wszystko odbyło się w terminie.' },
  { name: 'Agnieszka', text: 'Współpraca z firmą Budaro to była czysta przyjemność. Wzorowy kontakt, a przede wszystkim terminowość zasługuje na uznanie.' },
  { name: 'Michał', text: 'Dość długo z żoną szukaliśmy rzetelnej i solidnej firmy. Postawiliśmy na chłopaków z Budaro i się nie zawiedliśmy: szybko, solidnie, a przede wszystkim w rozsądnych pieniądzach.' },
];

export const team = [
  { file: 'kajetan-hozakowski', name: 'Kajetan Hozakowski', role: 'Prezes zarządu' },
  { file: 'marek-czyzewski', name: 'Marek Czyżewski', role: 'Wiceprezes zarządu' },
  { file: 'lukasz-gruszkiewicz', name: 'Łukasz Gruszkiewicz', role: 'Specjalista ds. domów modułowych' },
  { file: 'mateusz-malczewski', name: 'Mateusz Malczewski', role: 'Dyrektor sprzedaży' },
  { file: 'bartosz-krawiec', name: 'Bartosz Krawiec', role: 'Dyrektor produkcji' },
  { file: 'marcin-chmielewski', name: 'Marcin Chmielewski', role: 'Ekspert ds. domów modułowych' },
  { file: 'slawomir-zgorz', name: 'Sławomir Zgórz', role: 'Kierownik' },
  { file: 'denis-bidashku', name: 'Denis Bidashku', role: 'Cieśla' },
  { file: 'sorin-bidashku', name: 'Sorin Bidashku', role: 'Cieśla' },
];

export const process = [
  { t: 'Dobór projektu', d: '2 godziny', video: '1-wybor-projektu', text: 'Wybierasz model i jeden z wariantów układu pomieszczeń. Potwierdzamy rozmieszczenie instalacji wodno-kanalizacyjnej i elektrycznej.' },
  { t: 'Formalności za Ciebie', d: 'ok. 45 dni', video: '2-formalnosci-new', text: 'Kompletujemy dokumenty, zlecamy badania geologiczne i geodetę, a nasz architekt składa zgłoszenie w urzędzie. Postęp śledzisz w panelu klienta.' },
  { t: 'Płyta fundamentowa', d: '1 dzień + wiązanie', img: '3-plyta-fundamentowa', text: 'Wylanie płyty zajmuje zwykle jeden dzień. Reszta to czas potrzebny na osiągnięcie pełnej nośności.' },
  { t: 'Postawienie domu', d: '3–4 dni', video: '4-montaz', text: 'Moduły przygotowane w hali w Wielkopolsce składamy na działce do stanu zamkniętego z wykończeniem zewnętrznym.' },
  { t: 'Instalacje', d: '2 dni', video: '5-instalacje', text: 'Rozprowadzamy instalację elektryczną i wodno-kanalizacyjną.' },
  { t: 'Wykończenie i odbiór', d: 'od 72 godzin', video: '6-wykonczenia', text: 'Zakres ustalamy w umowie. Odbiór przeprowadza niezależna firma, a Ty dostajesz klucze i protokół.' },
];

export const faq = [
  { q: 'Co dokładnie jest w cenie „od”?', a: 'Cena pakietu Podstawowego obejmuje dokumentację projektową, formalności, fundament, konstrukcję, transport, dach, okna, drzwi wejściowe, elewację z deski i ściany działowe. Instalacje i płyty wewnętrzne są w pakiecie Deweloperskim, a klimatyzacja, maty grzewcze, wylewka, szpachlowanie i schody w pakiecie Deweloperski Plus.' },
  { q: 'Czy cena zawiera transport?', a: 'Tak. Transport na terenie całej Polski jest ujęty w wycenie, którą dostajesz przed podpisaniem umowy.' },
  { q: 'Jaka stawka VAT obowiązuje?', a: 'Dla domu mieszkalnego budowanego z montażem stosujemy stawkę 8% VAT. Wszystkie ceny na stronie podajemy netto i brutto.' },
  { q: 'Czy potrzebuję pozwolenia na budowę?', a: 'Nasze domy mają do 35 m² lub do 70 m² powierzchni zabudowy i są projektowane pod tryb zgłoszenia. Dokumentację i zgłoszenie przygotowuje nasz architekt.' },
  { q: 'Czy to są domy całoroczne?', a: 'Tak. Ściany mają 20 cm wełny mineralnej, dach 25 cm, a okna są trzyszybowe z ciepłym montażem. Domy są projektowane do zamieszkania przez cały rok. Można w nich zastosować pompę ciepła, ogrzewanie gazowe i fotowoltaikę.' },
  { q: 'Czy pomagacie z kredytem?', a: 'Tak, pomagamy uzyskać kredyt lub leasing inwestycyjny i przygotowujemy dokumenty, których wymaga bank.' },
  { q: 'Nie mam jeszcze działki. Czy mogę zacząć?', a: 'Tak. Najlepiej sprawdzić działkę z nami przed zakupem, bo nie każda nadaje się pod dom na zgłoszenie. Pobierz naszą checklistę działki albo zadzwoń.' },
  { q: 'Czy dom szkieletowy jest trwały?', a: 'Tak. Technologia szkieletu drewnianego jest stosowana od dziesięcioleci, a w Niemczech powstaje w niej duża część nowych domów. Na konstrukcję dajemy 25 lat gwarancji.' },
  { q: 'Czy taki dom można ubezpieczyć?', a: 'Tak. Używamy certyfikowanego drewna i łączników, a dom ubezpiecza się jak każdy inny budynek mieszkalny.' },
  { q: 'Co dokładnie oznacza gwarancja 90 dni?', a: 'Termin liczymy od skompletowania formalności. Jeśli przekroczymy 90 dni, płacimy 1000 zł za każdy dzień opóźnienia. Zapis jest w umowie.' },
];
