// Konten bersama. Teks dua bahasa ditulis sebagai [indonesia, english].
import { wa } from './config.mjs';

export const waConsult = wa('Halo Qinvi, saya ingin tanya-tanya tentang pricelist undangan digital');
export const waConsultEn = wa("Hello Qinvi, I'd like to ask about the pricelist for digital invitations");

export const stats = [
  ['1K+ Pasangan', '1K+ Couples'],
  ['3+ Negara', '3+ Countries'],
  ['24/7 Preview', '24/7 Preview'],
];

// ---------- Portofolio / demo ----------

export const categories = [
  { key: '3d', label: '3D' },
  { key: 'spesial', label: 'Spesial' },
  { key: 'minimalis', label: 'Minimalis' },
  { key: 'motion', label: 'Motion' },
  { key: 'exclusive', label: 'Exclusive' },
  { key: 'elegant', label: 'Elegant' },
  { key: 'vintage', label: 'Vintage' },
  { key: 'flower', label: 'Flower' },
  { key: 'fixed', label: 'Fixed' },
  { key: 'culture', label: 'Culture' },
  { key: 'garden', label: 'Garden' },
];

const D = 'https://qinvi.my.id';
const WP = `${D}/wp-content/uploads`;
const KATALOG = 'https://qinvi-worker.kesone01.workers.dev/album/2026/katalog';
const Q = 'https://qinvi.id';
const P = '/img/portfolio';

