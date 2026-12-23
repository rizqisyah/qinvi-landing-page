/* Qinvi — interaksi halaman. Semua konten sudah ada di HTML; skrip ini hanya
   menambah menu, tab, ganti bahasa, lightbox, dan animasi. */
(function () {
  'use strict';

  var d = document;
  var root = d.documentElement;
  var ICONS = '/assets/icons.svg#';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) { return (ctx || d).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }
  function track() { if (typeof window.fbq === 'function') window.fbq('track', 'Contact'); }
  function storage(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { /* penyimpanan tidak tersedia */ }
    return null;
  }

  // ---- Menu seluler ----
  var menuToggle = $('[data-menu-toggle]');
  var menu = $('#mobile-menu');
  function setMenu(open) {
    menu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    $('use', menuToggle).setAttribute('href', ICONS + (open ? 'x' : 'menu'));
  }
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  }

  // ---- Detail layanan ----
  var svcButtons = $$('[data-svc]');
  svcButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var key = btn.getAttribute('data-svc');
      svcButtons.forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-expanded', String(on));
        b.closest('.svc').classList.toggle('is-active', on);
      });
      var panel;
      $$('[data-svc-panel]').forEach(function (p) {
        var on = p.getAttribute('data-svc-panel') === key;
        p.hidden = !on;
        if (on) panel = p;
      });
      if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.7) {
        panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

  // ---- Tab portofolio ----
  var pfTabs = $$('[data-pf-tab]');
  pfTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var cat = tab.getAttribute('data-pf-tab');
      pfTabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
      $$('[data-pf-cat]').forEach(function (card) { card.hidden = card.getAttribute('data-pf-cat') !== cat; });
    });
  });

  // ---- Alur Qinvi AI ----
  var steps = $$('[data-ai-step]');
  var panes = $$('[data-ai-pane]');
  var aiIndex = 0;
  var aiTimer = null;
  var aiStopped = false;
  function showStep(i, playing) {
    aiIndex = i;
    steps.forEach(function (s, j) {
      s.classList.toggle('is-active', j === i);
      s.classList.toggle('is-playing', !!playing && j === i);
      s.setAttribute('aria-selected', String(j === i));
    });
    panes.forEach(function (p, j) { p.classList.toggle('is-active', j === i); });
  }
  function stopAi() {
    clearInterval(aiTimer);
    aiTimer = null;
    steps.forEach(function (s) { s.classList.remove('is-playing'); });
  }
  function playAi() {
    if (aiTimer || aiStopped || reduceMotion || panes.length === 0) return;
    showStep(aiIndex, true);
    aiTimer = setInterval(function () { showStep((aiIndex + 1) % steps.length, true); }, 5500);
  }
  var aiWindow = $('.ai-window');
  steps.forEach(function (s, i) {
    s.addEventListener('click', function () {
      aiStopped = true;
      stopAi();
      showStep(i, false);
      // Di layar sempit jendela contoh ada di bawah daftar langkah.
      var r = aiWindow && aiWindow.getBoundingClientRect();
      if (r && (r.top > window.innerHeight * 0.6 || r.bottom < 0)) {
        aiWindow.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });
  if (aiWindow && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) playAi(); else stopAi(); });
    }, { threshold: 0.35 }).observe(aiWindow);
  }

  // ---- Ganti bahasa (beranda) ----
  var langButtons = $$('[data-lang-toggle]');
  var originals = new Map();
  function setLang(lang) {
    var en = lang === 'en';
    $$('[data-en]').forEach(function (el) {
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      el.innerHTML = en ? el.getAttribute('data-en') : originals.get(el);
    });
    $$('[data-en-href]').forEach(function (el) {
      if (!el.hasAttribute('data-id-href')) el.setAttribute('data-id-href', el.getAttribute('href'));
      el.setAttribute('href', en ? el.getAttribute('data-en-href') : el.getAttribute('data-id-href'));
    });
    root.lang = en ? 'en' : 'id';
    langButtons.forEach(function (b) { b.textContent = en ? 'EN / ID' : 'ID / EN'; });
    storage('qinvi-lang', lang);
  }
  if (langButtons.length) {
    langButtons.forEach(function (b) {
      b.addEventListener('click', function () { setLang(root.lang === 'en' ? 'id' : 'en'); });
    });
    if (storage('qinvi-lang') === 'en') setLang('en');
  }

  // ---- Lightbox gambar ----
  d.addEventListener('click', function (e) {
    var target = e.target.closest('[data-zoom]');
    if (!target) return;
    var box = d.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<img alt=""><button type="button" aria-label="Tutup"><svg class="icon" aria-hidden="true"><use href="' + ICONS + 'x"></use></svg></button>';
    var img = $('img', box);
    img.src = target.getAttribute('data-zoom');
    img.alt = target.getAttribute('alt') || '';
    function close() { box.remove(); d.removeEventListener('keydown', onKey); target.focus && target.focus(); }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    box.addEventListener('click', close);
    d.addEventListener('keydown', onKey);
    d.body.appendChild(box);
    $('button', box).focus();
  });

  // ---- Pelacakan klik WhatsApp (Meta Pixel) ----
  d.addEventListener('click', function (e) {
    if (e.target.closest('a[href^="https://wa.me/"]')) track();
  });

  // ---- Formulir kontak → WhatsApp ----
  var form = $('[data-wa-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = ['Halo Qinvi, saya ingin konsultasi undangan digital.'];
      [['nama', 'Nama'], ['tanggal', 'Tanggal acara'], ['kota', 'Kota acara'], ['tamu', 'Perkiraan jumlah tamu'], ['paket', 'Paket yang diminati'], ['pesan', 'Catatan']]
        .forEach(function (f) {
          var v = String(data.get(f[0]) || '').trim();
          if (v) lines.push(f[1] + ': ' + v);
        });
      track();
      window.open('https://wa.me/' + form.getAttribute('data-wa-form') + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }

  // ---- Animasi muncul saat scroll ----
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.remove('is-pending'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    $$('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('is-pending');
        io.observe(el);
      }
    });
  }
})();
