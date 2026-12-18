/*
  LANGUAGES
  English is the default and keeps the original URLs (/2027/attending/).
  Portuguese lives under a "pt" segment: /2027/pt/attending/ and /pt/ for the annual page.

  HOW TO WRITE BILINGUAL CONTENT
  - In data files (src/data/*.ts): wrap a text in L('English', 'Português') and read the data
    through localize(data, lang), which swaps every L(...) pair for the text of that language.
  - In pages: const t = translator(lang) and then {t('English', 'Português')}.
  - Links: wrap the path in localizedPath(path, lang) before withBase().

  TERMS THAT STAY IN ENGLISH IN THE PORTUGUESE VERSION
  Committee and role names and the usual conference vocabulary are not translated:
  Program Committee, Organizing Committee, General Chair, Program Chair (and the other chairs),
  Event Chairs, Call for Papers, keynote, camera-ready, full paper, short paper, proceedings.
  The official name of BRACIS ("Brazilian Conference on Intelligent Systems") also stays in English.
*/
export type Lang = 'en' | 'pt';
export const languages: Lang[] = ['en', 'pt'];
export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };
export const languageName: Record<Lang, string> = { en: 'English', pt: 'Português' };

/* Editions that have a Portuguese version. Links to other editions are never prefixed with /pt/. */
const translatedEditions = ['2027'];

/* Accepts 'pt', 'pt-BR', 'en', undefined... and returns the site language. */
export const asLang = (value?: string): Lang => (value?.toLowerCase().startsWith('pt') ? 'pt' : 'en');

export type Localized<T = string> = { en: T; pt: T };
export const L = <T>(en: T, pt: T): Localized<T> => ({ en, pt });

export type Resolved<T> =
  T extends Localized<infer U> ? Resolved<U>
  : T extends (infer A)[] ? Resolved<A>[]
  : T extends object ? { [K in keyof T]: Resolved<T[K]> }
  : T;

const isLocalized = (value: unknown): value is Localized<unknown> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && keys.includes('en') && keys.includes('pt');
};

/* Returns a copy of `value` where every L(en, pt) pair became the text of `lang`. */
export function localize<T>(value: T, lang: Lang): Resolved<T> {
  if (isLocalized(value)) return localize(value[lang], lang) as Resolved<T>;
  if (Array.isArray(value)) return value.map((item) => localize(item, lang)) as Resolved<T>;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, lang)])) as Resolved<T>;
  }
  return value as Resolved<T>;
}

export const translator = (lang: Lang) => <T>(en: T, pt: T): T => (lang === 'pt' ? pt : en);

const isExternal = (path: string) => /^([a-z][a-z0-9+.-]*:|#)/i.test(path);

/* '/2027/pt/attending/' -> '/2027/attending/' and '/pt/#about' -> '/#about'. */
function toDefaultPath(path: string): string {
  if (path === '/pt' || path === '/pt/') return '/';
  if (path.startsWith('/pt/#')) return path.slice(3);
  return path.replace(/^\/(\d{4})\/pt(\/|$)/, '/$1/');
}

/* Path of the same page in `lang`. Paths are site paths, before withBase():
   '/2027/attending/' -> '/2027/pt/attending/', '/' -> '/pt/', '/#about' -> '/pt/#about'.
   External URLs, anchors, assets and editions without a Portuguese version are returned unchanged. */
export function localizedPath(path: string, lang: Lang): string {
  if (isExternal(path)) return path;
  const base = toDefaultPath(path.startsWith('/') ? path : `/${path}`);
  if (lang === 'en') return base;
  if (base === '/' || base.startsWith('/#')) return `/pt${base}`;
  const match = base.match(/^\/(\d{4})(\/.*)?$/);
  if (match && translatedEditions.includes(match[1])) return `/${match[1]}/pt${match[2] ?? '/'}`;
  return base;
}

/* Site path of the current page: Astro.url.pathname without the deploy base and with a trailing slash. */
export function sitePath(pathname: string, baseUrl: string): string {
  const base = baseUrl.replace(/\/$/, '');
  const path = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const absolute = path.startsWith('/') ? path : `/${path}`;
  return absolute.endsWith('/') ? absolute : `${absolute}/`;
}
