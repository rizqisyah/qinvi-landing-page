// Kerangka halaman bersama: <head>, header, footer, dan helper kecil.
import { site, wa, waDisplay, location } from './config.mjs';
import { waConsult, waConsultEn } from './content.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const icon = (name, cls = '') =>
  `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="/assets/icons.svg#${name}"></use></svg>`;

// Teks dua bahasa [id, en]. Di halaman dengan i18n, versi EN disimpan di data-en
// dan ditukar oleh qinvi.js; konten default (ID) selalu ada di HTML.
export const makeT = (i18n) => (v) => {
  if (!Array.isArray(v)) return v;
  const [id, en] = v;
  return i18n && en && en !== id ? `<span data-en="${esc(en)}">${id}</span>` : id;
};

export const poweredBy = (cls = 'powered') =>
  `<a class="${cls}" href="${site.aiProvider.url}" target="_blank" rel="noopener">${icon('sparkles')}<span>Powered by <b>${site.aiProvider.name}</b></span></a>`;

export const nav = [
  { href: '/#ai', key: 'ai', label: ['Qinvi AI', 'Qinvi AI'] },
  { href: '/#layanan', key: 'layanan', label: ['Layanan', 'Services'] },
  { href: '/demo/', key: 'demo', label: ['Demo', 'Demo'] },
  { href: '/harga/', key: 'harga', label: ['Harga', 'Pricing'] },
  { href: '/tentang/', key: 'tentang', label: ['Tentang', 'About'] },
  { href: '/kontak/', key: 'kontak', label: ['Kontak', 'Contact'] },
];

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  ...(site.legal.entity && { legalName: site.legal.entity }),
  url: site.url,
  logo: `${site.url}/img/logo-qinvi.png`,
  description: site.description,
  foundingDate: site.foundedDate,
  email: site.email,
  telephone: waDisplay(),
  address: {
    '@type': 'PostalAddress',
    ...(site.address && { streetAddress: site.address }),
    ...(site.city && { addressLocality: site.city }),
    addressCountry: 'ID',
  },
  founder: {
    '@type': 'Person',
    name: site.founder.name,
    jobTitle: site.founder.role,
    ...(site.founder.linkedin && { sameAs: [site.founder.linkedin] }),
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: waDisplay(),
    email: site.email,
    availableLanguage: ['Indonesian', 'English'],
  },
  sameAs: [site.social.instagram, site.social.tiktok, site.social.shopee, site.founder.linkedin].filter(Boolean),
});

const jsonLd = (o) =>
  `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

function head({ title, description, path, jsonld, version, noindex }) {
  const url = site.url + path;
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<link rel="icon" type="image/png" href="/img/logo-qinvi.png">
<meta name="theme-color" content="#FAF8F5">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="id_ID">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${site.ogImage}">
<meta property="og:image:secure_url" content="${site.ogImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${site.ogImage}">
<meta name="facebook-domain-verification" content="${site.facebookDomainVerification}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap">
<link rel="stylesheet" href="/assets/qinvi.css?v=${version}">
<script src="/assets/qinvi.js?v=${version}" defer></script>
${jsonld.map(jsonLd).join('\n')}
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${site.metaPixelId}');fbq('track','PageView');
</script>
<!-- End Meta Pixel Code -->
</head>`;
}

function header({ active, i18n, t }) {
  const links = nav
    .map((n) => `<a href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${t(n.label)}</a>`)
    .join('');
  const waAttrs = `href="${waConsult}"${i18n ? ` data-en-href="${esc(waConsultEn)}"` : ''} target="_blank" rel="noopener"`;
  const lang = i18n
    ? `<button type="button" class="btn btn-ghost" data-lang-toggle aria-label="Ganti bahasa / Switch language">ID / EN</button>`
    : '';
  return `<header class="site-header">
  <div class="container bar">
    <a href="/" class="brand" aria-label="Qinvi — beranda">
      <img src="/img/only-logo.png" alt="Qinvi" width="80" height="40">
      <span class="brand-tag">${t(['AI Wedding Invitation', 'AI Wedding Invitation'])}</span>
    </a>
    <nav class="nav" aria-label="Navigasi utama">${links}</nav>
    <div class="header-actions">
      ${lang}
      <a class="btn btn-outline-dark" ${waAttrs}>${t(['Konsultasi', 'Consultation'])}</a>
    </div>
    <button type="button" class="menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Buka menu">${icon('menu')}</button>
  </div>
  <div id="mobile-menu" class="mobile-menu" hidden>
    <nav aria-label="Navigasi seluler">${links}</nav>
    <div class="row">
      ${lang.replace('btn btn-ghost', 'btn btn-outline')}
      <a class="btn btn-dark" ${waAttrs}>${t(['Konsultasi', 'Consultation'])}</a>
    </div>
  </div>
</header>`;
}

