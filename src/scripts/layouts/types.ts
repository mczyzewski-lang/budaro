// Typy danych makiet 3D. Układ współrzędnych jak na rzucie: x w prawo, y w dół strony, metry od lewego górnego narożnika obrysu.
export type R4 = [number, number, number, number];
export type Side = 'N' | 'S' | 'W' | 'E';
/** otwór w ścianie zewnętrznej: a–b wzdłuż ściany (N/S: x, W/E: y), sill: wysokość parapetu, door: drzwi wejściowe */
export type Opening = { a: number; b: number; sill: number; door?: boolean };
export type Room = { n: string; a?: string; r: R4; f: 'wood' | 'tile' | 'stone' };
export type Floor = {
  rooms: Room[];
  /** ściany działowe jako odcinki osi [x1,y1,x2,y2], poziome albo pionowe; przerwy to drzwi */
  walls: R4[];
  openings: Partial<Record<Side, Opening[]>>;
  furnish: (k: Kit) => void;
  /** antresola: prostokąty stropu; reszta kondygnacji to pustka nad parterem */
  slab?: R4[];
};
export type Layout = {
  /** obrys zewnętrzny w metrach: w wzdłuż x, d wzdłuż y */
  w: number; d: number;
  /** grubość ścian zewnętrznych (domyślnie 0,28) i działowych (domyślnie 0,12) */
  t?: number; pt?: number;
  parter: Floor; poddasze?: Floor;
  /** tablica budowy: ściana i środek tablicy wzdłuż niej; potrzebny pełny odcinek ściany ok. 1,8 m bez otworów */
  sign?: { side: Side; at: number };
};
type Mat = any;
export interface Kit {
  mat: Record<'wall' | 'cap' | 'clad' | 'glass' | 'frame' | 'white' | 'top' | 'fabric' | 'fabric2' | 'linen' | 'blanket' | 'oak' | 'dark' | 'plant' | 'pot' | 'rug' | 'chrome' | 'blue' | 'sage', Mat>;
  /** prostopadłościan: rzut x1,y1–x2,y2, wysokość h, materiał, wysokość spodu y0 */
  box(x1: number, y1: number, x2: number, y2: number, h: number, m: Mat, y0?: number, shadow?: boolean): any;
  cyl(x: number, y: number, r: number, h: number, m: Mat, y0?: number, r2?: number): any;
  bed(x1: number, y1: number, x2: number, y2: number, head: Side, cover?: Mat): void;
  sofa(x1: number, y1: number, x2: number, y2: number, back: Side): void;
  /** okrągły stół z 4 krzesłami */
  table(x: number, y: number, r: number): void;
  /** stół prostokątny, krzesła wzdłuż boków poziomych (y1 i y2) */
  tableRect(x1: number, y1: number, x2: number, y2: number): void;
  tub(x1: number, y1: number, x2: number, y2: number): void;
  plant(x: number, y: number, s?: number): void;
  wardrobe(x1: number, y1: number, x2: number, y2: number, h?: number): void;
  /** x,y: środek spłuczki przy ścianie; face: kierunek, w który patrzy siedzący */
  toilet(x: number, y: number, face: Side): void;
  sink(x1: number, y1: number, x2: number, y2: number): void;
  shower(x1: number, y1: number, x2: number, y2: number): void;
  rug(x1: number, y1: number, x2: number, y2: number, m?: Mat): void;
  /** Schody. up=true (parter): bieg w górę, domyślnie 15 stopni na pełną wysokość, najwyższy stopień przy y1 (axis 'y') albo x1 (axis 'x');
   *  rev: najwyższy stopień przy y2/x2. Bieg łamany (L, U, zabiegowy) składa się z kilku wywołań: n = liczba stopni tego odcinka,
   *  from = ile stopni jest pod nim (suma n wszystkich odcinków = 15). up=false (piętro): płaski obrys otworu schodów. */
  stairs(x1: number, y1: number, x2: number, y2: number, up: boolean, axis?: 'y' | 'x', o?: { n?: number; from?: number; rev?: boolean }): void;
}
