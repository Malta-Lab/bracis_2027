/* Assembles dist-sbc/<edition>/ from an SBC build (DEPLOY_TARGET=sbc astro build).
   The result mirrors the server folder public_html/<edition>/ and is what gets uploaded. */
import { cp, mkdir, readdir, readFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { sbc } from '../sbc.config.mjs';

const dist = 'dist';
const out = join('dist-sbc', sbc.edition);
const editionRoot = `/${sbc.edition}`;

if (!existsSync(join(dist, sbc.edition, 'index.html'))) {
  throw new Error(`${dist}/${sbc.edition}/index.html not found. Run the SBC build first.`);
}

await rm('dist-sbc', { recursive: true, force: true });
await mkdir(out, { recursive: true });

/* Edition pages keep their place: dist/2027/** -> 2027/** */
await cp(join(dist, sbc.edition), out, { recursive: true });

/* Hashed CSS/JS: dist/_astro -> 2027/_astro */
if (existsSync(join(dist, '_astro'))) await cp(join(dist, '_astro'), join(out, '_astro'), { recursive: true });

/* Public assets: shared files plus this edition's folder; other editions' folders stay out. */
await cp(join(dist, 'assets'), join(out, 'assets'), {
  recursive: true,
  filter: (source) => {
    const [first] = relative(join(dist, 'assets'), source).split(/[\\/]/);
    return !/^\d{4}$/.test(first) || first === sbc.edition;
  }
});

/* Annual page: dist/index.html -> 2027/about-bracis/index.html */
await mkdir(join(out, sbc.homeSlug), { recursive: true });
await cp(join(dist, 'index.html'), join(out, sbc.homeSlug, 'index.html'));

/* Its Portuguese version: dist/pt/index.html -> 2027/pt/about-bracis/index.html */
await mkdir(join(out, 'pt', sbc.homeSlug), { recursive: true });
await cp(join(dist, 'pt', 'index.html'), join(out, 'pt', sbc.homeSlug, 'index.html'));

/* Sitemap: a single file inside the edition folder (the generated index points at the domain root). */
await cp(join(dist, 'sitemap-0.xml'), join(out, 'sitemap.xml'));

/* Apache rules for the edition folder. */
await cp(join('deploy', 'sbc.htaccess'), join(out, '.htaccess'));

/* Guard: every root-relative reference must stay inside the edition folder,
   except links to the other editions hosted on the same domain (/2026/, /2025/...). */
async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

const problems = [];
let files = 0;
for await (const file of walk(out)) {
  files += 1;
  if (!/\.(html|css|xml)$/.test(file)) continue;
  const text = await readFile(file, 'utf8');
  for (const match of text.matchAll(/(?:href|src|poster|value|action)="(\/[^"/][^"]*|\/)"|url\(["']?(\/[^/)"'][^)"']*)/g)) {
    const ref = match[1] ?? match[2];
    const inEdition = ref === editionRoot || ref.startsWith(`${editionRoot}/`);
    const otherEdition = /^\/\d{4}\/?$/.test(ref);
    if (!inEdition && !otherEdition) problems.push(`${relative(out, file)}: ${ref}`);
  }
}

if (problems.length) {
  console.error(`Found ${problems.length} reference(s) pointing outside ${editionRoot}/:`);
  for (const line of [...new Set(problems)].slice(0, 40)) console.error(`  ${line}`);
  process.exit(1);
}

console.log(`dist-sbc/${sbc.edition}/ ready: ${files} files, all internal references stay inside ${editionRoot}/.`);
