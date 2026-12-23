import { site, waDisplay, location } from '../config.mjs';
import { esc, page, pageHero } from '../layout.mjs';

const UPDATED = '7 Oktober 2026';

const operator = () => (site.legal.entity ? esc(site.legal.entity) : 'Qinvi');

const contactBlock = () => `<ul>
  <li>Email: <a href="mailto:${site.email}">${site.email}</a></li>
  <li>WhatsApp: ${waDisplay()}</li>
  <li>Lokasi: ${esc(site.address || location())}</li>
</ul>`;

// sections: [id, judul, html]
const layout = ({ sections }) => `<section class="section-tight">
  <div class="container legal">
    <nav class="toc" aria-label="Daftar isi">
      <p class="eyebrow">Daftar isi</p>
      <ol>${sections.map(([id, h]) => `<li><a href="#${id}">${h}</a></li>`).join('')}</ol>
    </nav>
    <article class="prose">
      <p class="updated">Terakhir diperbarui: ${UPDATED}</p>
      ${sections.map(([id, h, html]) => `<h2 id="${id}">${h}</h2>\n${html}`).join('\n')}
    </article>
  </div>
</section>`;

const privacySections = () => [
  ['ringkasan', 'Ringkasan', `
<p>Kebijakan ini menjelaskan bagaimana ${operator()} (“Qinvi”, “kami”) mengumpulkan, menggunakan, dan melindungi data pribadi saat kamu menggunakan website qinvi.id, undangan digital yang kami buat, serta layanan pendukungnya (RSVP, buku tamu QR, auto broadcast, dan Qinvi AI). Kami memproses data pribadi sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).</p>
<p>Singkatnya: kami hanya memakai data untuk menjalankan undanganmu, kami tidak menjual data pribadi, dan kamu bisa meminta data dihapus kapan saja.</p>`],
  ['data', 'Data yang kami kumpulkan', `
<h3>Data pemesan</h3>
<ul><li>Nama, nomor WhatsApp, email, dan detail acara yang kamu berikan saat konsultasi atau pemesanan.</li></ul>
<h3>Konten undangan</h3>
<ul><li>Nama dan profil mempelai, foto, cerita, jadwal dan lokasi acara, musik, serta informasi amplop digital (misalnya nomor rekening atau e-wallet) bila kamu memilih menampilkannya.</li></ul>
<h3>Data tamu</h3>
<ul>
  <li>Nama tamu dan nomor WhatsApp (bila memakai auto broadcast) yang kamu unggah.</li>
  <li>Konfirmasi kehadiran (RSVP), ucapan dan doa, status check-in QR, catatan hadiah, serta foto saat registrasi bila fitur tersebut dipakai di lokasi acara.</li>
</ul>
<h3>Data teknis</h3>
<ul><li>Alamat IP, jenis perangkat dan browser, halaman yang dibuka, serta data cookie atau piksel (lihat bagian Cookie & Meta Pixel).</li></ul>`],
  ['penggunaan', 'Cara kami menggunakan data', `
<ul>
  <li>Membuat, menampilkan, dan mengelola undangan digital serta link unik untuk setiap tamu.</li>
  <li>Menjalankan Qinvi AI untuk menulis teks undangan, pesan personal tamu, dan menyusun website acara.</li>
  <li>Mengirim undangan melalui auto broadcast WhatsApp atas permintaanmu.</li>
  <li>Menjalankan RSVP, buku tamu digital, layar sapa, dan laporan kehadiran.</li>
  <li>Memberikan dukungan pelanggan dan menghubungimu terkait pesanan.</li>
  <li>Menjaga keamanan layanan dan memenuhi kewajiban hukum.</li>
  <li>Mengukur kinerja website dan iklan (lihat bagian Cookie & Meta Pixel).</li>
</ul>
<p>Kami tidak menjual data pribadi kepada pihak mana pun.</p>`],
  ['ai', 'Pemrosesan oleh AI', `
<p>Untuk menulis teks undangan dan pesan personal, data yang relevan — misalnya nama mempelai, detail acara, gaya bahasa yang dipilih, dan nama tamu — diproses oleh model AI ${site.aiProvider.name} dari ${site.aiProvider.company}. Kami hanya mengirim data yang diperlukan untuk tugas tersebut.</p>
<p>Hasil AI bisa saja kurang tepat. Karena itu setiap hasil dapat kamu tinjau dan ubah sebelum dipublikasikan atau dikirim, dan tim Qinvi meninjau undangan sebelum link dibagikan.</p>`],
  ['berbagi', 'Berbagi data dengan pihak ketiga', `
<p>Kami membagikan data hanya sejauh diperlukan untuk menjalankan layanan, kepada:</p>
<ul>
  <li><b>Penyedia infrastruktur</b> — hosting, basis data, dan penyimpanan file untuk menyimpan undangan dan datanya.</li>
  <li><b>${site.aiProvider.company} (${site.aiProvider.name})</b> — penyedia model AI untuk fitur Qinvi AI seperti dijelaskan di atas.</li>
  <li><b>WhatsApp</b> — saat undangan dikirim ke nomor WhatsApp tamu melalui auto broadcast dari nomor WhatsApp Qinvi.</li>
  <li><b>Meta Platforms</b> — melalui Meta Pixel di website qinvi.id untuk analitik dan iklan.</li>
  <li><b>Otoritas berwenang</b> — bila diwajibkan oleh peraturan perundang-undangan.</li>
</ul>`],
  ['cookie', 'Cookie & Meta Pixel', `
<p>Website qinvi.id menggunakan Meta Pixel untuk mengukur kunjungan dan efektivitas iklan, misalnya saat pengunjung menekan tombol konsultasi WhatsApp. Pixel ini dapat menyimpan cookie di browsermu. Kamu dapat menolak atau menghapus cookie melalui pengaturan browser, dan mengatur preferensi iklan melalui akun Meta-mu.</p>
<p>Website ini juga menyimpan preferensi bahasa (ID/EN) di penyimpanan lokal browser.</p>`],
  ['penyimpanan', 'Penyimpanan & keamanan', `
<p>Data disimpan selama undangan aktif dan selama diperlukan untuk menyediakan layanan atau memenuhi kewajiban hukum. Setelah itu data dihapus atau dianonimkan.</p>
<p>Kami menerapkan langkah pengamanan yang wajar, antara lain koneksi terenkripsi (HTTPS), link unik per tamu, QR check-in sekali pakai, dan pembatasan akses dashboard hanya untuk pihak yang berwenang. Tidak ada sistem yang sepenuhnya bebas risiko; bila terjadi kegagalan pelindungan data, kami akan memberi tahu pihak terdampak sesuai ketentuan UU PDP.</p>`],
  ['hak', 'Hak kamu', `
<p>Sesuai UU PDP, kamu berhak untuk:</p>
<ul>
  <li>mendapatkan informasi dan mengakses salinan data pribadimu;</li>
  <li>memperbarui atau memperbaiki data yang tidak akurat;</li>
  <li>meminta penghapusan data atau mengakhiri pemrosesan;</li>
  <li>menarik kembali persetujuan yang telah diberikan;</li>
  <li>mengajukan keberatan atas pemrosesan tertentu.</li>
</ul>
<p>Ajukan permintaan melalui <a href="mailto:${site.email}">${site.email}</a>. Tamu undangan juga dapat mengajukan permintaan ini, dan kami akan berkoordinasi dengan pemilik undangan.</p>`],
  ['tanggung-jawab', 'Tanggung jawab pemilik undangan', `
<p>Saat mengunggah daftar tamu, kamu menyatakan berhak membagikan data tersebut kepada kami untuk keperluan undangan, dan hanya mengirim undangan kepada orang yang memang kamu kenal.</p>`],
  ['perubahan', 'Perubahan kebijakan', `
<p>Kami dapat memperbarui kebijakan ini dari waktu ke waktu. Perubahan penting akan kami umumkan di halaman ini dengan tanggal pembaruan yang baru.</p>`],
  ['kontak', 'Hubungi kami', contactBlock()],
];

