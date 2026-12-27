/* STARIA KEŽMAROK — motion & interaction layer (progressive enhancement).
   Works on the landing page and on every generated sub-page. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'sk'; };

  /* ---------- 1. H1 word-by-word reveal ---------- */
  function splitHeading() {
    if (reduceMotion) return;
    var h1 = $('.hero h1, .page-hero h1');
    if (!h1 || h1.dataset.split) return;
    h1.dataset.split = '1';
    var w = 0;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var outer = document.createElement('span');
            outer.className = 'split-word';
            var inner = document.createElement('span');
            inner.style.setProperty('--w', String(w++));
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === 1 && !child.hasAttribute('data-i18n')) {
          walk(child);
        } else if (child.nodeType === 1) {
          // keep i18n nodes intact (language switch rewrites them); animate as one block
          child.classList.add('split-word');
          var wrap = document.createElement('span');
          wrap.style.setProperty('--w', String(w++));
          while (child.firstChild) wrap.appendChild(child.firstChild);
          child.appendChild(wrap);
        }
      });
    };
    walk(h1);
  }

  /* ---------- 2. Scroll reveal ---------- */
  var REVEAL_SELECTORS = [
    '.section-header-split', '.section-head-center', '.service-feature-card', '.service-card',
    '.interior-frame', '.amenity', '.cabin-config-card', '.table-wrap', '.filter-tabs', '.calc-form',
    '.calc-result-card', '.std-card', '.blog-card', '.d-step', '.contact-box', '.booking-form',
    '.faq-item', '.dispatch-console', '.hero-route', '.feature', '.timeline li', '.cta-band',
    '.rcard', '.fact-strip', '.route-visual', '.split-2 > *', '.article-prose > *', '.blog-feature',
    '.author-box', '.page-hero-media'
  ].join(',');

  function setupReveal() {
    var els = $$(REVEAL_SELECTORS);
    if (reduceMotion || !('IntersectionObserver' in window)) { return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) {
      var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.children) : [];
      var idx = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--d', String(Math.min(idx, 6)));
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- 3. Header, progress, parallax, scrollspy, to-top ---------- */
  function setupScroll() {
    var header = $('.site-header');
    var photo = $('.hero-photo-frame img');
    var topBtn = document.createElement('button');
    topBtn.className = 'to-top';
    topBtn.type = 'button';
    topBtn.setAttribute('aria-label', 'Späť hore');
    topBtn.innerHTML = '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true"><path d="M10 16V4M10 4L5 9M10 4l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
    document.body.appendChild(topBtn);

    var rp = $('.reading-progress');
    var ticking = false;
    var update = function () {
      ticking = false;
      var y = window.scrollY;
      if (header) header.classList.toggle('is-stuck', y > 24);
      topBtn.classList.toggle('show', y > 700);
      if (photo && !reduceMotion && y < 900) photo.style.setProperty('--py', (y * 0.06).toFixed(1) + 'px');
      if (rp) {
        var art = $('.article-shell');
        if (art) {
          var r = art.getBoundingClientRect();
          var total = r.height - window.innerHeight * 0.6;
          rp.style.setProperty('--rp', Math.max(0, Math.min(1, -r.top / Math.max(total, 1))).toFixed(3));
        }
      }
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    // scrollspy on the landing page
    var links = $$('.nav-links a[href^="#"]');
    if (links.length && 'IntersectionObserver' in window) {
      var map = {};
      links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (l) { l.classList.remove('is-active'); });
            var a = map[en.target.id]; if (a) a.classList.add('is-active');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
    }

    // table-of-contents spy on articles
    var tocLinks = $$('.toc a');
    if (tocLinks.length && 'IntersectionObserver' in window) {
      var tmap = {};
      tocLinks.forEach(function (a) { tmap[a.getAttribute('href').slice(1)] = a; });
      var tspy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            tocLinks.forEach(function (l) { l.classList.remove('is-active'); });
            var a = tmap[en.target.id]; if (a) a.classList.add('is-active');
          }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      Object.keys(tmap).forEach(function (id) { var h = document.getElementById(id); if (h) tspy.observe(h); });
    }
  }

  /* ---------- 4. Spotlight / tilt cards + magnetic buttons ---------- */
  function setupPointerFx() {
    if (!finePointer || reduceMotion) return;
    $$('.service-card, .service-feature-card, .std-card, .blog-card, .contact-box, .amenity, .rcard, .feature, .d-step').forEach(function (card) {
      card.classList.add('fx-card');
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        card.style.setProperty('--ry', ((x - 0.5) * 5).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 4).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });

    $$('.btn-gold, .hero-cta .btn').forEach(function (btn) {
      btn.classList.add('magnetic');
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.transform = 'translate(' + (dx * 9).toFixed(1) + 'px,' + (dy * 7).toFixed(1) + 'px)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });

    var glow = document.createElement('div');
    glow.className = 'fx-cursor';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    window.addEventListener('pointermove', function (e) {
      glow.style.setProperty('--cx', e.clientX + 'px');
      glow.style.setProperty('--cy', e.clientY + 'px');
      glow.classList.add('on');
    }, { passive: true });
    document.addEventListener('pointerleave', function () { glow.classList.remove('on'); });
  }

  /* ---------- 5. Counters ---------- */
  function countUp(el, to, duration) {
    if (reduceMotion) { el.textContent = String(to); return; }
    var from = Number(el.dataset.from || el.textContent.replace(/\D/g, '')) || 0;
    var t0 = performance.now();
    var step = function (now) {
      var p = Math.min(1, (now - t0) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(from + (to - from) * eased));
      el.dataset.from = String(to);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- 6. Hero route widget ---------- */
  var SHORT = {
    poprad:    { sk: 'Poprad',  en: 'Poprad' },
    kosice:    { sk: 'Košice',  en: 'Košice' },
    krakov:    { sk: 'Krakov',  en: 'Kraków' },
    budapest:  { sk: 'Budapešť', en: 'Budapest' },
    vieden:    { sk: 'Viedeň',  en: 'Vienna' },
    bratislava:{ sk: 'Bratislava', en: 'Bratislava' },
    tatry:     { sk: 'Tatry',   en: 'Tatras' },
    zakopane:  { sk: 'Zakopane', en: 'Zakopane' },
    strbske:   { sk: 'Štrbské Pleso', en: 'Štrbské Pleso' }
  };

  function initRouteWidget(root, opts) {
    opts = opts || {};
    var routes = (typeof ROUTES !== 'undefined' ? ROUTES : window.__ROUTES__ || []).filter(function (r) { return SHORT[r.key]; });
    if (!root || !routes.length) return null;
    var path = $('#hrPath', root) || $('.hr-path', root);
    var track = $('#hrTrack', root) || $('.hr-track', root);
    var car = $('#hrCar', root);
    var destNode = $('#hrDestNode', root), destRing = $('#hrDestRing', root);
    var destLabel = $('#hrDestLabel', root);
    var nameEl = $('#hrDest', root), subEl = $('#hrSub', root), kmEl = $('#hrKm', root), timeEl = $('#hrTime', root);
    var chipsEl = $('#hrChips', root);
    var current = null, raf = 0, autoTimer = 0, userPaused = false, startT = 0;

    var chipKeys = opts.chips || ['poprad', 'kosice', 'krakov', 'budapest', 'vieden', 'zakopane', 'tatry'];
    if (chipsEl) {
      chipsEl.innerHTML = '';
      chipKeys.forEach(function (k) {
        var r = routes.filter(function (x) { return x.key === k; })[0];
        if (!r) return;
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'hr-chip'; b.setAttribute('role', 'tab'); b.dataset.key = k;
        b.addEventListener('click', function () { userPaused = true; root.classList.add('hr-paused'); select(k, true); clearTimeout(autoTimer); autoTimer = setTimeout(function () { userPaused = false; root.classList.remove('hr-paused'); schedule(); }, 14000); });
        chipsEl.appendChild(b);
      });
    }

    function curve(km) {
      // taller arc for longer trips; endpoints stay fixed
      var lift = 78 - Math.min(km, 420) / 420 * 50; // 78 → 28
      var y = 88;
      return 'M24 ' + y + ' C 110 ' + (y - 68 + (lift - 28) * 0.1) + ', 250 ' + (lift - 20) + ', 336 ' + y;
    }

    function select(key, fromUser) {
      var r = routes.filter(function (x) { return x.key === key; })[0];
      if (!r) return;
      current = key;
      var L = lang();
      $$('.hr-chip', root).forEach(function (c) {
        c.textContent = SHORT[c.dataset.key][L];
        c.setAttribute('aria-selected', String(c.dataset.key === key));
      });
      if (nameEl) nameEl.textContent = L === 'sk' ? r.sk : r.en;
      if (subEl) subEl.textContent = L === 'sk' ? r.skSub : r.enSub;
      if (timeEl) timeEl.textContent = r.timeLabel;
      if (kmEl) countUp(kmEl, r.km, 700);
      if (destLabel) destLabel.textContent = SHORT[key][L];
      var d = curve(r.km);
      if (path) {
        path.setAttribute('d', d);
        if (track) track.setAttribute('d', d);
        var len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        if (!reduceMotion) {
          path.style.transition = 'none';
          path.style.strokeDashoffset = String(len);
          void path.getBoundingClientRect();
          path.style.transition = 'stroke-dashoffset 1.3s cubic-bezier(.16,1,.3,1)';
          path.style.strokeDashoffset = '0';
        } else { path.style.strokeDashoffset = '0'; }
        startT = performance.now();
        if (!raf && car) raf = requestAnimationFrame(drive);
        if (reduceMotion && car) placeCar(1);
      }
      // keep the quick-dispatch select in sync when the option exists
      if (fromUser && opts.syncForm !== false) {
        var qb = document.getElementById('qbRoute');
        if (qb && $('option[value="' + key + '"]', qb)) qb.value = key;
      }
    }

    function placeCar(t) {
      if (!path || !car) return;
      var len = path.getTotalLength();
      var p = path.getPointAtLength(len * t);
      var p2 = path.getPointAtLength(Math.min(len, len * t + 1));
      var ang = Math.atan2(p2.y - p.y, p2.x - p.x) * 180 / Math.PI;
      car.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
    }

    function drive(now) {
      var DUR = 3600, PAUSE = 900;
      var t = ((now - startT) % (DUR + PAUSE));
      var p = Math.min(1, t / DUR);
      var eased = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      placeCar(eased);
      raf = requestAnimationFrame(drive);
    }

    function schedule() {
      if (reduceMotion || opts.auto === false) return;
      clearTimeout(autoTimer);
      autoTimer = setTimeout(function () {
        if (userPaused || document.hidden) { schedule(); return; }
        var i = chipKeys.indexOf(current);
        select(chipKeys[(i + 1) % chipKeys.length], false);
        schedule();
      }, 4800);
    }

    root.addEventListener('pointerenter', function () { root.classList.add('hr-paused'); clearTimeout(autoTimer); });
    root.addEventListener('pointerleave', function () { if (!userPaused) { root.classList.remove('hr-paused'); schedule(); } });
    new MutationObserver(function () { if (current) select(current, false); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    select(opts.start || chipKeys[Math.min(2, chipKeys.length - 1)], false);
    schedule();
    return { select: select };
  }

  /* ---------- 7. Deep-link prefill (?route=krakov&kind=airport) ---------- */
  function prefillFromUrl() {
    var q = new URLSearchParams(window.location.search);
    var route = q.get('route'), kind = q.get('kind');
    if (!route && !kind) return;
    if (typeof ROUTES === 'undefined') return;
    var r = route && ROUTES.filter(function (x) { return x.key === route; })[0];
    var to = document.getElementById('fTo'), kindSel = document.getElementById('fServiceKind');
    if (r && to) {
      to.value = lang() === 'sk' ? r.sk : r.en;
      if (kindSel) kindSel.value = r.cat === 'event' ? 'wedding_event' : r.cat === 'airport' ? 'airport' : 'tatras_trip';
      var pr = document.getElementById('planRoute'), pk = document.getElementById('planKm');
      if (pr && $('option[value="' + r.key + '"]', pr)) { pr.value = r.key; if (pk) pk.value = String(r.km); }
      if (typeof updateDeparturePlanner === 'function') updateDeparturePlanner();
    }
    if (kind && kindSel && $('option[value="' + kind + '"]', kindSel)) kindSel.value = kind;
    if (typeof updateDynamicFormField === 'function') updateDynamicFormField();
  }

  /* ---------- 8. Blog filter + search ---------- */
  function setupBlogFilter() {
    var chips = $$('[data-blog-filter]');
    var cards = $$('[data-blog-card]');
    if (!chips.length || !cards.length) return;
    var input = $('#blogSearch'), empty = $('.blog-empty');
    var active = 'all';
    var apply = function () {
      var term = (input && input.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (active === 'all' || c.dataset.category === active) && (!term || c.textContent.toLowerCase().indexOf(term) !== -1);
        c.classList.toggle('is-hidden', !ok);
        if (ok) { shown++; c.classList.add('is-in'); }
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    };
    chips.forEach(function (b) {
      b.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        active = b.dataset.blogFilter;
        apply();
      });
    });
    if (input) input.addEventListener('input', apply);
  }

  /* ---------- 9. Share buttons ---------- */
  function setupShare() {
    $$('[data-share]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var data = { title: document.title, url: window.location.href };
        if (btn.dataset.share === 'native' && navigator.share) { navigator.share(data).catch(function () {}); return; }
        if (navigator.clipboard) {
          navigator.clipboard.writeText(data.url).then(function () {
            var old = btn.textContent; btn.textContent = '✓ Odkaz skopírovaný';
            setTimeout(function () { btn.textContent = old; }, 1800);
          });
        }
      });
    });
  }

  /* ---------- 10. Marquee duplication for seamless loop ---------- */
  function setupMarquee() {
    var track = document.getElementById('destMarquee');
    if (!track || track.dataset.cloned) return;
    track.dataset.cloned = '1';
    Array.prototype.slice.call(track.children).forEach(function (n) {
      var c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; track.appendChild(c);
    });
  }

  function init() {
    splitHeading();
    setupMarquee();
    setupReveal();
    setupScroll();
    setupPointerFx();
    initRouteWidget(document.getElementById('heroRoute'));
    var pageWidget = document.getElementById('routePageWidget');
    if (pageWidget) initRouteWidget(pageWidget, { chips: [pageWidget.dataset.route], start: pageWidget.dataset.route, auto: false, syncForm: false });
    prefillFromUrl();
    setupBlogFilter();
    setupShare();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
