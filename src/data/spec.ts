// Specyfikacja techniczna z dokumentu "Specyfikacja techniczna Budaro" (grudzień 2026) i warianty schodów.
export const spec: { group: string; rows: [string, string][] }[] = [
  { group: 'Płyta fundamentowa', rows: [['Tłuczeń i piasek pod płytą', '300 mm'], ['Styropian XPS pod płytą', '100 mm'], ['Płyta żelbetowa', '200 mm'], ['Cokół płyty obłożony styropianem XPS', '100 mm'], ['Średnica rur kanalizacyjnych', '110–160 mm']] },
  { group: 'Konstrukcja', rows: [['Drewno konstrukcyjne', 'klasa C24'], ['Izolacja ścian zewnętrznych', 'wełna mineralna, 20 cm'], ['Poszycie ścian zewnętrznych', 'płyta OSB 15 mm'], ['Izolacyjność ściany wg specyfikacji', '0,2 W/m²K']] },
  { group: 'Dach', rows: [['Izolacja', 'wełna mineralna, 25 cm'], ['Kolor pokrycia', 'do wyboru'], ['Rynny i rury spustowe', 'w komplecie']] },
  { group: 'Okna', rows: [['Szyby', 'pakiet trzyszybowy'], ['Profil', '6 komór'], ['Współczynnik przenikania ciepła', 'poniżej 0,9 W/m²K'], ['Montaż', 'ciepły'], ['Kolor ram wewnątrz i na zewnątrz', 'do wyboru']] },
  { group: 'Elewacja i drzwi', rows: [['Elewacja', 'deska, blacha, deska z blachą albo tynk silikonowo-silikatowy'], ['Drzwi wejściowe', 'stalowe, kolor do wyboru'], ['Przenikanie ciepła drzwi', 'poniżej 1,2 W/m²K']] },
  { group: 'Instalacje (pakiet Deweloperski)', rows: [['Punkty elektryczne', 'do 30'], ['Pomiary instalacji elektrycznej', 'rezystancja'], ['Punkty hydrauliczne', 'do 5'], ['System wodno-kanalizacyjny', 'TECE / PEX']] },
];
export const stairs = [
  { key: 'L', name: 'Schody zabiegowe L', img: 'schody-L' },
  { key: 'U', name: 'Schody zabiegowe U', img: 'schody-U' },
  { key: 'proste', name: 'Schody proste', img: 'schody-proste' },
];
export const stairsNote = 'Drewno świerkowe z certyfikatem PEFC. Z podstopnicami albo bez. W pakiecie Deweloperski Plus.';
