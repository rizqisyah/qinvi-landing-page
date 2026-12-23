import { site, waDisplay, location } from '../config.mjs';
import { esc, icon, page, pageHero, ctaBand, makeT } from '../layout.mjs';
import { portfolio } from '../content.mjs';

const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('');

const body = () => {
  const f = site.founder;
  const designs = `${Math.floor(portfolio.length / 10) * 10}+`;
  const facts = [
    ['Nama', 'Qinvi'],
    site.legal.entity && ['Badan usaha', esc(site.legal.entity)],
    site.legal.nib && ['NIB', esc(site.legal.nib)],
    ['Berdiri', site.foundedDateLabel],
    ['Bidang', 'Platform undangan pernikahan digital berbasis AI'],
    ['Founder & CEO', esc(f.name)],
    ['Lokasi', esc(location())],
    ['Website', 'qinvi.id'],
    ['Email', `<a href="mailto:${site.email}">${site.email}</a>`],
    ['WhatsApp', waDisplay()],
  ].filter(Boolean);

  return `
${pageHero({
  crumbs: ['Tentang'],
  eyebrow: 'Tentang Qinvi',
  title: 'Undangan yang terasa personal untuk setiap tamu — dibantu AI.',
  lead: `Qinvi adalah platform undangan pernikahan digital berbasis AI asal Indonesia, berdiri sejak ${site.foundedDateLabel}.`,
})}

<section class="section-tight">
  <div class="container split">
    <div class="prose-lg">
      <h2 class="h3 lg mb-24">Profil Qinvi</h2>
      <p>Qinvi (qinvi.id) membantu calon pengantin menyiapkan seluruh kebutuhan undangan secara digital: membuat undangan website, mengirim undangan personal ke setiap tamu, mengelola RSVP, hingga menyambut tamu di hari acara dengan QR check-in dan layar sapa.</p>
      <p>Qinvi dibangun sebagai platform <b>AI-native</b>. Dari data acara yang diisi pasangan, Qinvi AI — yang ditenagai model ${site.aiProvider.name} dari ${site.aiProvider.company} — menulis teks undangan, menyusun pesan personal untuk setiap tamu, dan membantu menyusun website acara. Tim Qinvi kemudian meninjau hasilnya, sehingga setiap undangan tetap rapi, sopan, dan sesuai dengan budaya acaranya.</p>
      <p>Hingga kini Qinvi telah dipercaya oleh lebih dari 1.000 pasangan, dengan koleksi ${designs} desain tema — mulai dari minimalis dan motion hingga tema budaya Nusantara seperti Jawa, Sunda, Bugis, Batak, Minang, Betawi, dan Palembang.</p>
    </div>
    <dl class="facts">
      ${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="founder">
      ${f.photo
        ? `<img class="founder-photo" src="${f.photo}" alt="${esc(f.name)}" width="160" height="160">`
        : `<span class="founder-photo monogram" aria-hidden="true">${initials(f.name)}</span>`}
      <div>
        <p class="eyebrow">Founder</p>
        <h2 class="h3 lg">${esc(f.name)}</h2>
        <p class="founder-role">${esc(f.role)}, Qinvi</p>
        <p class="founder-bio">${esc(f.name.split(' ')[0])} mendirikan Qinvi pada ${site.foundedYear} dan memimpin arah produk serta teknologi Qinvi — termasuk penerapan AI untuk penulisan undangan, pesan personal tamu, dan penyusunan website acara.</p>
        ${f.linkedin ? `<a class="btn btn-dark" href="${f.linkedin}" target="_blank" rel="noopener">${icon('linkedin')}Profil LinkedIn</a>` : ''}
      </div>
    </div>
  </div>
</section>

<section class="section border-t">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Cara Kami Bekerja</p>
      <h2 class="h2">AI untuk kecepatan, manusia untuk ketelitian.</h2>
    </div>
    <div class="grid sm-2 lg-4">
      ${[
        ['sparkles', 'AI-native sejak awal', 'AI menulis teks undangan, pesan tamu, dan menyusun website, sehingga pasangan tidak perlu mulai dari halaman kosong.'],
        ['user-check', 'Ditinjau manusia', 'Tim Qinvi meninjau setiap undangan sebelum dibagikan, dan pasangan bisa merevisi semua hasil AI.'],
        ['lock', 'Privasi tamu dijaga', 'Link unik per tamu dan QR sekali pakai. Data tamu hanya dipakai untuk acaramu dan tidak dijual.'],
        ['file-text', 'Harga transparan', 'Paket sekali bayar tanpa biaya tersembunyi, dengan daftar fitur yang jelas di setiap paket.'],
      ].map(([ic, h, p]) => `<div class="value-card">${`<span class="icon-ring">${icon(ic)}</span>`}<h3>${h}</h3><p>${p}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <dl class="stats-band">
      <div><dt>Berdiri</dt><dd>${site.foundedYear}</dd></div>
      <div><dt>Pasangan dilayani</dt><dd>1.000+</dd></div>
      <div><dt>Desain tema</dt><dd>${designs}</dd></div>
      <div><dt>Negara tamu</dt><dd>3+</dd></div>
    </dl>
  </div>
</section>

${ctaBand(makeT(false))}`;
};

export default ({ version }) => page({
  title: 'Tentang Qinvi — Platform Undangan Digital Berbasis AI',
  description: `Profil Qinvi, platform undangan pernikahan digital berbasis AI asal Indonesia yang berdiri sejak ${site.foundedDateLabel}. Didirikan oleh ${site.founder.name} (${site.founder.role}).`,
  path: '/tentang/',
  active: 'tentang',
  version,
  jsonld: [{
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Tentang Qinvi',
    url: `${site.url}/tentang/`,
    about: { '@id': `${site.url}/#organization` },
  }],
  body,
});
