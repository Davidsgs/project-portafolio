import 'server-only';

import type { Dictionary } from '@/types';

const dictionaries = {
  es: () => import('./es.json').then((m) => JSON.parse(JSON.stringify(m.default || m)) as unknown as Dictionary),
  en: () => import('./en.json').then((m) => JSON.parse(JSON.stringify(m.default || m)) as unknown as Dictionary),
};

export type Locale = keyof typeof dictionaries;

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  return dictionaries[locale]?.() ?? dictionaries.es();
};
