import { site } from '../config.mjs';
import { esc, icon, page, ctaBand, poweredBy } from '../layout.mjs';
import {
  waConsult, waConsultEn, stats, categories, portfolio, services, guestTools, reviews, packages, askPrice3d,
} from '../content.mjs';

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return [`${d} ${MONTHS_ID[m - 1]} ${y}`, `${MONTHS_EN[m - 1]} ${d}, ${y}`];
};
const stars = (n, size = '') =>
  `<span class="stars${size ? ' ' + size : ''}" role="img" aria-label="Rating ${n} dari 5">${icon('star', 'filled').repeat(n)}</span>`;
const byNewest = (a, b) => b.date.localeCompare(a.date);
const written = reviews.filter((r) => r.text).sort(byNewest);
const ratingOnly = reviews.filter((r) => !r.text).sort(byNewest);

const aiSteps = [
  {
    icon: 'clipboard',
    title: ['Isi data acara', 'Fill in your event details'],
    desc: [
      'Nama mempelai, tanggal, lokasi, daftar tamu, dan gaya bahasa yang kamu mau — formal, hangat, religius, atau santai.',
      'Couple names, date, venue, guest list, and the tone you want — formal, warm, religious, or casual.',
    ],
  },
  {
    icon: 'pen',
    title: ['AI menulis undangan', 'AI writes the invitation'],
    desc: [
      'Qinvi AI menyusun teks pembuka, doa atau kutipan, love story singkat, dan detail acara sesuai nada yang kamu pilih — dalam Bahasa Indonesia atau Inggris.',
      'Qinvi AI drafts the opening, a prayer or quote, a short love story, and event details in your chosen tone — in Indonesian or English.',
    ],
  },
  {
    icon: 'message-circle',
    title: ['Pesan personal tiap tamu', 'A personal message for every guest'],
    desc: [
      'Untuk setiap nama di daftar tamu, AI membuat pesan WhatsApp yang menyapa secara personal — beda untuk keluarga, sahabat, dan rekan kerja — lengkap dengan link undangan unik.',
      'For every name on your list, the AI writes a WhatsApp message that greets them personally — different for family, friends, and colleagues — with a unique invitation link.',
    ],
  },
  {
    icon: 'layout',
    title: ['Website acara tersusun', 'Your event website, assembled'],
    desc: [
      'AI menyusun halaman undangan di atas tema pilihanmu: cover, mempelai, acara, galeri, RSVP, dan amplop digital — siap dipreview dan direvisi.',
      'The AI assembles your invitation on the theme you pick: cover, couple, events, gallery, RSVP, and digital gift — ready to preview and revise.',
    ],
  },
];