// [kategori, judul, gambar, link demo, deskripsi ID, deskripsi EN]
// Kategori '3d' memakai harga khusus (badge + tombol tanya harga).
const rows = [
  ['3d', 'Javanese Heritage', `${P}/3d-javanese-heritage.jpeg`, `${Q}/TemaJawa/demo-3d-jawa`, 'Lanskap pegunungan dan pendopo Jawa bergaya lukisan, dibingkai bunga-bunga merah yang megah.', 'A painted landscape of mountains and a Javanese pendopo, framed by lavish red blossoms.'],
  ['3d', 'Bridgerton Enchanted Garden', `${P}/3d-bridgerton.jpeg`, `${Q}/TemaBridgerton/demo-bridgerton`, 'Kastil bergaya Bridgerton dengan taman topiari dan monogram klasik untuk kesan anggun ala era Regency.', 'A Bridgerton-style castle with topiary gardens and a classic monogram for an elegant Regency feel.'],
  ['3d', 'Timeless Forest', `${P}/3d-timeless-forest.jpeg`, `${Q}/TemaTimelessForest/tema-timeless-forest`, 'Foto pasangan bernuansa hutan dengan tipografi klasik dan kilau cahaya yang romantis.', 'A forest-toned couple photo with classic typography and a romantic, glowing touch.'],
  ['3d', 'Pink Royal Dream', `${P}/3d-pink-royal-dream.jpeg`, `${Q}/TemaPinkRoyalDream/romeo-juliet`, 'Amplop pink bersegel lilin dengan siluet angsa, foto polaroid pasangan, dan bingkai bunga pastel yang lembut.', 'A pink wax-sealed envelope with a swan silhouette, a polaroid of the couple, and soft pastel florals.'],
  ['3d', 'Blushing Garden',`${P}/3d-blushing-garden.jpeg`, `${Q}/TemaBlusingGarden/indah-budi?to=AN001`, 'Gerbang taman penuh bunga dengan monogram pastel, menghadirkan nuansa romantis dan segar.', 'A flower-filled garden arch with a pastel monogram for a fresh, romantic mood.'],
  ['3d', 'White & Olive Envelope', `${P}/3d-white-olive-envelope.jpeg`, `${Q}/TemaEnvelop/demo-envelop`, 'Amplop hijau olive dengan segel lilin dan calla lily yang dibuka tamu dengan sekali klik.', 'An olive-green envelope with a wax seal and calla lily that guests open with a single click.'],
  ['3d', 'Red Envelope', `${P}/3d-red-envelope.jpeg`, `${Q}/TemaEnvelopRed/demo-envelop-red`, 'Amplop beludru merah marun berenda dengan segel emas, mewah dan klasik.', 'A lace-trimmed maroon velvet envelope with a gold seal, luxurious and classic.'],
  ['3d', 'Blue Bridgerton Envelope', `${P}/3d-blue-bridgerton-envelope.jpeg`, `${Q}/TemaEnvelopBlue/ahmad-salma`, 'Amplop biru berornamen renda ala era Regency di atas latar air yang tenang.', 'A blue, lace-ornamented Regency-style envelope over a calm water backdrop.'],
  // Tema Spesial: master Undangan AI (qinvi.my.id), demo = undangan contoh dengan data fiktif.
  ['spesial', 'Hand Drawing', `${P}/spesial-hand-drawing.jpeg`, `${D}/hand-drawing-v4/`, 'Ilustrasi gambar tangan bergaya line-art marun di atas latar krem hangat, manis dan personal untuk pasangan modern.', 'Hand-drawn maroon line-art illustrations over a warm cream backdrop, sweet and personal for modern couples.'],
  ['spesial', 'Pink Matcha', `${P}/spesial-pink-matcha.jpeg`, `${D}/bagas-dan-nadia/`, 'Amplop hijau matcha berenda di atas latar sutra pink dengan segel lilin pastel dan rangkaian bunga lembut.', 'A lace-trimmed matcha-green envelope over soft pink silk with a pastel wax seal and delicate blooms.'],
  ['spesial', 'Velvet Noir Photobooth', `${P}/spesial-velvet-noir-photobooth.jpeg`, `${D}/aurelia-dan-keenan/`, 'Amplop merah marun beludru dengan aksen piringan hitam, kartu RSVP bersegel lilin, dan kolase photobooth monokrom.', 'A deep maroon velvet envelope with vinyl accents, a wax-sealed RSVP card, and a monochrome photobooth collage.'],
  ['spesial', 'Ruby Seal', `${P}/spesial-ruby-seal.jpeg`, `${D}/salma-dan-rizky/`, 'Amplop krem bersegel lilin merah marun dengan bingkai bunga, dibuka tamu dengan menyentuh segelnya.', 'A cream envelope with a maroon wax seal and floral frame that guests open by tapping the seal.'],
  ['spesial', 'Graphite Bloom', `${P}/spesial-graphite-bloom.jpeg`, `${D}/alika-dan-reza/`, 'Nuansa gelap grafit dengan bingkai lengkung emas, bunga putih, dan animasi yang muncul perlahan satu per satu.', 'A dark graphite mood with a gold arch frame, white blooms, and animations that appear slowly one by one.'],
  ['spesial', 'Wine Rose', `${P}/spesial-wine-rose.jpeg`, `${D}/bima-dan-anindya/`, 'Mawar merah anggur dan pink lembut di atas latar terang, romantis dan hangat.', 'Wine-red and soft pink roses over a light backdrop, romantic and warm.'],
  ['spesial', 'Midnight Peony', `${P}/spesial-midnight-peony.jpeg`, `${D}/daffa-dan-shafira/`, 'Biru malam dengan peony cat air dan nama pasangan bergaya tanda tangan, anggun dan tenang.', 'Midnight blue with watercolor peonies and signature-style names, graceful and calm.'],
  ['spesial', 'Charcoal Rose', `${P}/spesial-charcoal-rose.jpeg`, `${D}/fajar-dan-alya/`, 'Latar arang dengan mawar krem dan daun eucalyptus cat air yang bergoyang lembut.', 'A charcoal backdrop with cream roses and watercolor eucalyptus that sway gently.'],
  ['spesial', 'Navy Bloom', `${P}/spesial-navy-bloom.jpeg`, `${D}/arkan-dan-salsa/`, 'Bunga cat air biru navy dan putih dengan animasi mekar saat tamu menggulir halaman.', 'Navy and white watercolor florals that bloom as guests scroll through the page.'],
  ['spesial', 'Boho Blush', `${P}/spesial-boho-blush.jpeg`, `${D}/raka-dan-nadia/`, 'Gaya boho bernuansa krem dan mocha dengan bunga peach dan rumput pampas.', 'A boho style in cream and mocha with peach blossoms and pampas grass.'],
  ['spesial', 'Doodle Love', `${P}/spesial-doodle-love.jpeg`, `${D}/laras-dan-dimas/`, 'Ilustrasi doodle yang ceria dengan tulisan yang muncul seperti diketik, cocok untuk pasangan yang santai dan playful.', 'Cheerful doodle illustrations with text that types itself out, perfect for laid-back, playful couples.'],
  ['spesial', 'Exclusive Noir', `${P}/spesial-exclusive-noir.jpeg`, `${D}/arya-dan-kirana/`, 'Tampilan gelap sinematik dengan video latar, tipografi klasik, dan galeri foto yang bisa digeser.', 'A dark cinematic look with a background video, classic typography, and a swipeable photo gallery.'],
  ['spesial', 'Envelope No Photo', `${P}/spesial-envelop-no-photo.jpeg`, `${D}/dimas-dan-nadia/`, 'Amplop bersegel lilin di atas merah marun, tanpa foto mempelai untuk pasangan yang ingin tetap privat.', 'A wax-sealed envelope over deep maroon, with no couple photos for those who prefer privacy.'],
  ['minimalis', 'Luxury 1',`${WP}/2026/06/1.jpg`, `${D}/fl-luxary-1/`, 'Desain luxury minimalis dengan komposisi elegan, cocok untuk undangan yang terasa modern dan berkelas.', 'A luxury minimalist design with an elegant composition, perfect for a modern and refined wedding invitation.'],
  ['minimalis', 'Luxury 2', `${WP}/2026/06/2.jpg`, `${D}/fl-luxary-2/`, 'Tampilan clean dengan sentuhan mewah yang menonjolkan foto, detail acara, dan cerita pasangan secara rapi.', "A clean layout with premium touches that highlights photos, event details, and the couple's story beautifully."],
  ['minimalis', 'Luxury 3', `${WP}/2026/06/3.jpg`, `${D}/fl-luxary-3/`, 'Konsep premium bernuansa simpel, menghadirkan kesan hangat, eksklusif, dan mudah dinikmati tamu.', 'A simple premium concept that feels warm, exclusive, and effortless for guests to enjoy.'],
  ['minimalis', 'Luxury 4', `${WP}/2026/06/4.jpg`, `${D}/fl-luxary-4`, 'Layout minimalis elegan dengan alur informasi yang jelas untuk membagikan momen pernikahan secara profesional.', 'An elegant minimalist layout with a clear information flow for sharing wedding moments professionally.'],
  ['minimalis', 'Luxury 5', `${WP}/2026/06/5.jpg`, `${D}/fl-luxary-5`, 'Desain lembut dan refined, ideal untuk pasangan yang menginginkan undangan digital simpel namun tetap istimewa.', 'A soft and refined design, ideal for couples who want a simple yet memorable digital invitation.'],
  ['minimalis', 'Luxury 6', `${WP}/2026/03/6.jpg`, `${D}/fl-luxary-6`, 'Gaya minimalis modern dengan fokus pada keterbacaan, foto pasangan, dan pengalaman tamu yang nyaman.', 'A modern minimalist style focused on readability, couple photos, and a comfortable guest experience.'],
  ['motion', 'Motion Palembang', `${WP}/2026/03/motion-palembang.jpg`, `${D}/fl-motion-palembang-new/`, 'Undangan motion bernuansa Palembang dengan visual dinamis yang membawa sentuhan budaya terasa lebih hidup.', 'A Palembang-inspired motion invitation with dynamic visuals that bring cultural details to life.'],
  ['motion', 'Motion Jawa', `${WP}/2026/03/motion-jawa.jpg`, `${D}/fl-motion-jawa-new/`, 'Tema motion Jawa dengan animasi halus, nuansa tradisional, dan penyajian detail acara yang terasa anggun.', 'A Javanese motion theme with smooth animation, traditional nuance, and elegant event presentation.'],
  ['motion', 'Motion Sunda', `${WP}/2026/03/motion-sunda.jpg`, `${D}/fl-motion-sunda-new/`, 'Desain motion Sunda yang memadukan kesan lembut, etnik, dan interaksi visual untuk pengalaman undangan yang berkesan.', 'A Sundanese motion design combining soft visuals, ethnic character, and memorable interactive details.'],
  ['motion', 'Motion Bugis', `${WP}/2026/03/motion-bugis.jpg`, `${D}/fl-motion-bugis-new/`, 'Undangan motion Bugis dengan aksen khas yang dikemas modern melalui transisi, ritme visual, dan tampilan premium.', 'A Bugis motion invitation with distinctive accents, modern transitions, and a premium visual rhythm.'],
  ['motion', 'Motion Milky Way', `${WP}/2026/03/motion-milkway.jpg`, `${D}/fl-motion-milkway-new/`, 'Konsep motion bernuansa galaksi dengan suasana romantis, visual dramatis, dan pengalaman undangan yang cinematic.', 'A galaxy-inspired motion concept with romantic atmosphere, dramatic visuals, and a cinematic feel.'],
  ['elegant', 'Elegant 1', `${WP}/2026/03/el1.jpg`, `${D}/fl-elegant-1`, 'Desain elegan bernuansa klasik yang menonjolkan kesan romantis, rapi, dan timeless untuk hari pernikahan.', 'A classic elegant design with a romantic, polished, and timeless feel for the wedding day.'],
  ['elegant', 'Elegant 2', `${WP}/2026/03/el2.jpg`, `${D}/fl-elegant-2`, 'Tampilan elegan dengan detail visual lembut, cocok untuk pasangan yang menyukai gaya formal namun tetap hangat.', 'An elegant look with soft visual details, perfect for couples who love a formal yet warm style.'],
  ['elegant', 'Elegant 3', `${WP}/2026/03/el3.jpg`, `${D}/fl-elegant-3`, 'Konsep elegan modern dengan struktur halaman yang seimbang dan tampilan visual yang terasa mewah tanpa berlebihan.', 'A modern elegant concept with balanced page structure and visuals that feel luxurious without being excessive.'],
  ['elegant', 'Elegant 4', `${WP}/2026/03/el4.jpg`, `${D}/fl-elegant-4`, 'Undangan elegan dengan nuansa refined, menampilkan informasi acara secara jelas dalam gaya yang anggun.', 'A refined elegant invitation that presents event information clearly in a graceful visual style.'],
  ['elegant', 'Elegant 5', `${WP}/2026/03/el5.jpg`, `${D}/fl-elegant-5`, 'Desain elegan yang mengutamakan kesan bersih, premium, dan nyaman dibaca di berbagai perangkat.', 'An elegant design focused on a clean, premium, and comfortable reading experience across devices.'],
  ['elegant', 'Elegant 6', `${WP}/2026/03/el6.jpg`, `${D}/fl-elegant-6`, 'Gaya elegan dengan sentuhan romantis yang cocok untuk membangun first impression undangan yang berkelas.', 'An elegant style with a romantic touch that creates a classy first impression for the invitation.'],
  ['elegant', 'Elegant 7', `${WP}/2026/03/el7.jpg`, `${D}/fl-elegant-7`, 'Koleksi elegan dengan komposisi visual harmonis, memberi nuansa sakral dan personal pada undangan digital.', 'An elegant collection with harmonious visual composition, bringing a sacred and personal mood to the invitation.'],
  ['motion', 'Motion Art Jawa 1', '/img/portfolio/item_1.jpeg', `${D}/fl-motion-art-jawa-blue`, 'Desain undangan Motion Art Jawa 1 dengan animasi elegan.', 'Motion Art Jawa 1 invitation design with elegant animation.'],
  ['motion', 'Motion Art Jawa 2', '/img/portfolio/item_2.jpeg', `${D}/fl-motion-art-jawa-brown`, 'Desain undangan Motion Art Jawa 2 dengan nuansa tradisional.', 'Motion Art Jawa 2 invitation design with a traditional feel.'],
  ['motion', 'Motion Art Batak', '/img/portfolio/item_3.jpeg', `${D}/fl-motion-art-batak`, 'Desain undangan Motion Art Batak yang dinamis dan berkelas.', 'A dynamic and classy Motion Art Batak invitation design.'],
  ['motion', 'Motion Art Betawi', '/img/portfolio/item_4.jpeg', `${D}/fl-motion-art-betawi`, 'Desain undangan Motion Art Betawi dengan sentuhan budaya khas.', 'Motion Art Betawi invitation design with distinctive cultural touches.'],
  ['motion', 'Motion Art Sunda', '/img/portfolio/item_5.jpeg', `${D}/fl-motion-art-sunda`, 'Desain undangan Motion Art Sunda yang lembut dan interaktif.', 'A soft and interactive Motion Art Sunda invitation design.'],
  ['motion', 'Motion Art Minang', '/img/portfolio/item_6.jpeg', `${D}/fl-motion-art-minang`, 'Desain undangan Motion Art Minang yang mewah dan artistik.', 'A luxurious and artistic Motion Art Minang invitation design.'],
  ['motion', 'Motion Art Burgundy', '/img/portfolio/item_7.jpeg', `${D}/fl-motion-art-burgundy`, 'Desain undangan Motion Art Burgundy dengan warna eksklusif.', 'Motion Art Burgundy invitation design with exclusive colors.'],
  ['vintage', 'Vintage Art Jawa 1', '/img/portfolio/item_9.jpeg', `${D}/fl-vintage-art-jawa-1/`, 'Desain Vintage Art Jawa 1 dengan nuansa klasik dan hangat.', 'Vintage Art Jawa 1 design with a classic, warm feel.'],
  ['vintage', 'Vintage Art Jawa 2', '/img/portfolio/item_10.jpeg', `${D}/fl-vintage-art-jawa-2/`, 'Desain Vintage Art Jawa 2 untuk kesan tradisional yang abadi.', 'Vintage Art Jawa 2 design for a timeless traditional impression.'],
  ['vintage', 'Vintage Art Batak', '/img/portfolio/item_11.jpeg', `${D}/fl-vintage-art-batak`, 'Desain Vintage Art Batak yang elegan dan penuh makna.', 'An elegant and meaningful Vintage Art Batak design.'],
  ['vintage', 'Vintage Art Betawi', '/img/portfolio/item_12.jpeg', `${D}/fl-vintage-art-betawi`, 'Desain Vintage Art Betawi dengan estetika tempo dulu.', 'Vintage Art Betawi design with an old-time aesthetic.'],
  ['vintage', 'Vintage Art Sunda', '/img/portfolio/item_13.jpeg', `${D}/fl-vintage-art-sunda`, 'Desain Vintage Art Sunda dengan sentuhan romantis klasik.', 'Vintage Art Sunda design with a classic romantic touch.'],
  ['vintage', 'Vintage Art Minang', '/img/portfolio/item_14.jpeg', `${D}/fl-vintage-art-minang`, 'Desain Vintage Art Minang yang megah dan berbudaya.', 'A grand and cultured Vintage Art Minang design.'],
  ['vintage', 'Vintage Art Bugis 1', '/img/portfolio/item_15.jpeg', `${D}/fl-vintage-art-bugis-1`, 'Desain Vintage Art Bugis 1 dengan detail ornamen cantik.', 'Vintage Art Bugis 1 design with beautiful ornamental details.'],
  ['vintage', 'Vintage Art Bugis 2', '/img/portfolio/item_16.jpeg', `${D}/fl-vintage-art-bugis-2`, 'Desain Vintage Art Bugis 2 untuk momen spesial yang tak terlupakan.', 'Vintage Art Bugis 2 design for an unforgettable special moment.'],
  ['vintage', 'Vintage Art China', '/img/portfolio/item_17.jpeg', `${D}/fl-vintage-art-china`, 'Desain Vintage Art China bernuansa oriental klasik.', 'Vintage Art China design with a classic oriental feel.'],
  ['vintage', 'Vintage Art Lampung', '/img/portfolio/item_18.jpeg', `${D}/fl-vintage-art-lampung`, 'Desain Vintage Art Lampung dengan pesona adat yang kuat.', 'Vintage Art Lampung design with strong traditional charm.'],
  ['vintage', 'Vintage Art Aceh', '/img/portfolio/item_19.jpeg', `${D}/fl-vintage-art-aceh`, 'Desain Vintage Art Aceh yang menonjolkan kekayaan tradisi.', 'Vintage Art Aceh design that celebrates rich tradition.'],
  ['vintage', 'Vintage Art Bali', '/img/portfolio/item_20.jpeg', `${D}/fl-vintage-art-bali`, 'Desain Vintage Art Bali dengan harmoni alam dan budaya.', 'Vintage Art Bali design in harmony with nature and culture.'],
  ['vintage', 'Vintage Art Palembang 1', '/img/portfolio/item_21.jpeg', `${D}/fl-vintage-art-palembang-1`, 'Desain Vintage Art Palembang 1 yang elegan dan megah.', 'An elegant and grand Vintage Art Palembang 1 design.'],
  ['vintage', 'Vintage Art Palembang 2', '/img/portfolio/item_22.jpeg', `${D}/fl-vintage-art-palembang-2`, 'Desain Vintage Art Palembang 2 untuk kesan premium.', 'Vintage Art Palembang 2 design for a premium impression.'],
  ['flower', 'Flower Art 1', '/img/portfolio/item_23.jpeg', `${D}/fl-flower-art-1`, 'Desain Flower Art 1 dengan dekorasi bunga yang indah.', 'Flower Art 1 design with beautiful floral decoration.'],
  ['flower', 'Flower Art 2', '/img/portfolio/item_24.jpeg', `${D}/fl-flower-art-2`, 'Desain Flower Art 2 yang lembut dan memikat.', 'A soft and captivating Flower Art 2 design.'],
  ['flower', 'Flower Art 3', '/img/portfolio/item_25.jpeg', `${D}/fl-flower-art-3`, 'Desain Flower Art 3 dengan sentuhan floral elegan.', 'Flower Art 3 design with an elegant floral touch.'],
  ['flower', 'Flower Art 4', '/img/portfolio/item_26.jpeg', `${D}/fl-flower-art-4`, 'Desain Flower Art 4 yang romantis dan menawan.', 'A romantic and charming Flower Art 4 design.'],
  ['fixed', 'Fixed 1', '/img/portfolio/item_27.jpeg', `${D}/fl-fixed-1`, 'Desain Fixed 1 dengan layout statis yang rapi.', 'Fixed 1 design with a neat static layout.'],
  ['fixed', 'Fixed 2', '/img/portfolio/item_28.jpeg', `${D}/fl-fixed-2`, 'Desain Fixed 2 yang simpel dan profesional.', 'A simple and professional Fixed 2 design.'],
  ['fixed', 'Fixed 3', '/img/portfolio/item_29.jpeg', `${D}/fl-fixed-3`, 'Desain Fixed 3 dengan gaya modern minimalis.', 'Fixed 3 design in a modern minimalist style.'],
  ['fixed', 'Fixed 4', '/img/portfolio/item_30.jpeg', `${D}/fl-fixed-4`, 'Desain Fixed 4 untuk penyajian informasi yang jelas.', 'Fixed 4 design for clear information presentation.'],
  ['fixed', 'Fixed 5', '/img/portfolio/item_31.jpeg', `${D}/fl-fixed-5`, 'Desain Fixed 5 yang fokus pada fungsionalitas dan estetika.', 'Fixed 5 design focused on function and aesthetics.'],
  ['culture', 'Culture Bugis', `${WP}/2026/05/1-1.jpg`, `${D}/fl-motion-cultur-bugis`, 'Desain Motion Culture Bugis yang fokus pada fungsionalitas dan estetika.', 'Motion Culture Bugis design focused on function and aesthetics.'],
  ['culture', 'Culture Sunda', `${WP}/2026/05/2-2.jpg`, `${D}/fl-motion-cultur-sunda`, 'Desain Motion Culture Sunda yang fokus pada fungsionalitas dan estetika.', 'Motion Culture Sunda design focused on function and aesthetics.'],
  ['culture', 'Culture Jawa', `${WP}/2026/05/4-1.jpg`, `${D}/fl-motion-cultur-jawa`, 'Desain Motion Culture Jawa yang fokus pada fungsionalitas dan estetika.', 'Motion Culture Jawa design focused on function and aesthetics.'],
  ['culture', 'Culture Betawi', `${WP}/2026/05/3-2.jpg`, `${D}/fl-motion-cultur-betawi`, 'Desain Motion Culture Betawi yang fokus pada fungsionalitas dan estetika.', 'Motion Culture Betawi design focused on function and aesthetics.'],
  ['culture', 'Culture Palembang', `${WP}/2026/05/5-1.jpg`, `${D}/fl-motion-cultur-palembang`, 'Desain Motion Culture Palembang yang fokus pada fungsionalitas dan estetika.', 'Motion Culture Palembang design focused on function and aesthetics.'],
  ['garden', 'Garden 1', `${WP}/2026/05/1.jpg`, `${D}/fl-motion-garden-1`, 'Desain Motion Garden 1 yang fokus pada fungsionalitas dan estetika.', 'Motion Garden 1 design focused on function and aesthetics.'],
  ['garden', 'Garden 2', `${WP}/2026/05/2-1.jpg`, `${D}/fl-motion-garden-2`, 'Desain Motion Garden 2 yang fokus pada fungsionalitas dan estetika.', 'Motion Garden 2 design focused on function and aesthetics.'],
  ['garden', 'Garden 3', `${WP}/2026/05/3-1.jpg`, `${D}/fl-motion-garden-3`, 'Desain Motion Garden 3 yang fokus pada fungsionalitas dan estetika.', 'Motion Garden 3 design focused on function and aesthetics.'],
  ['garden', 'Garden 4', `${WP}/2026/05/4.jpg`, `${D}/fl-motion-garden-4`, 'Desain Motion Garden 4 yang fokus pada fungsionalitas dan estetika.', 'Motion Garden 4 design focused on function and aesthetics.'],
  ['garden', 'Garden 5', `${WP}/2026/05/5-2.jpg`, `${D}/fl-motion-garden-5`, 'Desain Motion Garden 5 yang fokus pada fungsionalitas dan estetika.', 'Motion Garden 5 design focused on function and aesthetics.'],
  ['garden', 'Garden 6', `${WP}/2026/05/6-1.jpg`, `${D}/fl-motion-garden-6`, 'Desain Motion Garden 6 yang fokus pada fungsionalitas dan estetika.', 'Motion Garden 6 design focused on function and aesthetics.'],
  ['exclusive', 'Exclusive 1', `${KATALOG}/1.png`, `${D}/exclusive-1`, 'Desain eksklusif premium dengan sentuhan elegan dan modern, dirancang khusus untuk hari pernikahan yang berkesan.', 'Premium exclusive design with an elegant and modern touch, tailored for a memorable wedding day.'],
  ['exclusive', 'Exclusive 2', `${KATALOG}/2.png`, `${D}/exclusive-2`, 'Tampilan mewah dan clean yang menonjolkan keindahan cerita cinta Anda dengan layout yang rapi.', 'A luxury, clean layout highlighting the beauty of your love story with a neat presentation.'],
  ['exclusive', 'Exclusive 3', `${KATALOG}/3.png`, `${D}/exclusive-3`, 'Konsep undangan mewah dengan harmoni warna premium untuk memberikan kesan pertama yang menakjubkan bagi para tamu.', 'Luxury invitation concept with harmonious premium colors to create a stunning first impression for guests.'],
  ['exclusive', 'Exclusive 4', `${KATALOG}/4.png`, `${D}/exclusive-4`, 'Detail visual yang menawan dan anggun, sangat cocok untuk pasangan yang menginginkan undangan dengan keindahan abadi.', 'Captivating and graceful visual details, perfect for couples seeking an invitation with timeless beauty.'],
  ['exclusive', 'Exclusive 5', `${KATALOG}/5.png`, `${D}/exclusive-5`, 'Desain luxury kontemporer yang menggabungkan estetika berkelas dengan kemudahan akses bagi tamu undangan.', 'Contemporary luxury design blending high-class aesthetics with easy navigation for wedding guests.'],
  ['exclusive', 'Envelope 1', `${KATALOG}/Desain tanpa judul(1).png`, `${D}/maroon-invitation-2/`, 'Desain amplop digital eksklusif dengan tema warna merah marun yang mewah dan elegan.', 'An exclusive digital envelope design featuring a luxury and elegant maroon theme.'],
];

