import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sbc, isSbc } from './sbc.config.mjs';

/* DEPLOY TARGETS
   GitHub Pages (default, `npm run build`): https://malta-lab.github.io/bracis_2027/
   SBC server (`npm run build:sbc`): https://bracis.sbc.org.br/2027/ — see sbc.config.mjs.
   Links internos e assets devem passar por withBase() (src/utils/paths.ts) para respeitar o destino. */
const editionRoot = `/${sbc.edition}`;
const sbcHome = `${editionRoot}/${sbc.homeSlug}/`;
/* Portuguese version of the annual page (src/pages/pt/index.astro). */
const sbcHomePt = `${editionRoot}/pt/${sbc.homeSlug}/`;
/* Unlisted pages (noindex): kept out of the sitemap in both targets. */
const unlisted = (page) => /\/(patrocinio|sponsorship)\/$/.test(new URL(page).pathname);

export default defineConfig({
  site: isSbc ? sbc.site : 'https://malta-lab.github.io',
  base: isSbc ? '/' : '/bracis_2027',
  integrations: [
    sitemap(
      isSbc
        ? {
            /* Only the pages we actually publish on the SBC server. */
            filter: (page) => new URL(page).pathname.startsWith(`${editionRoot}/`) && !unlisted(page),
            customPages: [`${sbc.site}${sbcHome}`, `${sbc.site}${sbcHomePt}`]
          }
        : { filter: (page) => !unlisted(page) }
    )
  ],
  build: {
    format: 'directory',
    /* Hashed CSS/JS are served from /2027/_astro/ on the SBC server. */
    ...(isSbc ? { assetsPrefix: editionRoot } : {})
  },
  vite: {
    define: {
      /* Read by src/utils/paths.ts. Empty strings mean "use the Astro base". */
      'import.meta.env.PUBLIC_ASSET_ROOT': JSON.stringify(isSbc ? editionRoot : ''),
      'import.meta.env.PUBLIC_HOME_PATH': JSON.stringify(isSbc ? sbcHome : ''),
      'import.meta.env.PUBLIC_HOME_PATH_PT': JSON.stringify(isSbc ? sbcHomePt : '')
    }
  }
});