const aiPanes = (t) => [
  // 1. Data acara
  `<div class="ai-form">
    <div class="ai-field"><span class="ai-label">${t(['Nama mempelai', 'Couple names'])}</span><span class="ai-input">Alya Putri &amp; Raka Pratama</span></div>
    <div class="ai-two">
      <div class="ai-field"><span class="ai-label">${t(['Tanggal', 'Date'])}</span><span class="ai-input">${icon('calendar')}${t(['Sabtu, 24 Okt 2026', 'Sat, Oct 24, 2026'])}</span></div>
      <div class="ai-field"><span class="ai-label">${t(['Lokasi', 'Venue'])}</span><span class="ai-input">${icon('map-pin')}Jakarta</span></div>
    </div>
    <div class="ai-field"><span class="ai-label">${t(['Gaya bahasa', 'Tone'])}</span>
      <span class="ai-chips"><span class="ai-chip is-on">${t(['Hangat', 'Warm'])}</span><span class="ai-chip">Formal</span><span class="ai-chip">${t(['Religius', 'Religious'])}</span><span class="ai-chip">${t(['Santai', 'Casual'])}</span></span>
    </div>
    <div class="ai-field"><span class="ai-label">${t(['Daftar tamu', 'Guest list'])}</span><span class="ai-input">${icon('users')}tamu-alya-raka.xlsx · ${t(['324 nama', '324 names'])}</span></div>
    <span class="ai-generate">${icon('sparkles')}${t(['Buat dengan Qinvi AI', 'Generate with Qinvi AI'])}</span>
  </div>`,
  // 2. Teks undangan
  `<div class="ai-out">
    <div class="ai-meta"><span class="ai-tag">${icon('sparkles')}${t(['Ditulis AI', 'AI-written'])}</span><span>${t(['Nada: hangat · Bahasa Indonesia', 'Tone: warm · Indonesian'])}</span></div>
    <article class="ai-doc">
      <p class="ai-kicker">The Wedding of</p>
      <p class="ai-names">Alya &amp; Raka</p>
      <p>${t([
        'Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu di hari bahagia kami.',
        'With grateful hearts, we invite you to join us and give your blessing on our happiest day.',
      ])}</p>
      <p class="ai-quote">${t([
        '“Dua jiwa yang dipertemukan bukan untuk saling melengkapi, tetapi untuk tumbuh bersama.”',
        '“Two souls brought together not to complete each other, but to grow together.”',
      ])}</p>
      <dl class="ai-dl">
        <div><dt>${t(['Akad', 'Ceremony'])}</dt><dd>${t(['Sabtu, 24 Oktober 2026 · 08.00 WIB', 'Saturday, October 24, 2026 · 08:00'])}</dd></div>
        <div><dt>${t(['Resepsi', 'Reception'])}</dt><dd>${t(['Sabtu, 24 Oktober 2026 · 11.00 WIB', 'Saturday, October 24, 2026 · 11:00'])}</dd></div>
        <div><dt>${t(['Lokasi', 'Venue'])}</dt><dd>Jakarta</dd></div>
      </dl>
    </article>
    <div class="ai-actions"><span>${icon('pen')}${t(['Revisi teks', 'Revise copy'])}</span><span>${icon('globe')}${t(['Versi Bahasa Inggris', 'Indonesian version'])}</span></div>
  </div>`,
  // 3. Pesan tamu
  `<div class="ai-out">
    <div class="ai-meta"><span class="ai-tag">${icon('sparkles')}${t(['324 pesan dibuat', '324 messages drafted'])}</span><span>${t(['3 contoh', '3 examples'])}</span></div>
    <ul class="ai-msgs">
      <li><div class="ai-msg-head"><span class="ai-avatar">H</span><span><b>Om Hendra</b><small>${t(['Keluarga', 'Family'])}</small></span><span class="ai-ready">${t(['Siap kirim', 'Ready'])}</span></div>
        <p>${t([
          'Om Hendra yang kami hormati, dengan penuh hormat kami mengundang Om dan keluarga untuk hadir di pernikahan kami. Doa restu Om sangat berarti bagi kami.',
          'Dear Uncle Hendra, we respectfully invite you and your family to our wedding. Your blessing means a great deal to us.',
        ])}</p><span class="ai-link">qinvi.my.id/alya-raka/?to=Om+Hendra</span></li>
      <li><div class="ai-msg-head"><span class="ai-avatar">D</span><span><b>Dinda</b><small>${t(['Sahabat', 'Friend'])}</small></span><span class="ai-ready">${t(['Siap kirim', 'Ready'])}</span></div>
        <p>${t([
          'Dinda! Akhirnya hari itu tiba. Kami pengen banget kamu ada di sana nemenin momen paling penting kami. Jangan lupa isi RSVP ya!',
          'Dinda! The day is finally here. We would love for you to be there for our biggest moment. Don’t forget to RSVP!',
        ])}</p><span class="ai-link">qinvi.my.id/alya-raka/?to=Dinda</span></li>
      <li><div class="ai-msg-head"><span class="ai-avatar">B</span><span><b>Pak Budi</b><small>${t(['Rekan kerja', 'Colleague'])}</small></span><span class="ai-ready">${t(['Siap kirim', 'Ready'])}</span></div>
        <p>${t([
          'Yth. Bapak Budi, dengan hormat kami mengundang Bapak untuk menghadiri resepsi pernikahan kami pada Sabtu, 24 Oktober 2026 di Jakarta.',
          'Dear Mr. Budi, we cordially invite you to our wedding reception on Saturday, October 24, 2026 in Jakarta.',
        ])}</p><span class="ai-link">qinvi.my.id/alya-raka/?to=Pak+Budi</span></li>
    </ul>
  </div>`,
  // 4. Website
  `<div class="ai-out ai-site">
    <div class="ai-meta"><span class="ai-tag">${icon('sparkles')}${t(['Website tersusun', 'Website assembled'])}</span><span>${t(['Tema: Luxury 1', 'Theme: Luxury 1'])}</span></div>
    <div class="ai-site-grid">
      <div class="ai-phone" aria-hidden="true">
        <div class="ai-phone-cover"><span>The Wedding of</span><b>Alya &amp; Raka</b><small>24 · 10 · 2026</small><i>${t(['Buka Undangan', 'Open Invitation'])}</i></div>
        <div class="ai-phone-row"></div><div class="ai-phone-row short"></div><div class="ai-phone-row"></div>
      </div>
      <ul class="ai-sections">
        ${[
          ['Cover & musik pembuka', 'Cover & opening music'],
          ['Profil mempelai', 'Couple profiles'],
          ['Detail acara & peta', 'Event details & map'],
          ['Galeri & love story', 'Gallery & love story'],
          ['RSVP & ucapan', 'RSVP & wishes'],
          ['Amplop digital', 'Digital gift'],
        ].map((s) => `<li>${icon('check')}${t(s)}</li>`).join('')}
      </ul>
    </div>
  </div>`,
];