// Saklar tema 3D: false = tab 3D, banner harga khusus, dan FAQ 3D disembunyikan
// (datanya tetap di atas). Ubah ke true untuk menampilkannya lagi.
export const SHOW_3D = false;

export const portfolio = rows.filter(([category]) => SHOW_3D || category !== '3d').map(([category, title, image, link, descId, descEn]) => ({
  category,
  title,
  image: encodeURI(image),
  link,
  desc: [descId, descEn],
  ...(category === '3d' && {
    special: true,
    askLink: wa(`Halo Qinvi, saya tertarik dengan tema 3D ${title}. Boleh info harganya?`),
  }),
}));

export const askPrice3d = wa('Halo Qinvi, saya tertarik dengan tema undangan 3D. Boleh info harga khususnya?');

export const portfolioByCategory = categories
  .map((c) => ({ ...c, items: portfolio.filter((p) => p.category === c.key) }))
  .filter((c) => c.items.length > 0);

export const featuredDemos = (SHOW_3D
  ? ['Javanese Heritage', 'Bridgerton Enchanted Garden', 'Timeless Forest']
  : ['Luxury 1', 'Motion Jawa', 'Exclusive 1']).map((t) =>
  portfolio.find((p) => p.title === t),
);

// ---------- Layanan ----------

