import type { Layout } from './types';
import oasis from './oasis';
import family from './family';
import harmony59 from './harmony59';
import heaven from './heaven';
import harmony83 from './harmony83';
import harmony115 from './harmony115';

/** układy wg slugu projektu, w kolejności wersji z data/models.ts */
export const LAYOUTS: Record<string, Layout[]> = { 'modern-oasis-40': oasis, 'modern-family-53': family, 'modern-harmony-59': harmony59, 'modern-heaven-63': heaven, 'modern-harmony-83': harmony83, 'modern-harmony-115': harmony115 };
export const layoutOf = (slug: string, i: number): Layout | undefined => LAYOUTS[slug]?.[i] ?? LAYOUTS[slug]?.[0];
