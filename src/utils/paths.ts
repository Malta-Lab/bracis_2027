/*
  BASE PATH
  The site may be served from a subdirectory (e.g. GitHub Pages: /bracis_2027/).
  Use withBase() for every internal link and asset path, e.g. withBase('/2027/attending/').
  External URLs (https:, mailto:) and in-page anchors (#...) are returned unchanged.

  SBC SERVER (npm run build:sbc, see sbc.config.mjs)
  Only the edition folder is writable there, so two kinds of path are relocated into it:
  - public assets: /assets/...  ->  /2027/assets/...
  - the annual page: / and /#anchor  ->  /2027/about-bracis/ and /2027/about-bracis/#anchor
  - its Portuguese version: /pt/ and /pt/#anchor  ->  /2027/pt/about-bracis/ and /2027/pt/about-bracis/#anchor
  Edition pages keep their URLs (/2027/attending/), and /2026/ reaches the site already hosted there.
*/
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const assetRoot: string = import.meta.env.PUBLIC_ASSET_ROOT || base;
const homePath: string = import.meta.env.PUBLIC_HOME_PATH || `${base}/`;
const homePathPt: string = import.meta.env.PUBLIC_HOME_PATH_PT || `${base}/pt/`;

export function withBase(path: string): string {
  if (/^([a-z][a-z0-9+.-]*:|#)/i.test(path)) return path;
  const absolute = path.startsWith('/') ? path : `/${path}`;
  if (absolute === '/' || absolute.startsWith('/#')) return `${homePath}${absolute.slice(1)}`;
  if (absolute === '/pt/' || absolute.startsWith('/pt/#')) return `${homePathPt}${absolute.slice(4)}`;
  if (absolute.startsWith('/assets/')) return `${assetRoot}${absolute}`;
  return `${base}${absolute}`;
}