function footer({ t }) {
  const year = new Date().getFullYear();
  const legalLine = [
    site.legal.entity && `Dikelola oleh ${esc(site.legal.entity)}`,
    site.legal.nib && `NIB ${esc(site.legal.nib)}`,
  ].filter(Boolean).join(' · ');
  const social = [
    site.social.instagram && `<li><a href="${site.social.instagram}" target="_blank" rel="noopener">Instagram</a></li>`,
    site.social.tiktok && `<li><a href="${site.social.tiktok}" target="_blank" rel="noopener">TikTok</a></li>`,
    site.social.shopee && `<li><a href="${site.social.shopee}" target="_blank" rel="noopener">Shopee</a></li>`,
    site.founder.linkedin && `<li><a href="${site.founder.linkedin}" target="_blank" rel="noopener">LinkedIn Founder</a></li>`,
  ].filter(Boolean).join('');
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="/img/only-logo.png" alt="Qinvi" width="64" height="32">
        <p>${t([
          'Platform undangan pernikahan digital berbasis AI: teks undangan, pesan personal tamu, website acara, RSVP, dan buku tamu QR.',
          'AI-powered digital wedding invitation platform: invitation copy, personal guest messages, event websites, RSVP, and QR guest book.',
        ])}</p>
        <ul class="footer-contact">
          <li><a href="mailto:${site.email}">${icon('mail')}${site.email}</a></li>
          <li><a href="${wa('Halo Qinvi')}" target="_blank" rel="noopener">${icon('phone')}${waDisplay()} (WhatsApp)</a></li>
          <li><span>${icon('map-pin')}${esc(location())}</span></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2>${t(['Produk', 'Product'])}</h2>
        <ul>
          <li><a href="/#ai">Qinvi AI</a>${poweredBy('powered-tag')}</li>
          <li><a href="/#layanan">${t(['Layanan', 'Services'])}</a></li>
          <li><a href="/demo/">${t(['Demo Undangan', 'Invitation Demos'])}</a></li>
          <li><a href="/harga/">${t(['Harga', 'Pricing'])}</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2>${t(['Perusahaan', 'Company'])}</h2>
        <ul>
          <li><a href="/tentang/">${t(['Tentang Qinvi', 'About Qinvi'])}</a></li>
          <li><a href="/kontak/">${t(['Kontak', 'Contact'])}</a></li>
          ${social}
        </ul>
      </div>
      <div class="footer-col">
        <h2>Legal</h2>
        <ul>
          <li><a href="/kebijakan-privasi/">${t(['Kebijakan Privasi', 'Privacy Policy'])}</a></li>
          <li><a href="/syarat-ketentuan/">${t(['Syarat & Ketentuan', 'Terms of Service'])}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${site.foundedYear}–${year} Qinvi. ${t(['Hak cipta dilindungi.', 'All rights reserved.'])}</p>
      ${legalLine ? `<p>${legalLine}</p>` : ''}
    </div>
  </div>
</footer>`;
}

export function page({ title, description = site.description, path, active = '', i18n = false, jsonld = [], body, version, noindex = false }) {
  const t = makeT(i18n);
  return `<!doctype html>
<html lang="id">
${head({ title, description, path, jsonld: [organizationLd(), ...jsonld], version, noindex })}
<body>
<noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${site.metaPixelId}&ev=PageView&noscript=1"></noscript>
<a class="skip-link" href="#main">Langsung ke konten</a>
${header({ active, i18n, t })}
<main id="main">
${typeof body === 'function' ? body(t) : body}
</main>
${footer({ t })}
</body>
</html>
`;
}

// Bagian pembuka untuk halaman selain beranda.
export const pageHero = ({ eyebrow, title, lead, crumbs = [] }) => `<section class="page-hero">
  <div class="container">
    ${crumbs.length ? `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Beranda</a>${crumbs.map((c) => ` <span aria-hidden="true">/</span> <span>${c}</span>`).join('')}</nav>` : ''}
    <p class="eyebrow">${eyebrow}</p>
    <h1 class="h1">${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div>
</section>`;

export const ctaBand = (t) => `<section class="section-tight">
  <div class="container">
    <div class="cta-box">
      <p class="eyebrow">${t(['Konsultasi Gratis', 'Free Consultation'])}</p>
      <h2 class="h2">${t(['Siap membuat undangan yang terasa personal?', 'Ready to create an invitation that feels personal?'])}</h2>
      <p class="desc">${t([
        'Ceritakan tanggal acara, konsep desain, jumlah tamu, dan kebutuhan RSVP. Tim kami bantu susun rekomendasi paket terbaik.',
        'Tell us your wedding date, design concept, guest count, and RSVP needs. Our team will help recommend the best package for you.',
      ])}</p>
      <ul class="cta-list">
        ${[['Konsultasi konsep', 'Concept consultation'], ['Rekomendasi desain', 'Design recommendation'], ['Estimasi timeline', 'Timeline estimate'], ['Demo fitur AI & RSVP', 'AI & RSVP feature demo']]
          .map((x) => `<li><span class="tick">${icon('check')}</span>${t(x)}</li>`).join('')}
      </ul>
      <a class="btn btn-light btn-lg" href="${waConsult}" data-en-href="${esc(waConsultEn)}" target="_blank" rel="noopener">${t(['Konsultasi via WhatsApp', 'Consult via WhatsApp'])}</a>
    </div>
  </div>
</section>`;