const termsSections = () => [
  ['tentang', 'Tentang layanan', `
<p>Syarat & Ketentuan ini mengatur penggunaan layanan Qinvi yang dioperasikan oleh ${operator()} (“Qinvi”, “kami”), meliputi website qinvi.id, pembuatan undangan pernikahan digital, Qinvi AI, RSVP, buku tamu digital & QR check-in, auto broadcast WhatsApp, serta layanan pendukung di hari acara. Dengan memesan atau menggunakan layanan, kamu menyetujui ketentuan ini.</p>`],
  ['pemesanan', 'Pemesanan', `
<ul>
  <li>Pemesanan dilakukan melalui konsultasi dengan tim Qinvi, umumnya via WhatsApp.</li>
  <li>Kamu bertanggung jawab atas kebenaran data acara, data mempelai, dan daftar tamu yang diberikan.</li>
  <li>Undangan dipublikasikan setelah kamu menyetujui draf akhir.</li>
</ul>`],
  ['harga', 'Harga & pembayaran', `
<ul>
  <li>Harga mengikuti paket yang tercantum di halaman <a href="/harga/">Harga</a> pada saat pemesanan, dan dibayar satu kali tanpa biaya tersembunyi.</li>
  <li>Paket Business / Custom mengikuti penawaran tertulis yang disepakati sebelum pengerjaan.</li>
  <li>Ketentuan pembatalan dan pengembalian dana mengikuti kesepakatan yang dikonfirmasi tim Qinvi saat pemesanan.</li>
</ul>`],
  ['konten', 'Konten milik pengguna', `
<p>Foto, teks, musik, dan materi lain yang kamu berikan tetap menjadi milikmu. Kamu memberi Qinvi izin terbatas untuk menyimpan, mengolah, dan menampilkan materi tersebut semata-mata untuk menjalankan undanganmu. Kamu menjamin memiliki hak atas materi tersebut dan materi itu tidak melanggar hukum atau hak pihak lain.</p>`],
  ['ai', 'Konten yang dibuat AI', `
<ul>
  <li>Qinvi AI, yang ditenagai model ${site.aiProvider.name} dari ${site.aiProvider.company}, membantu menulis teks undangan, pesan personal tamu, dan menyusun website acara berdasarkan data yang kamu berikan.</li>
  <li>Hasil AI dapat mengandung kekeliruan. Kamu wajib meninjau hasil sebelum menyetujui publikasi atau pengiriman; tim Qinvi turut membantu meninjau.</li>
  <li>Teks yang dihasilkan untuk undanganmu boleh kamu gunakan untuk keperluan acaramu.</li>
</ul>`],
  ['larangan', 'Penggunaan yang dilarang', `
<ul>
  <li>Meminta auto broadcast ke nomor yang tidak kamu kenal, atau memakainya untuk spam dan promosi di luar undangan acara.</li>
  <li>Menggunakan layanan untuk konten yang melanggar hukum, menipu, mengandung SARA, atau melanggar hak pihak lain.</li>
  <li>Mencoba membobol, menyalin, atau merekayasa balik sistem dan desain Qinvi.</li>
</ul>
<p>Kami berhak menangguhkan undangan yang melanggar ketentuan ini.</p>`],
  ['hki', 'Hak kekayaan intelektual', `
<p>Desain tema, kode, aplikasi, merek, dan logo Qinvi adalah milik Qinvi. Pemesanan memberikan hak penggunaan desain untuk undanganmu, bukan pengalihan kepemilikan desain.</p>`],
  ['ketersediaan', 'Ketersediaan layanan', `
<p>Kami berupaya menjaga undangan tetap dapat diakses selama masa aktif. Layanan dapat terganggu oleh pemeliharaan atau gangguan pihak ketiga (misalnya hosting, jaringan internet, atau WhatsApp). Kami akan berupaya memulihkan layanan secepatnya.</p>`],
  ['batasan', 'Batasan tanggung jawab', `
<p>Sejauh diizinkan hukum, tanggung jawab Qinvi atas kerugian yang timbul dari penggunaan layanan terbatas pada jumlah yang kamu bayarkan untuk paket terkait. Qinvi tidak bertanggung jawab atas kerugian akibat data yang tidak akurat dari pengguna, atau gangguan layanan pihak ketiga di luar kendali kami.</p>`],
  ['privasi', 'Privasi', `<p>Pemrosesan data pribadi diatur dalam <a href="/kebijakan-privasi/">Kebijakan Privasi</a>.</p>`],
  ['perubahan', 'Perubahan ketentuan', `<p>Kami dapat memperbarui ketentuan ini. Versi terbaru selalu tersedia di halaman ini dengan tanggal pembaruan.</p>`],
  ['hukum', 'Hukum yang berlaku', `<p>Ketentuan ini tunduk pada hukum Republik Indonesia. Perselisihan diselesaikan terlebih dahulu secara musyawarah.</p>`],
  ['kontak', 'Hubungi kami', contactBlock()],
];