export const services = [
  {
    key: 'website',
    icon: 'layout',
    title: ['Personalized Invitation', 'Personalized Invitation'],
    desc: [
      'Undangan kamu hanya bisa dibuka oleh nama yang kamu tuju. Tiap tamu dapat link unik milik mereka sendiri. Tidak bisa di-forward. Tidak bisa dipakai orang lain.',
      'Your invitation can only be opened by the intended guest. Each guest receives their own unique link. Cannot be forwarded. Cannot be used by others.',
    ],
    detail: {
      eyebrow: ['Detail Personalized Invitation', 'Personalized Invitation Details'],
      title: [
        'Undangan eksklusif yang hanya bisa dibuka oleh tamu yang dituju.',
        'An exclusive invitation that can only be opened by the intended guest.',
      ],
      desc: [
        'Sistem kami mendistribusikan link unik untuk tiap tamu. Undangan diproteksi khusus agar tidak bisa dibuka oleh orang lain jika link tersebut di-forward.',
        'Our system distributes a unique link for each guest. The invitation is specially protected so it cannot be opened by others if the link is forwarded.',
      ],
      checklist: [
        ['Link unik per tamu', 'Unique link per guest'],
        ['Anti-forward protection', 'Anti-forward protection'],
        ['Countdown acara', 'Event countdown'],
        ['Ucapan dan doa', 'Wishes and prayers'],
      ],
      highlights: [
        { icon: 'image', title: ['Galeri & Love Story', 'Gallery & Love Story'], desc: ['Tampilkan foto prewedding, cerita perjalanan, dan momen penting dengan layout editorial.', 'Showcase prewedding photos, your journey, and meaningful moments with an editorial layout.'] },
        { icon: 'music', title: ['Musik & Animasi', 'Music & Animation'], desc: ['Tambahkan lagu, transisi lembut, dan opening cover agar undangan terasa hidup.', 'Add songs, soft transitions, and an opening cover to make the invitation feel alive.'] },
        { icon: 'map-pin', title: ['Detail Lokasi', 'Location Details'], desc: ['Sisipkan rundown, dress code, alamat venue, dan tombol navigasi langsung ke maps.', 'Include rundown, dress code, venue address, and direct navigation buttons to maps.'] },
        { icon: 'gift', title: ['Amplop Digital', 'Digital Gift'], desc: ['Fitur gift registry atau amplop digital opsional dengan tampilan yang tetap sopan.', 'Optional gift registry or digital envelope feature with a refined and respectful presentation.'] },
      ],
    },
  },
  {
    key: 'guestbook',
    icon: 'qr-code',
    title: ['Buku Tamu Digital', 'Digital Guest Book'],
    desc: [
      'QR unik untuk check-in, pencatatan hadiah, layar sapa tamu, dan laporan kehadiran realtime.',
      'Unique QR codes for check-in, gift records, guest greeting screen, and real-time attendance reports.',
    ],
    detail: {
      eyebrow: ['Detail Buku Tamu Digital', 'Digital Guest Book Details'],
      title: [
        'Check-in tamu lebih cepat, data lebih rapi, dan laporan hari H lebih jelas.',
        'Faster check-ins, cleaner data, and clearer wedding-day reports.',
      ],
      desc: [
        'Setiap tamu memiliki QR unik yang bisa dipindai di meja registrasi. Tim penerima tamu dapat melihat status kehadiran, mencatat hadiah, dan mengekspor laporan.',
        'Each guest receives a unique QR code that can be scanned at registration. The reception team can track attendance, record gifts, and export reports.',
      ],
      checklist: [
        ['Scan QR cepat', 'Fast QR scan'],
        ['Multi device', 'Multi-device'],
        ['Layar sapa', 'Greeting screen'],
        ['Laporan realtime', 'Real-time report'],
      ],
      highlights: [
        { tag: 'PER-GUEST', preview: 'qr-card', title: ['Personal QR Code', 'Personal QR Code'], desc: ['Setiap undangan memiliki QR Code masing-masing. QR Code hanya dapat scan satu kali, tidak bisa digunakan orang lain.', 'Each invitation has a unique QR Code. The QR Code can only be scanned once and cannot be used by others.'] },
        { tag: 'GREETING', preview: 'greeting', title: ['Layar Sapa', 'Greeting Screen'], desc: ['Tampilkan nama tamu secara otomatis di layar saat QR berhasil dipindai, sehingga momen penyambutan terasa lebih personal.', "Display each guest's name automatically on screen after a successful QR scan, creating a warmer welcome moment."] },
        { tag: 'CHECK-IN', preview: '/img/qr-app.png', title: ['QR App (Aplikasi Registrasi)', 'QR App (Registration)'], desc: ['Buku tamu digital yang lebih canggih melalui sistem scan QR Code. Kehadiran, hadiah, hingga foto selfie tamu tercatat real-time dalam satu sistem.', 'A smart digital guestbook via QR scan. Attendance, gifts, and guest selfies are recorded in real time in one system.'] },
      ],
    },
  },
  {
    key: 'rsvp',
    icon: 'message-circle',
    title: ['RSVP Assistance', 'RSVP Assistance'],
    desc: [
      'Follow-up tamu via chat, reminder acara, dan rekap RSVP yang lebih rapi tanpa ribet.',
      'Guest follow-ups via chat, event reminders, and a cleaner RSVP summary without the hassle.',
    ],
    detail: {
      eyebrow: ['Detail RSVP Assistance', 'RSVP Assistance Details'],
      title: [
        'Pantau konfirmasi tamu tanpa harus menghubungi satu per satu.',
        'Track guest confirmations without contacting everyone one by one.',
      ],
      desc: [
        'Tamu mengonfirmasi kehadiran langsung dari undangan. Kamu memantau semuanya dari dashboard, lengkap dengan reminder acara dan rekap yang siap diekspor.',
        'Guests confirm attendance right from the invitation. You monitor everything from a dashboard, complete with event reminders and an export-ready summary.',
      ],
      checklist: [
        ['Konfirmasi hadir online', 'Online attendance confirmation'],
        ['Jumlah tamu', 'Guest count'],
        ['Reminder acara', 'Event reminders'],
        ['Export laporan', 'Report export'],
      ],
      highlights: [
        { icon: 'bar-chart', title: ['Dashboard RSVP', 'RSVP Dashboard'], desc: ['Pantau konfirmasi hadir, jumlah tamu, dan export laporan kapan saja.', 'Monitor attendance confirmation, guest count, and export reports anytime.'] },
        { icon: 'message-circle', title: ['Follow-up via Chat', 'Chat Follow-up'], desc: ['Tamu yang belum konfirmasi bisa di-follow-up lewat chat dengan pesan yang tetap sopan dan personal.', 'Guests who have not confirmed can be followed up via chat with polite, personal messages.'] },
        { icon: 'calendar', title: ['Reminder Acara', 'Event Reminders'], desc: ['Ingatkan tamu menjelang hari acara agar tidak ada yang terlewat.', 'Remind guests ahead of the event so no one misses it.'] },
        { icon: 'file-text', title: ['Rekap Rapi', 'Clean Summary'], desc: ['Rekap RSVP tersusun otomatis dan siap diekspor untuk keluarga atau vendor.', 'RSVP summaries are organized automatically and ready to export for family or vendors.'] },
      ],
    },
  },
  {
    key: 'broadcast',
    icon: 'send',
    title: ['Auto Broadcast', 'Auto Broadcast'],
    desc: [
      'Jangkau semua tamu secara instan. Undangan personal dikirim otomatis ke WhatsApp setiap tamu melalui WhatsApp Qinvi.',
      "Reach all guests instantly. Personal invitations are sent automatically to each guest's WhatsApp through Qinvi's WhatsApp.",
    ],
    detail: {
      eyebrow: ['Detail Auto Broadcast', 'Auto Broadcast Details'],
      title: [
        'Kirim ratusan undangan ke WhatsApp tamu secara otomatis dan personal.',
        'Send hundreds of invitations to guest WhatsApp automatically and personally.',
      ],
      desc: [
        'Link undangan personal dikirim otomatis ke setiap tamu dari nomor WhatsApp Qinvi. Kamu tidak perlu mengirim satu per satu dari HP sendiri.',
        "Personalized invitation links are sent automatically to every guest from Qinvi's WhatsApp number. No need to send them one by one from your own phone.",
      ],
      checklist: [
        ['Nama tamu otomatis', 'Automated guest names'],
        ['Dikirim via WhatsApp Qinvi', "Sent via Qinvi's WhatsApp"],
        ['Laporan pengiriman', 'Delivery reports'],
        ['Anti-spam delay', 'Anti-spam delay'],
      ],
      highlights: [
        { icon: 'sparkles', title: ['Pesan Personal oleh AI', 'AI-Written Personal Messages'], desc: ['Qinvi AI menyusun pesan untuk setiap tamu dan menyebut nama mereka, sehingga undangan terasa hangat, bukan pesan massal.', "Qinvi AI drafts a message for every guest and addresses them by name, so the invitation feels warm, not mass-sent."] },
        { icon: 'clock', title: ['Pengiriman Terjadwal', 'Scheduled Sending'], desc: ['Kirim undangan secara bertahap atau langsung sekaligus sesuai dengan waktu yang Anda inginkan.', 'Send invitations gradually or all at once according to your preferred timeline.'] },
        { icon: 'bar-chart', title: ['Laporan Real-Time', 'Real-Time Report'], desc: ['Pantau status pengiriman (terkirim/belum) untuk memastikan seluruh tamu penting menerima undangan.', 'Monitor delivery status (sent/pending) to ensure all important guests receive their invites.'] },
        { icon: 'smartphone', title: ['Dikirim oleh WhatsApp Qinvi', "Sent by Qinvi's WhatsApp"], desc: ['Pesan dikirim dari nomor WhatsApp Qinvi, jadi kamu tidak perlu menyiapkan atau menghubungkan nomor pribadi.', "Messages are sent from Qinvi's WhatsApp number, so you don't need to set up or connect your personal number."] },
      ],
    },
  },
];