const heroCard = (t) => `<div class="invite-card anim-in" style="--d:.2s">
  <div class="frame">
    <div class="frame-bg" style="background-image:url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=900&auto=format&fit=crop&q=80')"></div>
    <div class="frame-shade"></div>
    <div class="frame-top"><span>Wedding Invitation</span>${icon('heart', 'filled')}</div>
    <div class="frame-body">
      <p class="frame-names">Alya<br><em>&amp;</em> Raka</p>
      <p class="frame-date">${t(['Sabtu, 24 Okt 2026', 'Sat, Oct 24, 2026'])} <span>|</span> Jakarta</p>
      <div class="frame-btns"><span>Save Date</span><span>RSVP</span></div>
    </div>
  </div>
  <div class="float float-rsvp"><small>Live RSVP</small><p><b>324</b><span>${t(['terkonfirmasi', 'confirmed'])}</span></p></div>
  <div class="float float-ai">${icon('sparkles')}<span>${t(['324 pesan personal ditulis AI', '324 personal messages by AI'])}</span></div>
  <div class="float float-qr"><span class="qr-ico">${icon('qr-code')}</span><span><b>QR Check-in</b><small>One-time scan</small></span></div>
</div>`;

const qrMini = () => `<div class="mini-qr" aria-hidden="true">
  <div class="mini-qr-top"><small>THE WEDDING OF</small><b>Namira &amp; Adit</b><small>14 · 09 · 2025</small></div>
  <div class="mini-qr-body"><div><small>Kepada Yth.</small><b>Bapak/Ibu Tamu</b><small>Minggu, 14 Sep 2025</small></div><span class="mini-qr-code">${icon('qr-code')}</span></div>
  <div class="mini-qr-foot"><b>qinvi</b><small>Mohon bawa kartu ini</small></div>
</div>`;

const greetingMini = () => `<div class="mini-greet" aria-hidden="true">
  <div><small>Selamat datang</small><b>Haruka &amp; Suzuki</b><small>03 Oktober 2026</small></div>
  <div class="mini-greet-guest"><small>Kepada Yth.</small><b>Ms. Monica Carlina</b><span>VIP Guest</span></div>
</div>`;

function servicePanel(s, t, hidden) {
  const d = s.detail;
  const highlights = d.highlights[0].preview
    ? `<div class="grid md-2 lg-3">${d.highlights.map((h, i) => `<div class="hl">
        <div class="hl-line"><span class="idx accent">0${i + 1}</span><span class="rule"></span><span class="hl-tag">${h.tag}</span></div>
        <h4>${t(h.title)}</h4>
        <div class="hl-media">${h.preview === 'qr-card' ? qrMini() : h.preview === 'greeting' ? greetingMini()
          : `<img src="${h.preview}" alt="${esc(h.title[0])}" loading="lazy" data-zoom="${h.preview}" class="zoomable">`}</div>
        <p>${t(h.desc)}</p>
      </div>`).join('')}</div>`
    : `<div class="grid sm-2 lg-4">${d.highlights.map((h, i) => `<div class="hl">
        <div class="hl-top"><span class="icon-ring sm">${icon(h.icon)}</span><span class="idx">0${i + 1}</span></div>
        <h4>${t(h.title)}</h4>
        <p>${t(h.desc)}</p>
      </div>`).join('')}</div>`;
  return `<div class="svc-panel" id="svc-${s.key}" data-svc-panel="${s.key}"${hidden ? ' hidden' : ''}>
    <div class="panel-head">
      <p class="eyebrow">${t(d.eyebrow)}</p>
      <h3 class="h3 lg">${t(d.title)}</h3>
      <p>${t(d.desc)}</p>
      <ul class="checks">${d.checklist.map((c) => `<li class="check-pill">${icon('check')}${t(c)}</li>`).join('')}</ul>
    </div>
    ${highlights}
  </div>`;
}

