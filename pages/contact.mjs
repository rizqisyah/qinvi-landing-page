import { site, wa, waDisplay, location } from '../config.mjs';
import { esc, icon, page, pageHero } from '../layout.mjs';
import { packages } from '../content.mjs';

const body = () => `
${pageHero({
  crumbs: ['Kontak'],
  eyebrow: 'Kontak',
  title: 'Ngobrol dengan tim Qinvi.',
  lead: 'Tanya paket, minta demo Qinvi AI, atau konsultasi konsep undangan. Cara tercepat adalah lewat WhatsApp.',
})}

<section class="section-tight">
  <div class="container">
    <div class="grid md-3">
      <div class="contact-card">
        <span class="icon-ring">${icon('message-circle')}</span>
        <p class="label">WhatsApp Bisnis</p>
        <p class="value">${waDisplay()}</p>
        <p>Konsultasi paket, desain, dan demo fitur.</p>
        <a class="btn btn-dark" href="${wa('Halo Qinvi, saya ingin konsultasi undangan digital')}" target="_blank" rel="noopener">Chat WhatsApp ${icon('arrow-right')}</a>
      </div>
      <div class="contact-card">
        <span class="icon-ring">${icon('mail')}</span>
        <p class="label">Email</p>
        <p class="value">${site.email}</p>
        <p>Untuk kerja sama, partnership, dan pertanyaan bisnis.</p>
        <a class="btn btn-outline-dark" href="mailto:${site.email}">Kirim email ${icon('arrow-right')}</a>
      </div>
      <div class="contact-card">
        <span class="icon-ring">${icon('map-pin')}</span>
        <p class="label">Lokasi</p>
        <p class="value">${esc(location())}</p>
        ${site.address ? `<p>${esc(site.address)}</p>` : ''}
        <p>Melayani pasangan di seluruh Indonesia secara online.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <p class="eyebrow">Ceritakan Acaramu</p>
      <h2 class="h2">Dapatkan rekomendasi paket dalam satu chat.</h2>
      <p class="lead mt-24">Isi formulir singkat ini. Kami akan membuka WhatsApp dengan pesan yang sudah tersusun, jadi kamu tinggal menekan kirim.</p>
      <dl class="facts mt-32">
        <div><dt>Perusahaan</dt><dd>${site.legal.entity ? esc(site.legal.entity) : 'Qinvi'}</dd></div>
        ${site.legal.nib ? `<div><dt>NIB</dt><dd>${esc(site.legal.nib)}</dd></div>` : ''}
        <div><dt>Founder & CEO</dt><dd>${esc(site.founder.name)}</dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
        <div><dt>WhatsApp</dt><dd>${waDisplay()}</dd></div>
      </dl>
    </div>
    <form class="form card-pad" data-wa-form="${site.whatsapp}">
      <div class="field"><label for="f-nama">Nama kamu</label><input id="f-nama" name="nama" autocomplete="name" required></div>
      <div class="two">
        <div class="field"><label for="f-tanggal">Tanggal acara</label><input id="f-tanggal" name="tanggal" type="date"></div>
        <div class="field"><label for="f-kota">Kota acara</label><input id="f-kota" name="kota" autocomplete="address-level2"></div>
      </div>
      <div class="two">
        <div class="field"><label for="f-tamu">Perkiraan jumlah tamu</label><input id="f-tamu" name="tamu" inputmode="numeric"></div>
        <div class="field"><label for="f-paket">Paket yang diminati</label>
          <select id="f-paket" name="paket"><option value="">Belum tahu</option>${packages.map((p) => `<option>${p.name[0]}</option>`).join('')}</select>
        </div>
      </div>
      <div class="field"><label for="f-pesan">Catatan</label><textarea id="f-pesan" name="pesan" placeholder="Konsep desain, kebutuhan RSVP, atau pertanyaan lain"></textarea></div>
      <button class="btn btn-dark btn-lg" type="submit">${icon('message-circle')}Kirim via WhatsApp</button>
      <p class="form-note">Data formulir tidak disimpan di website — hanya dipakai untuk menyusun pesan WhatsApp.</p>
    </form>
  </div>
</section>`;

export default ({ version }) => page({
  title: 'Kontak — Qinvi',
  description: `Hubungi Qinvi: WhatsApp bisnis ${waDisplay()}, email ${site.email}. Konsultasi gratis paket undangan digital berbasis AI.`,
  path: '/kontak/',
  active: 'kontak',
  version,
  jsonld: [{
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Kontak Qinvi',
    url: `${site.url}/kontak/`,
    about: { '@id': `${site.url}/#organization` },
  }],
  body,
});
