// Build website statis Qinvi ke ../landingpage
// Pakai: node build.mjs   (Node 18+, tanpa dependency)
import { mkdir, writeFile, readFile, copyFile, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './config.mjs';
import home from './pages/home.mjs';
import pricing from './pages/pricing.mjs';
import demo from './pages/demo.mjs';
import about from './pages/about.mjs';
import contact from './pages/contact.mjs';
import { privacy, terms, notFound } from './pages/legal.mjs';

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(SRC, process.argv[2] || '../landingpage');
const STATIC = ['qinvi.css', 'qinvi.js', 'icons.svg'];

const pages = [
  ['index.html', home, '1.0'],
  ['harga/index.html', pricing, '0.9'],
  ['demo/index.html', demo, '0.9'],
  ['tentang/index.html', about, '0.8'],
  ['kontak/index.html', contact, '0.8'],
  ['kebijakan-privasi/index.html', privacy, '0.3'],
  ['syarat-ketentuan/index.html', terms, '0.3'],
  ['404.html', notFound, null],
];

async function write(rel, content) {
  const file = join(OUT, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

const hash = createHash('sha1');
for (const f of STATIC) hash.update(await readFile(join(SRC, 'static', f)));
const version = hash.digest('hex').slice(0, 8);

await mkdir(join(OUT, 'assets'), { recursive: true });
for (const f of STATIC) await copyFile(join(SRC, 'static', f), join(OUT, 'assets', f));
// public/ (gambar, favicon, thumbnail WA) disalin apa adanya ke root website.
await cp(join(SRC, 'public'), OUT, { recursive: true });

const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const [rel, render, priority] of pages) {
  await write(rel, render({ version }));
  if (priority) urls.push([`${site.url}/${rel.replace(/index\.html$/, '')}`, priority]);
  console.log(`  ✓ ${rel}`);
}

await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([loc, p]) => `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${p}</priority></url>`).join('\n')}
</urlset>
`);
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log('  ✓ sitemap.xml, robots.txt');

const missing = [
  [!site.founder.linkedin, 'founder.linkedin — tombol LinkedIn founder belum tampil'],
  [!site.city, 'city — kota/alamat belum tampil (sementara "Indonesia")'],
  [!site.legal.entity && !site.legal.nib, 'legal.entity / legal.nib — info legal di footer belum tampil'],
  [!site.social.instagram && !site.social.tiktok, 'social — link Instagram/TikTok belum tampil'],
].filter(([cond]) => cond);
if (missing.length) {
  console.log('\n⚠  Data di config.mjs yang masih kosong:');
  for (const [, msg] of missing) console.log(`   - ${msg}`);
}
console.log(`\nSelesai → ${OUT} (aset v=${version})`);