const portfolioCard = (p, t, hidden) => `<article class="p-card" data-pf-cat="${p.category}"${hidden ? ' hidden' : ''}>
  <div class="p-thumb"><img src="${p.image}" alt="Preview desain undangan ${esc(p.title)}" loading="lazy">${p.special ? `<span class="p-cat special">${t(['Harga khusus', 'Special price'])}</span>` : ''}</div>
  <h3>${esc(p.title)}</h3>
  <p>${t(p.desc)}</p>
  <div class="p-actions">
    <a class="p-link" href="${p.link}" target="_blank" rel="noopener">Live Preview ${icon('arrow-right')}</a>
    ${p.special ? `<a class="p-ask" href="${p.askLink}" target="_blank" rel="noopener">${t(['Tanya harga', 'Ask price'])}</a>` : ''}
  </div>
</article>`;

// Banner "Tema 3D — harga khusus" untuk bagian harga (beranda & /harga/).
export const special3dBanner = (t) => {
  const thumbs = portfolio.filter((p) => p.special).slice(0, 4);
  if (!thumbs.length) return ''; // tema 3D sedang disembunyikan (SHOW_3D)
  return `<div class="special-banner reveal">
  <div class="special-text">
    <p class="eyebrow">${t(['Tema 3D', '3D Themes'])}</p>
    <h3 class="h3 lg">${t(['Tema 3D & envelope premium — harga khusus', 'Premium 3D & envelope themes — special pricing'])}</h3>
    <p>${t([
      `${thumbs.map((p) => p.title).slice(0, 3).join(', ')}, dan tema 3D lainnya memiliki harga khusus di luar paket di atas. Hubungi kami untuk penawaran sesuai tema dan kebutuhan acaramu.`,
      `${thumbs.map((p) => p.title).slice(0, 3).join(', ')} and other 3D themes have special pricing outside the packages above. Contact us for a quote based on the theme and your event.`,
    ])}</p>
    <div class="special-ctas">
      <a class="btn btn-dark" href="/demo/#demo-3d">${t(['Lihat demo 3D', 'View 3D demos'])} ${icon('arrow-right')}</a>
      <a class="btn btn-outline-dark" href="${askPrice3d}" target="_blank" rel="noopener">${t(['Tanya harga tema 3D', 'Ask about 3D pricing'])}</a>
    </div>
  </div>
  <div class="special-thumbs" aria-hidden="true">${thumbs.map((p) => `<img src="${p.image}" alt="" loading="lazy">`).join('')}</div>
</div>`;
};

export const planCard = (pkg, t, { i18n = false } = {}) => `<div class="plan${pkg.badge ? ' featured' : ''}">
  ${pkg.badge ? `<span class="plan-badge">${t(pkg.badge)}</span>` : ''}
  <div class="plan-body">
    <p class="plan-name">${t(pkg.name)}</p>
    <p class="plan-price"><b>${pkg.priceValue ? 'Rp ' : ''}${pkg.price}</b><span>/ ${t(pkg.period)}</span></p>
    <p class="plan-desc">${t(pkg.desc)}</p>
    <hr>
    <ul>${pkg.features.map(([label, on]) => `<li${on ? '' : ' class="off"'}>${icon(on ? 'check' : 'x')}<span>${t(label)}</span>${on ? '' : '<span class="sr-only"> (tidak termasuk)</span>'}</li>`).join('')}</ul>
  </div>
  <a class="btn ${pkg.badge ? 'btn-accent' : 'btn-outline-dark'} btn-block" href="${pkg.ctaLink}" target="_blank" rel="noopener">${t(pkg.cta)}</a>
</div>`;