export const guestTools = [
  { icon: 'bar-chart', title: ['Dashboard RSVP', 'RSVP Dashboard'], desc: ['Pantau konfirmasi hadir, jumlah tamu, dan export laporan kapan saja.', 'Monitor attendance confirmation, guest count, and export reports anytime.'] },
  { icon: 'scan', title: ['QR Check-in', 'QR Check-in'], desc: ['Registrasi tamu lebih cepat dengan QR personal sekali pakai.', 'Speed up guest registration with a personal one-time QR code.'] },
  { icon: 'activity', title: ['Live Report', 'Live Report'], desc: ['Data hadir, belum hadir, gift log, dan status undangan tersaji realtime.', 'See attendance status, gift logs, and invitation data in real time.'] },
  { icon: 'shield-check', title: ['Verified Broadcast', 'Verified Broadcast'], desc: ['Sebarkan undangan dengan alur komunikasi yang lebih terpercaya.', 'Share invitations through a more reliable communication flow.'], comingSoon: true },
];

// Ulasan asli dari toko Shopee (shopee.co.id/qinvi.id). Salin apa adanya — jangan
// diedit atau ditambah ulasan karangan. Ulasan tanpa `text` tampil sebagai rating saja.
export const reviews = [
  { user: 'devaniiab', rating: 5, date: '2026-09-15', product: 'Exclusive 1', aspect: 'Kualitas: bagussss', text: 'Dr puluhan vendor, ini yg paling cocok di aku, kakanya superr sabarrr dan enak bgt konsultasinya, rekomen bgt' },
  { user: 'faradila.hardika.agustina', rating: 5, date: '2026-09-20', product: 'Exclusive 5' },
  { user: 'tacudanap', rating: 5, date: '2026-08-27', product: 'Exclusive 5' },
  { user: 'juhaidarisna31', rating: 5, date: '2026-08-07', product: 'Envelope Maroon', text: 'Fast respon banget adminnya, sehari siap.' },
  { user: 'tazkiaarz16_', rating: 5, date: '2026-08-13', product: 'Envelope Maroon', text: 'Bagus bgt sesuai contoh templatenyaa, rekomended' },
  { user: 'fitriyyahhhh_', rating: 5, date: '2026-08-08', product: 'Envelope Maroon' },
  { user: 'putriaprlyni0404', rating: 5, date: '2026-09-11', product: 'Envelope Maroon' },
  { user: 'tiraag00', rating: 5, date: '2026-09-23', product: 'Envelope Maroon' },
];