export const privacy = ({ version }) => page({
  title: 'Kebijakan Privasi — Qinvi',
  description: 'Kebijakan privasi Qinvi: data yang dikumpulkan, pemrosesan oleh AI, penggunaan Meta Pixel, penyimpanan, dan hak kamu sesuai UU PDP.',
  path: '/kebijakan-privasi/',
  version,
  body: `${pageHero({ crumbs: ['Kebijakan Privasi'], eyebrow: 'Legal', title: 'Kebijakan Privasi' })}
${layout({ sections: privacySections() })}`,
});

export const terms = ({ version }) => page({
  title: 'Syarat & Ketentuan — Qinvi',
  description: 'Syarat & ketentuan penggunaan layanan undangan digital Qinvi, termasuk pemesanan, pembayaran, konten AI, dan penggunaan yang dilarang.',
  path: '/syarat-ketentuan/',
  version,
  body: `${pageHero({ crumbs: ['Syarat & Ketentuan'], eyebrow: 'Legal', title: 'Syarat & Ketentuan' })}
${layout({ sections: termsSections() })}`,
});

export const notFound = ({ version }) => page({
  title: 'Halaman tidak ditemukan — Qinvi',
  description: 'Halaman yang kamu cari tidak ditemukan.',
  path: '/404.html',
  version,
  noindex: true,
  body: `<section class="page-hero center">
  <div class="container">
    <p class="eyebrow">404</p>
    <h1 class="h1">Halaman tidak ditemukan.</h1>
    <p class="lead">Mungkin tautannya sudah berubah. Coba mulai dari beranda atau lihat demo undangan kami.</p>
    <div class="hero-ctas center-row"><a class="btn btn-dark btn-lg" href="/">Ke beranda</a><a class="btn btn-outline btn-lg" href="/demo/">Lihat demo</a></div>
  </div>
</section>`,
});
