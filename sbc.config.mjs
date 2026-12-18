/* SBC SERVER TARGET (bracis.sbc.org.br)
   On the SBC server we can only write to the edition folder (public_html/2027), not to the domain root.
   The SBC build keeps the final URLs (/2027/...) and moves everything that would live at the root
   into that folder: hashed assets, public assets and the annual BRACIS page.
   Build with `npm run build:sbc`; the folder to upload is dist-sbc/2027/. */
export const sbc = {
  site: 'https://bracis.sbc.org.br',
  /* Edition folder we can write to on the server. */
  edition: '2027',
  /* The annual page (src/pages/index.astro) is published at /2027/<homeSlug>/ instead of /.
     Its Portuguese version (src/pages/pt/index.astro) goes to /2027/pt/<homeSlug>/. */
  homeSlug: 'about-bracis'
};

export const isSbc = process.env.DEPLOY_TARGET === 'sbc';
