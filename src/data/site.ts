// Jedno źródło prawdy o firmie i ofercie. Liczby pochodzą ze starej strony budaro.pl i obecnego landingu.
export const site = {
  name: 'Budaro',
  url: 'https://budaro.pl',
  legalName: 'Budaro Sp. z o.o.',
  nip: '7773454511',
  street: 'Villa Morena 9',
  postalCode: '62-004',
  city: 'Mielno',
  region: 'Wielkopolskie',
  // hala produkcyjna / siedziba — punkt odniesienia dla odległości transportu
  geo: { lat: 52.372, lon: 17.103 },
  phone: '+48 736 441 555',
  phoneHref: '+48736441555',
  email: 'l.gruszkiewicz@budaro.pl',
  advisor: { name: 'Łukasz Gruszkiewicz', role: 'Specjalista ds. domów modułowych' },
  stats: {
    houses: '200+',
    rating: '5,0',
    warrantyYears: 25,
    assemblyDays: '3–4',
    prefab: '95%',
  },
  guarantee: {
    days: 90,
    penalty: '1000 zł',
    short: '90 dni albo 1000 zł za każdy dzień opóźnienia',
    long: 'Dom oddajemy w 90 dni od skompletowania formalności. Za każdy dzień opóźnienia płacimy 1000 zł.',
  },
  // AKTUALIZUJ RĘCZNIE: najbliższy miesiąc z wolnymi terminami realizacji. Musi być prawdziwy.
  nextSlot: 'sierpień 2027',
  // najwcześniejszy odbiór kluczy przy umowie podpisanej teraz (RRRR-MM), z oferty handlowej z 2.12.2026
  earliestHandover: '2027-08',
  /** wideo 1:1 w ofercie (podziękowanie i co dalej): ścieżka do pliku mp4 w /public, np. '/video/oferta-dziekujemy.mp4'; puste = miejsce na wideo */
  offerVideo: '',
  // ceny w ofercie obowiązują tyle dni
  offerValidDays: 14,
  // harmonogram płatności: [transza, kiedy, udział w cenie]; transza 0 to stała kwota netto odliczana od transzy I
  deposit: 14000,
  payment: [['I', 'Po otrzymaniu zgody z urzędu', 25], ['II', 'W dniu wykonania płyty fundamentowej', 25], ['III', 'Rezerwacja materiałów i start produkcji konstrukcji', 25], ['IV', 'Do trzech dni przed montażem konstrukcji', 20], ['V', 'Po montażu dachu i okien', 5]] as [string, string, number][],
  // założenie do kalkulatora czynszu: typowa budowa tradycyjna vs nasz termin (w miesiącach)
  traditionalMonths: 18, ourMonths: 8,
  // płatna analiza działki (pomysł do testu): cena brutto zaliczana na poczet budowy
  plotCheck: { name: 'Skan Działki', price: 300, days: 5 },
  priceFrom: 229635,
  vat: 0.08,
};

export const zl = (n: number) => n.toLocaleString('pl-PL').replace(/ /g, ' ') + ' zł';
export const brutto = (n: number) => Math.round(n * (1 + site.vat));