// ---------- Harga ----------

export const packages = [
  {
    id: 'website',
    name: ['Paket Website & RSVP', 'Website & RSVP Package'],
    price: '100K',
    priceValue: 100000,
    period: ['sekali bayar', 'one-time payment'],
    badge: ['Paling Populer', 'Most Popular'],
    desc: [
      'Solusi lengkap untuk undangan digital elegan tanpa fitur check-in fisik di venue.',
      'The complete solution for digital invitations without QR check-in at the venue.',
    ],
    features: [
      [['Qinvi AI: teks undangan & pesan personal tamu', 'Qinvi AI: invitation copy & personal guest messages'], true],
      [['Undangan Website Premium', 'Premium Wedding Website'], true],
      [['Personalized Invitation (Link Unik)', 'Personalized Invitation Links'], true],
      [['Auto Broadcast via WhatsApp Qinvi', "Auto Broadcast via Qinvi's WhatsApp"], true],
      [['Galeri Foto & Love Story', 'Photo Gallery & Love Story'], true],
      [['Musik Latar & Custom Font', 'Background Music & Custom Fonts'], true],
      [['Navigasi Maps & Rundown Acara', 'Location Maps & Rundown Navigation'], true],
      [['Buku Tamu Digital & QR Check-in', 'Digital Guestbook & QR Check-in'], false],
      [['Layar Sapa Registrasi Hari H', 'Greeting Screen at Registration'], false],
    ],
    cta: ['Pilih Paket Website', 'Select Website Package'],
    ctaLink: wa('Halo Qinvi, saya tertarik dengan Paket Website 100rb'),
  },
  {
    id: 'qr',
    name: ['Paket Lengkap + QR Code', 'Full Package + QR Code'],
    price: '250K',
    priceValue: 250000,
    period: ['sekali bayar', 'one-time payment'],
    badge: null,
    desc: [
      'Sangat cocok untuk pengelolaan RSVP digital lengkap dengan buku tamu QR Code di lokasi acara.',
      'Perfect for full RSVP management and digital guestbook check-ins at the venue.',
    ],
    features: [
      [['Semua Fitur Paket Website (termasuk Qinvi AI)', 'All Website Package Features (incl. Qinvi AI)'], true],
      [['Buku Tamu Digital & QR Check-in', 'Digital Guestbook & QR Check-in'], true],
      [['Layar Sapa Registrasi Hari H', 'Greeting Screen at Registration'], true],
      [['Aplikasi Scan Kehadiran Terintegrasi', 'Integrated Attendance Scan App'], true],
      [['Laporan Kehadiran Real-Time', 'Real-Time Attendance Reports'], true],
      [['Tanpa Batasan Kuota Scan', 'Unlimited QR Scan Count'], true],
      [['Tanpa Penyewaan Device & User Ekstra', 'No Device Rentals & Extra Users'], true],
      [['Penyewaan Device & Kru Operator', 'Device Rental & On-site Crew'], false],
    ],
    cta: ['Pilih Paket QR Code', 'Select QR Code Package'],
    ctaLink: wa('Halo Qinvi, saya tertarik dengan Paket QR Code 250rb'),
  },
  {
    id: 'business',
    name: ['Paket Business / Custom', 'Business / Custom Package'],
    price: 'Custom',
    priceValue: null,
    period: ['hubungi kami', 'contact us'],
    badge: null,
    desc: [
      'Untuk acara berskala besar yang membutuhkan support penuh di lokasi dan sewa alat.',
      'For large-scale events requiring on-site staff, specialized hardware, and custom features.',
    ],
    features: [
      [['Semua Fitur Paket Lengkap', 'All Full Package Features'], true],
      [['Penyewaan Device (Tablet/Scanner)', 'Device Rental (Tablets/Scanners)'], true],
      [['Kru / Operator Penerima Tamu Qinvi', 'Qinvi On-Site Receptionist Crew'], true],
      [['Custom Domain (misal: budi-siti.com)', 'Custom Domain (e.g. couplename.com)'], true],
      [['Integrasi API & Desain Custom Khusus', 'Integrations & Custom Visual Design'], true],
      [['Pendampingan Live di Hari H oleh Tim', 'Live On-Site Support by Our Team'], true],
      [['Support Prioritas 24/7', '24/7 Priority Support'], true],
      [['Bebas Khawatir Terima Beres', 'Worry-Free, Fully Handled'], true],
    ],
    cta: ['Hubungi via WhatsApp', 'Contact via WhatsApp'],
    ctaLink: wa('Halo Qinvi, saya tertarik dengan Paket Business Custom'),
  },
];
