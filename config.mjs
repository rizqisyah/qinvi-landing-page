// Data bisnis Qinvi — satu-satunya tempat untuk mengubah info perusahaan.
// Field yang dikosongkan ('') tidak ditampilkan di website, dan `node build.mjs`
// akan menampilkan peringatan untuk field penting yang masih kosong.

export const site = {
  name: 'Qinvi',
  url: 'https://qinvi.id',
  title: 'Qinvi — AI-Powered Digital Wedding Invitation',
  description:
    'Undangan digital premium berbasis AI: isi undangan, pesan personal untuk tamu, dan website acara dibuat otomatis. Lengkap dengan RSVP & QR check-in.',
  foundedYear: 2023,
  foundedDate: '2023-09-01', // tampil sebagai "1 September 2023"
  foundedDateLabel: '1 September 2023',

  founder: {
    name: 'Rizqi Syah Putra',
    role: 'Founder & CEO',
    linkedin: '', // contoh: 'https://www.linkedin.com/in/username'
    photo: '', // opsional: '/img/founder.jpg' — kalau kosong tampil inisial
  },

  email: 'rizqisyah48@qinvi.id', // pastikan mailbox ini aktif
  whatsapp: '62895358390756',
  city: '', // contoh: 'Jakarta Selatan, DKI Jakarta'
  address: '', // opsional: alamat lengkap kantor/studio

  legal: {
    entity: '', // contoh: 'CV Qinvi Digital Indonesia' — kosongkan kalau belum ada
    nib: '', // Nomor Induk Berusaha dari OSS — kosongkan kalau belum ada
  },

  social: {
    instagram: 'https://www.instagram.com/qinvi.id', // contoh: 'https://www.instagram.com/qinvi.id'
    tiktok: 'https://www.tiktok.com/@qinvi.id', // contoh: 'https://www.tiktok.com/@qinvi.id'
    shopee: 'https://shopee.co.id/qinvi.id', // toko + ulasan pembeli
  },

  // Model AI yang menjalankan Qinvi AI — tampil sebagai "Powered by Claude".
  aiProvider: { name: 'Claude', company: 'Anthropic', url: 'https://www.anthropic.com/claude' },

  // Opsional: rekaman layar alur Qinvi AI (mp4). Kalau diisi, tampil di bagian AI.
  aiDemoVideo: '', // contoh: '/media/qinvi-ai-demo.mp4'

  ogImage: 'https://qinvi.id/wa-thumbnail.png',
  metaPixelId: '28054718977461377',
  facebookDomainVerification: '1dcp483pjffhs84dglx6lfet2i64vo',
};

// Tujuan upload `node deploy.mjs`. Folder `dir` = root nginx untuk qinvi.id
// (cek di VPS: grep -R "root" /etc/nginx/sites-enabled/).
export const deploy = {
  host: 'root@vps.qinvi.id', // contoh: 'root@103.123.45.67'
  dir: '/var/www/fe/landingpage',
  port: 22,
};

export const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const waDisplay = (n = site.whatsapp) =>
  `+${n.slice(0, 2)} ${n.slice(2, 5)}-${n.slice(5, 9)}-${n.slice(9)}`;

export const location = () => site.city || 'Indonesia';
