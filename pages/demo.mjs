import { site } from '../config.mjs';
import { esc, icon, page, pageHero, ctaBand, makeT } from '../layout.mjs';
import { portfolio, portfolioByCategory, featuredDemos, SHOW_3D } from '../content.mjs';

const card = (p) => `<article class="p-card">
  <div class="p-thumb"><img src="${p.image}" alt="Preview desain undangan ${esc(p.title)}" loading="lazy"><span class="p-cat${p.special ? ' special' : ''}">${p.special ? `${p.category} · Harga khusus` : p.category}</span></div>
  <h3>${esc(p.title)}</h3>
  <p>${p.desc[0]}</p>
  <div class="p-actions">
    <a class="p-link" href="${p.link}" target="_blank" rel="noopener">Buka demo ${icon('arrow-right')}</a>
    ${p.special ? `<a class="p-ask" href="${p.askLink}" target="_blank" rel="noopener">Tanya harga</a>` : ''}
  </div>
</article>`;

const body = () => `
${pageHero({
  crumbs: ['Demo'],
  eyebrow: 'Demo Undangan',
  title: 'Buka dan coba undangan contoh, langsung di browser.',
  lead: `${portfolio.length} desain undangan siap pakai. Setiap kartu di bawah membuka demo undangan yang bisa kamu klik, scroll, dan dengarkan musiknya — persis seperti yang akan dilihat tamu.`,
})}

<section class="section-tight">
  <div class="container">
    <h2 class="h3 lg mb-32">Demo pilihan</h2>
    <div class="grid md-3">${featuredDemos.map(card).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    <nav class="chip-nav" aria-label="Kategori desain">
      ${portfolioByCategory.map((c) => `<a href="#demo-${c.key}">${c.label} <span>${c.items.length}</span></a>`).join('')}
    </nav>
    ${portfolioByCategory.map((c) => `<section id="demo-${c.key}" class="demo-group">
      <div class="demo-head">
        <p class="eyebrow">Kategori desain</p>
        <h2 class="h3 lg">${c.label}</h2>
        <p class="muted">${c.items.length} desain tersedia</p>
      </div>
      <div class="grid sm-2 lg-3">${c.items.map(card).join('')}</div>
    </section>`).join('')}
  </div>
</section>

${ctaBand(makeT(false))}`;

export default ({ version }) => page({
  title: 'Demo Undangan Digital — Qinvi',
  description: `Coba ${portfolio.length} demo undangan pernikahan digital Qinvi: ${SHOW_3D ? 'tema 3D, ' : ''}Minimalis, Motion, Exclusive, Elegant, Vintage, hingga tema budaya Jawa, Sunda, Bugis, Batak, dan Palembang.`,
  path: '/demo/',
  active: 'demo',
  version,
  jsonld: [{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Demo Undangan Digital Qinvi',
    url: `${site.url}/demo/`,
    hasPart: portfolio.map((p) => ({ '@type': 'CreativeWork', name: p.title, url: p.link, image: p.image.startsWith('/') ? site.url + p.image : p.image })),
  }],
  body,
});