const body = (t) => {
  const firstCat = categories.find((c) => portfolio.some((p) => p.category === c.key)).key;
  const tabs = categories.filter((c) => portfolio.some((p) => p.category === c.key));
  return `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <p class="badge-dot anim-in">${t([`Est. ${site.foundedYear} · Platform undangan digital berbasis AI`, `Est. ${site.foundedYear} · AI-powered digital invitation platform`])}</p>
      <h1 class="h1 anim-in" style="--d:.08s">${t(['Menemani awal perjalanan cintamu, dengan bantuan AI.', 'A digital beginning for your love story, powered by AI.'])}</h1>
      <p class="lead anim-in" style="--d:.16s">${t([
        'Qinvi adalah platform undangan pernikahan digital berbasis AI. Cukup isi data acara — AI kami menulis teks undangan, membuat pesan personal untuk setiap tamu, dan menyusun website acaramu. Lengkap dengan RSVP, QR check-in, dan manajemen tamu.',
        'Qinvi is an AI-powered digital wedding invitation platform. Just fill in your event details — our AI writes the invitation, crafts a personal message for every guest, and builds your event website. Complete with RSVP, QR check-in, and guest management.',
      ])}</p>
      <div class="hero-ctas anim-in" style="--d:.24s">
        <a class="btn btn-dark btn-lg" href="${waConsult}" data-en-href="${esc(waConsultEn)}" target="_blank" rel="noopener">${t(['Mulai Diskusi', 'Start a Discussion'])} ${icon('arrow-right')}</a>
        <a class="btn btn-outline btn-lg" href="/demo/">${t(['Lihat Demo Undangan', 'View Invitation Demos'])}</a>
      </div>
      <ul class="pills anim-in" style="--d:.32s">${stats.map((s) => `<li class="pill">${t(s)}</li>`).join('')}</ul>
    </div>
    ${heroCard(t)}
  </div>
</section>

<section id="ai" class="section ai-section">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">${t(['Qinvi AI · AI-native sejak awal', 'Qinvi AI · AI-native from day one'])}</p>
      <h2 class="h2">${t(['Isi data acara. AI kami menyiapkan sisanya.', 'Fill in your details. Our AI handles the rest.'])}</h2>
      <p class="desc">${t([
        'Dari satu formulir sederhana, Qinvi AI menulis undangan, membuat pesan personal untuk setiap tamu, dan menyusun website acaramu. Kamu tinggal meninjau, merevisi, lalu membagikannya.',
        'From one simple form, Qinvi AI writes your invitation, crafts a personal message for each guest, and assembles your event website. You just review, revise, and share.',
      ])}</p>
      <p class="powered-wrap">${poweredBy()}</p>
    </div>
    <div class="ai-grid">
      <div class="ai-steps" role="tablist" aria-label="Alur Qinvi AI">
        ${aiSteps.map((s, i) => `<button type="button" class="ai-step${i === 0 ? ' is-active' : ''}" role="tab" id="ai-tab-${i}" aria-controls="ai-pane-${i}" aria-selected="${i === 0}" data-ai-step="${i}">
          <span class="ai-num">0${i + 1}</span>
          <span><span class="ai-step-title">${t(s.title)}</span><span class="ai-step-desc">${t(s.desc)}</span></span>
          <span class="ai-bar" aria-hidden="true"></span>
        </button>`).join('')}
      </div>
      <figure class="ai-window reveal">
        <div class="ai-chrome"><span class="dots"><i></i><i></i><i></i></span><span>Qinvi AI</span><span class="ai-live">${icon('sparkles')}${t(['Contoh hasil', 'Sample output'])}</span></div>
        ${site.aiDemoVideo
          ? `<video class="ai-video" src="${site.aiDemoVideo}" autoplay muted loop playsinline controls></video>`
          : aiPanes(t).map((html, i) => `<div class="ai-pane${i === 0 ? ' is-active' : ''}" role="tabpanel" id="ai-pane-${i}" aria-labelledby="ai-tab-${i}" data-ai-pane="${i}">${html}</div>`).join('')}
        <figcaption>${t([
          'Ilustrasi alur Qinvi AI dengan data contoh. Semua hasil AI bisa kamu revisi sebelum dibagikan.',
          'Illustration of the Qinvi AI flow with sample data. Every AI output can be revised before it is shared.',
        ])}</figcaption>
      </figure>
    </div>
    <ul class="ai-proof grid md-3">
      <li class="reveal">${icon('globe')}<span><b>${t(['Bahasa Indonesia & Inggris', 'Indonesian & English'])}</b>${t(['Teks undangan dan pesan tamu bisa dibuat dalam dua bahasa.', 'Invitation copy and guest messages in both languages.'])}</span></li>
      <li class="reveal">${icon('pen')}<span><b>${t(['Kamu tetap pegang kendali', 'You stay in control'])}</b>${t(['Setiap hasil AI bisa diedit sebelum dipublikasikan atau dikirim.', 'Every AI output can be edited before it is published or sent.'])}</span></li>
      <li class="reveal">${icon('user-check')}<span><b>${t(['Ditinjau tim Qinvi', 'Reviewed by the Qinvi team'])}</b>${t(['Tim kami memeriksa undangan sebelum link dibagikan ke tamu.', 'Our team checks the invitation before links go out to guests.'])}</span></li>
    </ul>
  </div>
</section>

<section id="layanan" class="section">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">${t(['Layanan', 'Services'])}</p>
      <h2 class="h2">${t(['Terima beres, dari undangan sampai tamu datang.', 'Everything handled, from invitation to guest arrival.'])}</h2>
      <p class="desc">${t([
        'Pilih alur yang sesuai kebutuhan: cukup undangan website, tambah RSVP, atau lengkap dengan guest management di hari acara.',
        'Choose the flow that fits your event: website invitation only, RSVP add-on, or complete guest management for the wedding day.',
      ])}</p>
    </div>
    <div class="grid sm-2 lg-4">
      ${services.map((s, i) => `<div class="svc reveal${i === 0 ? ' is-active' : ''}">
        <div class="svc-top"><span class="icon-ring">${icon(s.icon)}</span><span class="idx">0${i + 1}</span></div>
        <h3 class="h3">${t(s.title)}</h3>
        <p>${t(s.desc)}</p>
        <a class="svc-btn" href="#svc-${s.key}" data-svc="${s.key}" aria-expanded="${i === 0}">${t(['Pelajari', 'Learn More'])} ${icon('chevron-right')}</a>
      </div>`).join('')}
    </div>
    ${services.map((s, i) => servicePanel(s, t, i !== 0)).join('')}
  </div>
</section>

<section id="fitur" class="section dark">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">${t(['Fitur Unlimited', 'Unlimited Features'])}</p>
      <h2 class="h2">${t(['Buat tamu merasa lebih spesial.', 'Make every guest feel more special.'])}</h2>
      <p class="desc">${t([
        'Dari nama tamu personal sampai laporan acara, semua dibuat agar pengalaman tamu lebih hangat dan persiapanmu lebih tenang.',
        'From personalized guest names to event reports, every feature is designed to create a warm guest experience and calmer preparation.',
      ])}</p>
    </div>
    <div class="grid sm-2 lg-4">
      ${guestTools.map((g) => `<div class="tool reveal">
        <div class="tool-top">${icon(g.icon)}${g.comingSoon ? `<span class="soon">${t(['Segera Hadir', 'Coming Soon'])}</span>` : ''}</div>
        <h3>${t(g.title)}</h3>
        <p>${t(g.desc)}</p>
      </div>`).join('')}
    </div>
  </div>
</section>

<section id="portofolio" class="section">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">${t(['Desain & Demo', 'Designs & Demos'])}</p>
      <h2 class="h2">${t(['Temukan inspirasi desain, lalu wujudkan versimu sendiri.', 'Find design inspiration, then make it uniquely yours.'])}</h2>
      <p class="desc">${t([
        `${Math.floor(portfolio.length / 10) * 10}+ desain siap pakai. Klik <b>Live Preview</b> untuk membuka demo undangan langsung di browser.`,
        `${Math.floor(portfolio.length / 10) * 10}+ ready-made designs. Click <b>Live Preview</b> to open a live invitation demo in your browser.`,
      ])}</p>
    </div>
    <div class="tabs" role="tablist" aria-label="Kategori desain">
      ${tabs.map((c) => `<button type="button" class="tab" role="tab" aria-selected="${c.key === firstCat}" data-pf-tab="${c.key}">${c.label}</button>`).join('')}
    </div>
    <div class="grid md-3 pf-grid">
      ${portfolio.map((p) => portfolioCard(p, t, p.category !== firstCat)).join('')}
    </div>
    <div class="center mt-48"><a class="btn btn-outline" href="/demo/">${t(['Lihat Semua Demo', 'See All Demos'])} ${icon('arrow-right')}</a></div>
  </div>
</section>

<section id="harga" class="section border-b">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">${t(['Harga Paket', 'Packages & Pricing'])}</p>
      <h2 class="h2">${t(['Pilihan Paket Transparan', 'Transparent Pricing Plans'])}</h2>
      <p class="desc">${t([
        'Satu kali bayar tanpa biaya tersembunyi. Qinvi AI sudah termasuk di semua paket.',
        'One-time payment with no hidden fees. Qinvi AI is included in every package.',
      ])}</p>
    </div>
    <div class="plans">${packages.map((p) => planCard(p, t)).join('')}</div>
    ${special3dBanner(t)}
    <div class="center mt-48"><a class="btn btn-outline" href="/harga/">${t(['Bandingkan paket & FAQ', 'Compare packages & FAQ'])} ${icon('arrow-right')}</a></div>
  </div>
</section>

<section id="testimoni" class="section">
  <div class="container">
    <div class="section-head left reveal">
      <p class="eyebrow">${t(['Ulasan Pembeli', 'Buyer Reviews'])}</p>
      <h2 class="h2">${t(['Dipercaya untuk hari yang tidak bisa diulang.', 'Trusted for a day that cannot be repeated.'])}</h2>
      <p class="desc">${t([
        'Ulasan asli dari pembeli Qinvi di Shopee, ditampilkan apa adanya tanpa diedit.',
        'Real reviews from Qinvi buyers on Shopee, shown exactly as written.',
      ])}</p>
    </div>
    <div class="grid lg-3">
      ${written.map((r) => `<figure class="quote-card reveal">
        ${stars(r.rating)}
        ${r.aspect ? `<p class="review-aspect">${esc(r.aspect)}</p>` : ''}
        <blockquote>“${esc(r.text)}”</blockquote>
        <figcaption><b>${esc(r.user)}</b><span>${t(['Pembeli Shopee', 'Shopee buyer'])} · ${esc(r.product)} · ${t(fmtDate(r.date))}</span></figcaption>
      </figure>`).join('')}
    </div>
    ${ratingOnly.length ? `<div class="rating-band reveal">
      <p class="rating-band-title">${t([`${ratingOnly.length} pembeli lain juga memberi bintang 5`, `${ratingOnly.length} more buyers also gave 5 stars`])}</p>
      <ul>${ratingOnly.map((r) => `<li><b>${esc(r.user)}</b>${stars(r.rating, 'sm')}<span>${esc(r.product)} · ${t(fmtDate(r.date))}</span></li>`).join('')}</ul>
    </div>` : ''}
    ${site.social.shopee ? `<div class="center mt-48"><a class="btn btn-outline" href="${site.social.shopee}" target="_blank" rel="noopener">${t(['Lihat semua ulasan di Shopee', 'See all reviews on Shopee'])} ${icon('arrow-right')}</a></div>` : ''}
  </div>
</section>

${ctaBand(t)}`;
};

export default ({ version }) => page({
  title: 'Qinvi — AI-Powered Digital Wedding Invitation',
  path: '/',
  i18n: true,
  version,
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Qinvi',
      url: site.url,
      inLanguage: 'id-ID',
      publisher: { '@id': `${site.url}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Qinvi',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      description: site.description,
      url: site.url,
      publisher: { '@id': `${site.url}/#organization` },
      offers: packages.filter((p) => p.priceValue).map((p) => ({
        '@type': 'Offer',
        name: p.name[0],
        price: String(p.priceValue),
        priceCurrency: 'IDR',
        url: `${site.url}/harga/`,
      })),
    },
  ],
  body,
});
