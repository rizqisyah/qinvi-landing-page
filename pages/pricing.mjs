import { site } from '../config.mjs';
import { icon, page, pageHero, ctaBand, makeT } from '../layout.mjs';
import { packages, SHOW_3D } from '../content.mjs';
import { planCard, special3dBanner } from './home.mjs';

// [fitur, website, lengkap+QR, business]
const compare = [
  ['Qinvi AI: teks undangan', true, true, true],
  ['Qinvi AI: pesan personal untuk setiap tamu', true, true, true],
  ['Undangan website premium', true, true, true],
  ['Link unik per tamu (anti-forward)', true, true, true],
  ['Auto broadcast via WhatsApp Qinvi', true, true, true],
  ['Galeri foto & love story', true, true, true],
  ['Musik latar & custom font', true, true, true],
  ['Navigasi maps & rundown acara', true, true, true],
  ['Dashboard RSVP & ucapan', true, true, true],
  ['Buku tamu digital & QR check-in', false, true, true],
  ['Layar sapa registrasi hari H', false, true, true],
  ['Aplikasi scan kehadiran & laporan real-time', false, true, true],
  ['Tanpa batasan kuota scan', false, true, true],
  ['Penyewaan device (tablet/scanner)', false, false, true],
  ['Kru / operator penerima tamu', false, false, true],
  ['Custom domain', false, false, true],
  ['Integrasi API & desain custom', false, false, true],
  ['Pendampingan live di hari H', false, false, true],
  ['Support prioritas 24/7', false, false, true],
];

const faq = [
  ['Apakah ada biaya tambahan di luar harga paket?',
    'Tidak. Harga paket adalah sekali bayar tanpa biaya tersembunyi, sesuai daftar fitur di setiap paket. Paket Business / Custom dihitung berdasarkan kebutuhan acara dan dikonfirmasi sebelum pengerjaan.'],
  ['Apa yang dikerjakan Qinvi AI?',
    'Qinvi AI ditenagai Claude dari Anthropic. Dari data acara yang kamu isi, Qinvi AI menulis teks undangan, membuat pesan WhatsApp personal untuk setiap tamu, dan membantu menyusun halaman website acara. Semua hasil bisa kamu revisi, dan tim Qinvi meninjau undangan sebelum link dibagikan.'],
  ['Apakah Qinvi AI termasuk di semua paket?',
    'Ya. Penulisan teks undangan dan pesan personal tamu oleh AI sudah termasuk di Paket Website & RSVP, Paket Lengkap + QR Code, maupun Paket Business / Custom.'],
  ['Apa beda Paket Website & RSVP dengan Paket Lengkap + QR Code?',
    'Paket Website & RSVP mencakup undangan website, link unik per tamu, auto broadcast WhatsApp, dan RSVP. Paket Lengkap + QR Code menambahkan buku tamu digital di lokasi acara: QR check-in, layar sapa, aplikasi scan kehadiran, dan laporan real-time.'],
  ...(SHOW_3D ? [['Berapa harga tema 3D?',
    'Tema 3D (seperti Javanese Heritage, Bridgerton Enchanted Garden, dan Timeless Forest) memakai harga khusus di luar paket, disesuaikan dengan tema dan kebutuhan acara. Hubungi kami via WhatsApp untuk penawaran, dan coba demonya dulu di halaman Demo.']] : []),
  ['Bagaimana undangan dikirim ke WhatsApp tamu?',
    'Lewat fitur Auto Broadcast, undangan personal dikirim otomatis dari nomor WhatsApp Qinvi ke setiap tamu, dengan jeda anti-spam dan laporan status pengiriman. Kamu tidak perlu mengirim satu per satu dari HP sendiri.'],
  ['Bagaimana cara memesan?',
    'Hubungi kami via WhatsApp untuk konsultasi, pilih desain di halaman demo, lalu isi data acara. Qinvi AI menyiapkan draf undangan dan pesan tamu, kamu meninjau dan merevisi, kemudian undangan siap dibagikan.'],
  ['Bisakah saya melihat contoh undangan dulu?',
    'Bisa. Semua desain di halaman Demo memiliki tombol Live Preview yang membuka undangan contoh langsung di browser.'],
];

const body = () => {
  const t = makeT(false);
  return `
${pageHero({
  crumbs: ['Harga'],
  eyebrow: 'Harga Paket',
  title: 'Harga transparan, sekali bayar. Qinvi AI sudah termasuk.',
  lead: 'Pilih paket sesuai rencana acaramu. Tidak ada biaya tersembunyi — semua fitur yang tercantum sudah termasuk dalam harga.',
})}

<section class="section-tight">
  <div class="container">
    <div class="plans">${packages.map((p) => planCard(p, t)).join('')}</div>
    ${special3dBanner(t)}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Perbandingan</p>
      <h2 class="h2">Bandingkan fitur setiap paket</h2>
    </div>
    <div class="table-wrap">
      <table class="compare">
        <thead><tr><th scope="col">Fitur</th>${packages.map((p) => `<th scope="col">${p.name[0]}<span>${p.priceValue ? 'Rp ' : ''}${p.price}</span></th>`).join('')}</tr></thead>
        <tbody>
          ${compare.map(([label, ...cols]) => `<tr><th scope="row">${label}</th>${cols.map((on) => `<td>${on ? `${icon('check')}<span class="sr-only">Termasuk</span>` : `<span class="no" aria-hidden="true">—</span><span class="sr-only">Tidak termasuk</span>`}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section border-t">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">FAQ</p>
      <h2 class="h2">Pertanyaan seputar harga</h2>
    </div>
    <div class="faq">
      ${faq.map(([q, a]) => `<details><summary>${q}${icon('chevron-right')}</summary><p>${a}</p></details>`).join('')}
    </div>
  </div>
</section>

${ctaBand(t)}`;
};

export default ({ version }) => page({
  title: 'Harga Paket Undangan Digital AI — Qinvi',
  description: 'Harga undangan digital Qinvi: Paket Website & RSVP Rp 100K, Paket Lengkap + QR Code Rp 250K, dan Paket Business / Custom. Sekali bayar, Qinvi AI sudah termasuk.',
  path: '/harga/',
  active: 'harga',
  version,
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Qinvi — Undangan Digital Berbasis AI',
      brand: { '@type': 'Brand', name: 'Qinvi' },
      description: site.description,
      image: site.ogImage,
      offers: packages.filter((p) => p.priceValue).map((p) => ({
        '@type': 'Offer',
        name: p.name[0],
        price: String(p.priceValue),
        priceCurrency: 'IDR',
        availability: 'https://schema.org/InStock',
        url: `${site.url}/harga/`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
  body,
});
