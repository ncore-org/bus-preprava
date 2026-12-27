#!/usr/bin/env node
// Static site generator for STARIA KEŽMAROK (zero dependencies, Node >= 22).
// Source of truth: content/*.mjs, content/blog/*.html, content/routes.json.
// Hand-authored root files (index.html, app.js, styles.css, motion.*) are copied as-is.
//
//   node scripts/build.mjs            -> ./dist
//   BUILD_OUT=_site node scripts/build.mjs

import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICES, ROUTE_NOTES, ARTICLES, CATEGORY_LABELS, NEW_ARTICLE_META } from '../content/data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(ROOT, process.env.BUILD_OUT ?? 'dist');
const ASSET_VERSION = createHash('sha256')
  .update(await readFile(path.join(ROOT, 'styles.css')))
  .update(await readFile(path.join(ROOT, 'motion.css')))
  .update(await readFile(path.join(ROOT, 'theme.css')))
  .update(await readFile(path.join(ROOT, 'app.js')))
  .update(await readFile(path.join(ROOT, 'motion.js')))
  .digest('hex')
  .slice(0, 12);
const ROUTES = JSON.parse(await readFile(path.join(ROOT, 'content/routes.json'), 'utf8'));
const BLOG_META = { ...JSON.parse(await readFile(path.join(ROOT, 'content/blog-meta.json'), 'utf8')), ...NEW_ARTICLE_META };

const IMG = { hero: 'staria-hero.webp', interior: 'staria-interior.webp', occasions: 'staria-occasions.webp' };
const IMG_ALT = {
  hero: 'Čierny Hyundai Staria 8+1 pod štítmi Vysokých Tatier',
  interior: 'Interiér čierneho Hyundai Staria s klasickou strechou bez panoramatického presklenia',
  occasions: 'Čierny Hyundai Staria pristavený pred kaštieľom',
};
const MONTHS = ['januára', 'februára', 'marca', 'apríla', 'mája', 'júna', 'júla', 'augusta', 'septembra', 'októbra', 'novembra', 'decembra'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (s) => s.replace(/<[^>]+>/g, '');
const slugify = (s) => stripTags(s).replace(/^\d+\.\s*/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d}. ${MONTHS[m - 1]} ${y}`; };
const urlFor = (p) => `${SITE.origin}${SITE.basePath}/${p}`;
const hhmm = (mins) => { const m = ((mins % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const shortName = (r) => r.sk.replace(/\s*\(.*?\)/g, '').replace(/^Letisko\s+/, '');

const ICONS = [
  'M12 3L4 7V12C4 16.97 7.41 21.6 12 22.75C16.59 21.6 20 16.97 20 12V7L12 3Z M9 12.5L11 14.5L15.5 10',
  'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  'M3 12h18 M3 6h18 M3 18h12',
  'M12 8v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  'M4 7h16v12H4z M8 7V5h8v2',
  'M7 17l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7z',
];
const icon = (i) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="${ICONS[i % ICONS.length]}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ------------------------------------------------------------------ layout */

function layout({ depth, title, description, canonical, body, jsonld = [], image = 'hero', article = false, active = '' }) {
  const root = '../'.repeat(depth);
  const phoneLink = /^\d{7,15}$/.test(SITE.phoneRaw) && !/0{6,}/.test(SITE.phoneRaw)
    ? `<a href="tel:+${esc(SITE.phoneRaw)}" class="mono-link">${esc(SITE.phoneDisplay)}</a>` : '';
  const emailLink = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE.email) && SITE.email.toLowerCase() !== 'info@prepravakezmarok.sk'
    ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : '';
  const ld = jsonld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n  ');
  const svc = SERVICES.map((s) => `<a href="${root}sluzby/${s.slug}/">${esc(s.navLabel)}</a>`).join('');
  const navA = (k, href, label) => `<a href="${root}${href}"${active === k ? ' class="active" aria-current="page"' : ''}>${label}</a>`;
  return `<!DOCTYPE html>
<html lang="sk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="theme-color" content="#06070a" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="${article ? 'article' : 'website'}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${urlFor('assets/' + IMG[image])}" />
  <meta property="og:locale" content="sk_SK" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/svg+xml" href="${root}favicon.svg" />
  <link rel="manifest" href="${root}manifest.webmanifest" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${root}styles.css?v=${ASSET_VERSION}" />
  <link rel="stylesheet" href="${root}motion.css?v=${ASSET_VERSION}" />
  <link rel="stylesheet" href="${root}theme.css?v=${ASSET_VERSION}" />
  ${ld}
</head>
<body>
  ${article ? '<div class="reading-progress" aria-hidden="true"></div>' : ''}
  <a href="#mainContent" class="skip-link">Preskočiť na hlavný obsah</a>

  <div class="topbar">
    <div class="container topbar-inner">
      <div class="topbar-status"><span class="live-dot" aria-hidden="true"></span><span>Súkromná preprava z Kežmarku · Letiská · Tatry · Oslavy</span></div>
      <div class="topbar-right">
        <span class="topbar-pill">CENA DOHODOU</span>
        ${phoneLink}${phoneLink && emailLink ? '<span class="sep" aria-hidden="true">/</span>' : ''}${emailLink}
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container nav-wrap">
      <a href="${root}index.html" class="brand" aria-label="${SITE.brand} — Domov">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 36 36" width="34" height="34" fill="none"><rect x="1.5" y="1.5" width="33" height="33" rx="9" fill="#0E1118" stroke="#D6B26E" stroke-opacity="0.55" stroke-width="1.5"/><path d="M7.5 20.5C7.5 15.5 11.2 12 16.5 11.5H24.8C27.6 11.5 29.4 13.8 30 17.8L30.3 22C30.3 23.4 29.2 24.3 27.7 24.3H9.6C8.3 24.3 7.5 23.4 7.5 22V20.5Z" stroke="#EFD6A2" stroke-width="1.75" stroke-linejoin="round"/><path d="M8.5 18.2H15.8" stroke="#D6B26E" stroke-width="1.75" stroke-linecap="round"/><circle cx="12.5" cy="24.3" r="2.4" fill="#0E1118" stroke="#EFD6A2" stroke-width="1.75"/><circle cx="25.2" cy="24.3" r="2.4" fill="#0E1118" stroke="#EFD6A2" stroke-width="1.75"/></svg>
        </span>
        <span class="brand-text"><strong>${SITE.brand}</strong><small>Súkromná preprava · 8+1</small></span>
      </a>
      <nav class="nav-links" id="navLinks" aria-label="Hlavná navigácia">
        ${navA('home', 'index.html', 'Domov')}
        <span class="nav-dd${active === 'services' ? ' active' : ''}">
          <button type="button" class="nav-dd-btn" aria-haspopup="true" aria-expanded="false">Služby <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
          <span class="nav-dd-menu">${svc}</span>
        </span>
        ${navA('vehicle', 'vozidlo/', 'Hyundai Staria')}
        ${navA('routes', 'index.html#trasy', 'Trasy')}
        ${navA('planner', 'index.html#planovac', 'Plánovač')}
        ${navA('blog', 'blog/', 'Blog')}
      </nav>
      <div class="nav-actions">
        <a href="${root}index.html#rezervacia" class="btn btn-sm btn-gold nav-cta">Nezáväzný dopyt</a>
        <button class="menu-toggle" id="menuToggle" type="button" aria-label="Otvoriť menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>

  <main id="mainContent">
${body.replaceAll('../index.html', root + 'index.html')}
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <div class="brand footer-brand"><span class="brand-text"><strong>${SITE.brand}</strong><small>Hyundai Staria · 8+1 · Cena dohodou</small></span></div>
        <p class="footer-desc">Prémiová súkromná preprava osôb z Kežmarku a Vysokých Tatier na letiská, svadby, oslavy a firemné podujatia po celom Slovensku a EÚ.</p>
      </div>
      <div class="footer-col"><strong>Služby</strong>${SERVICES.map((s) => `<a href="${root}sluzby/${s.slug}/">${esc(s.navLabel)}</a>`).join('')}<a href="${root}vozidlo/">Hyundai Staria 8+1</a></div>
      <div class="footer-col"><strong>Letiská &amp; trasy</strong>${['poprad', 'kosice', 'krakov', 'budapest', 'bratislava', 'vieden', 'zakopane'].map((k) => { const r = ROUTES.find((x) => x.key === k); return `<a href="${root}trasy/${k}/">${esc(shortName(r))}</a>`; }).join('')}</div>
      <div class="footer-col"><strong>Magazín</strong><a href="${root}blog/">Všetky články</a>${ARTICLES.slice(0, 4).map((a) => `<a href="${root}blog/${a.slug}/">${esc(BLOG_META[a.slug].h1.replace(/:.*/, ''))}</a>`).join('')}</div>
    </div>
    <div class="container footer-bottom">
      <span>© ${new Date().getFullYear()} ${SITE.brand} · Preprava osôb 8+1 · Ceny dohodou</span>
      <span class="muted">Základňa: Kežmarok, Prešovský kraj, Slovensko</span>
    </div>
  </footer>

  <div class="mobile-dock" aria-label="Rýchle akcie na mobile">
    <a href="${root}index.html#sluzby" class="dock-btn dock-ghost">Služby</a>
    <a href="${root}blog/" class="dock-btn dock-ghost">Blog</a>
    <a href="${root}index.html#rezervacia" class="dock-btn dock-gold">Dopyt</a>
  </div>

  <script>window.__ROUTES__=${JSON.stringify(ROUTES)};</script>
  <script>
    (function () {
      var t = document.getElementById('menuToggle'), n = document.getElementById('navLinks');
      if (t && n) {
        var close = function () { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); };
        t.addEventListener('click', function () { var open = !n.classList.contains('open'); n.classList.toggle('open', open); t.setAttribute('aria-expanded', String(open)); });
        n.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
        document.addEventListener('click', function (e) { if (n.classList.contains('open') && !n.contains(e.target) && !t.contains(e.target)) close(); });
        window.addEventListener('resize', function () { if (window.innerWidth > 980) close(); }, { passive: true });
      }
      document.querySelectorAll('.nav-dd-btn').forEach(function (b) {
        b.addEventListener('click', function () { var d = b.parentElement; var open = !d.classList.contains('open'); d.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open)); });
      });
    })();
  </script>
  <script src="${root}motion.js?v=${ASSET_VERSION}" defer></script>
</body>
</html>
`;
}

/* ---------------------------------------------------------------- helpers */

const breadcrumb = (root, trail) => `<nav class="breadcrumb" aria-label="Drobková navigácia"><a href="${root}index.html">Domov</a>${trail.map(([label, href]) => `<span>/</span>${href ? `<a href="${root}${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`}`).join('')}</nav>`;

const ldBreadcrumb = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: urlFor(p) })),
});
const ldFaq = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const faqBlock = (faq) => `<div class="faq-list">${faq.map(([q, a], i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;

const ctaBand = (root, { title, text, href, label = 'Nezáväzný dopyt' }) => `
    <section class="section"><div class="container"><div class="cta-band">
      <div><span class="pill-agreement">Cena dohodou</span><h2 style="margin-top:.7rem">${title}</h2><p>${text}</p></div>
      <div class="cta-row"><a class="btn btn-gold" href="${root}${href}">${label}</a>${/^\d{7,15}$/.test(SITE.phoneRaw) && !/0{6,}/.test(SITE.phoneRaw) ? `<a class="btn btn-ghost" href="tel:+${esc(SITE.phoneRaw)}">Zavolať ${esc(SITE.phoneDisplay)}</a>` : ''}</div>
    </div></div></section>`;

const routeCard = (root, r) => {
  const href = r.key === 'svadba' ? `${root}sluzby/svadby-oslavy/` : `${root}trasy/${r.key}/`;
  return `<a class="rcard" href="${href}"><small>${r.cat === 'airport' ? 'Letisko' : r.cat === 'event' ? 'Akcia' : 'Tatry &amp; región'} · ${r.km} km</small><strong>${esc(shortName(r))}</strong><span>${esc(r.skSub)}</span></a>`;
};
const articleCard = (root, a) => {
  const m = BLOG_META[a.slug];
  return `<a class="rcard" href="${root}blog/${a.slug}/"><small>${esc(CATEGORY_LABELS[a.category])} · ${a.read} min</small><strong>${esc(m.h1)}</strong><span>${esc(m.description.slice(0, 110))}…</span></a>`;
};

const widget = (r, id, withChips) => `
<div class="hero-route" id="${id}" data-route="${r.key}">
  <div class="hr-head"><span class="live-dot" aria-hidden="true"></span><span>Trasa z Kežmarku</span></div>
  <div class="hr-stage">
    <svg viewBox="0 0 360 120" class="hr-svg" role="img" aria-label="Animovaná trasa z Kežmarku do ${esc(shortName(r))}">
      <defs><linearGradient id="hrGrad" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#EFD6A2"/><stop offset="1" stop-color="#D6B26E"/></linearGradient><filter id="hrGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>
      <path id="hrTrack" class="hr-track" d="M24 88 C 110 20, 250 20, 336 88"/><path id="hrPath" class="hr-path" d="M24 88 C 110 20, 250 20, 336 88"/>
      <circle class="hr-node hr-origin" cx="24" cy="88" r="6"/><circle class="hr-node-ring" cx="24" cy="88" r="12"/>
      <circle id="hrDestNode" class="hr-node hr-dest" cx="336" cy="88" r="6"/><circle id="hrDestRing" class="hr-node-ring" cx="336" cy="88" r="12"/>
      <g id="hrCar"><circle r="9" fill="#D6B26E" opacity=".35" filter="url(#hrGlow)"/><rect x="-7" y="-4" width="14" height="8" rx="3" fill="#0E1118" stroke="#EFD6A2" stroke-width="1.4"/></g>
      <text x="24" y="110" class="hr-label">Kežmarok</text><text id="hrDestLabel" x="336" y="110" text-anchor="end" class="hr-label">${esc(shortName(r))}</text>
    </svg>
  </div>
  <div class="hr-readout">
    <div><strong id="hrDest">${esc(r.sk)}</strong><span id="hrSub" class="hr-sub">${esc(r.skSub)}</span></div>
    <div class="hr-metrics mono"><span><b id="hrKm">${r.km}</b> km</span><span><b id="hrTime">${esc(r.timeLabel)}</b></span></div>
  </div>
  ${withChips ? '<div class="hr-chips" id="hrChips" role="group" aria-label="Výber cieľa trasy"></div>' : ''}
</div>`;

const iconFeatures = (features) => `<div class="feature-grid">${features.map(([t, d], i) => `<article class="feature"><div class="f-icon">${icon(i)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div>`;
const timeline = (steps) => `<ol class="timeline">${steps.map(([t, d]) => `<li><strong>${esc(t)}</strong><p>${esc(d)}</p></li>`).join('')}</ol>`;
const checklist = (items) => `<ul class="checklist">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const factStrip = (facts) => `<div class="fact-strip">${facts.map(([k, v]) => `<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('')}</div>`;
const sectionHead = (kicker, title, intro = '') => `<div class="section-header-split"><div><p class="section-kicker">${esc(kicker)}</p><h2>${title}</h2></div>${intro ? `<p class="section-intro">${intro}</p>` : ''}</div>`;

/* ------------------------------------------------------------------ pages */

function servicePage(s) {
  const root = '../../';
  const heroImg = `${root}assets/${IMG[s.image]}`;
  const body = `
    <section class="page-hero"><div class="container page-hero-grid">
      <div>
        ${breadcrumb(root, [['Služby', null], [s.navLabel, null]])}
        <span class="pill-gold">${esc(s.kicker)}</span>
        <h1>${s.h1}</h1>
        <p class="lead">${esc(s.lead)}</p>
        <div class="cta-row"><a class="btn btn-gold" href="${root}index.html?kind=${s.kind}#rezervacia">Vyžiadať cenu dohodou</a><a class="btn btn-ghost" href="${root}index.html#planovac">Plánovač odchodu</a></div>
        ${factStrip(s.facts)}
      </div>
      <figure class="page-hero-media"><img src="${heroImg}" alt="${esc(s.imageAlt)}" width="1120" height="840" fetchpriority="high" /><span class="pill-dark ph-tag mono">STARIA 8+1</span></figure>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHead('Čo získate', 'Preprava, ktorá funguje bez improvizácie')}
      ${iconFeatures(s.features)}
    </div></section>

    <section class="section section-alt"><div class="container split-2">
      <div>${sectionHead('Postup', 'Ako to funguje')}${timeline(s.steps)}</div>
      <div>${sectionHead('Pripravte si', 'Čo nám pošlite')}<p class="muted">Čím viac informácií, tým presnejšia ponuka. Postačí aj hrubý plán.</p>${checklist(s.checklist)}
        <div class="cta-row" style="margin-top:1.6rem"><a class="btn btn-gold" href="${root}index.html?kind=${s.kind}#rezervacia">Odoslať dopyt</a></div></div>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHead('Trasy a ciele', 'Obľúbené destinácie k tejto službe')}
      <div class="related-grid">${s.routes.map((k) => routeCard(root, ROUTES.find((r) => r.key === k))).join('')}</div>
    </div></section>

    <section class="section section-alt"><div class="container">
      ${sectionHead('Z blogu', 'Užitočné články')}
      <div class="related-grid">${s.articles.map((slug) => articleCard(root, ARTICLES.find((a) => a.slug === slug))).join('')}</div>
    </div></section>

    <section class="section"><div class="container faq-wrap">
      <div class="section-head-center"><p class="section-kicker">FAQ</p><h2>Časté otázky</h2></div>
      ${faqBlock(s.faq)}
    </div></section>
    ${ctaBand(root, { title: 'Dohodnime sa na preprave na mieru', text: 'Pošlite dátum, trasu a počet osôb. Ozveme sa s cenou dohodou a potvrdením termínu.', href: `index.html?kind=${s.kind}#rezervacia` })}`;
  return layout({
    depth: 2, title: s.title, description: s.description, canonical: urlFor(`sluzby/${s.slug}/`), image: s.image, active: 'services', body,
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'Service', name: stripTags(s.h1), description: s.description, areaServed: 'Kežmarok, Vysoké Tatry, Slovensko, Poľsko, Rakúsko, Maďarsko', provider: { '@type': 'TaxiService', name: SITE.brand, ...(/^\d{7,15}$/.test(SITE.phoneRaw) && !/0{6,}/.test(SITE.phoneRaw) ? { telephone: `+${SITE.phoneRaw}` } : {}) }, offers: { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', description: 'Cena dohodou' } } },
      ldFaq(s.faq), ldBreadcrumb([['Domov', ''], [s.navLabel, `sluzby/${s.slug}/`]]),
    ],
  });
}

function routePage(r) {
  const root = '../../';
  const n = ROUTE_NOTES[r.key];
  const name = shortName(r);
  const isAirport = r.cat === 'airport';
  const drive = r.driveMin + r.safetyMin;
  const rows = (isAirport
    ? { label: 'Čas odletu', buffer: 120, times: ['06:15', '09:40', '13:30', '18:05'], bufLabel: '2 h pred odletom' }
    : { label: 'Začiatok programu', buffer: 30, times: ['08:30', '10:00', '13:00', '16:30'], bufLabel: '30 min rezerva na mieste' })
  ;
  const table = `<div class="table-wrap"><table class="routes-table"><thead><tr><th>${rows.label}</th><th>Odchod z Kežmarku (orientačne)</th><th>Poznámka</th></tr></thead><tbody>${rows.times.map((t) => { const raw = toMin(t) - rows.buffer - drive; return `<tr><td class="mono">${t}</td><td class="mono"><strong>${hhmm(raw)}</strong>${raw < 0 ? ' <span class="route-sub">(v noci pred akciou)</span>' : ''}</td><td><span class="route-sub">jazda ${esc(r.timeLabel)} + rezerva ${r.safetyMin} min + ${rows.bufLabel}</span></td></tr>`; }).join('')}</tbody></table></div>`;
  const faq = [
    [`Ako dlho trvá cesta z Kežmarku do cieľa ${name}?`, `Čistý čas jazdy je približne ${r.timeLabel} (${r.km} km). Pridávame rezervu ${r.safetyMin} minút na premávku, počasie a hranice.`],
    ['Ako sa určuje cena?', 'Vždy dohodou vopred za celé vozidlo podľa trasy, času a prípadného čakania. Žiadny taxameter ani skryté príplatky.'],
    ['Koľko osôb sa zmestí?', 'Vozidlo má konfiguráciu 8 + 1, teda 8 pasažierov a vodiča. Batožinu uveďte pri dopyte.'],
  ];
  const others = ROUTES.filter((x) => x.key !== r.key && x.key !== 'svadba').slice(0, 6);
  const body = `
    <section class="page-hero"><div class="container page-hero-grid">
      <div>
        ${breadcrumb(root, [['Trasy', 'index.html#trasy'], [name, null]])}
        <span class="pill-gold">${isAirport ? 'Letiskový transfer' : 'Tatry &amp; región'} · ${r.km} km</span>
        <h1>Odvoz z Kežmarku: <em class="editorial-accent">${esc(name)}</em></h1>
        <p class="lead">${esc(n.headline)}. Súkromný čierny Hyundai Staria pre až 8 osôb, pristavenie na vašu adresu.</p>
        <div class="cta-row"><a class="btn btn-gold" href="${root}index.html?route=${r.key}#rezervacia">Vyžiadať cenu dohodou</a><a class="btn btn-ghost" href="${root}index.html?route=${r.key}#planovac">Naplánovať čas odchodu</a></div>
      </div>
      <div class="route-visual">${widget(r, 'routePageWidget', false)}</div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="container">
      ${factStrip([['Vzdialenosť', `${r.km} km`], ['Čas jazdy', r.timeLabel], ['Rezerva na cestu', `${r.safetyMin} min`], ['Cena', 'Dohodou']])}
    </div></section>

    <section class="section section-alt"><div class="container">
      ${sectionHead('Plánovanie', 'Kedy vyraziť z Kežmarku', 'Orientačné časy odchodu. Presný čas doladíme podľa aktuálnej premávky a počasia.')}
      ${table}
    </div></section>

    <section class="section"><div class="container split-2">
      <div>${sectionHead('Dobré vedieť', `Tipy pre trasu ${esc(name)}`)}${checklist(n.notes)}</div>
      <div>${sectionHead('Postup', 'Ako objednať')}${timeline([['Pošlite dopyt', 'Dátum, čas, počet osôb a batožiny.'], ['Dohodneme cenu', 'Jasná cena za vozidlo vopred.'], ['Pristavíme sa', 'Na dohodnutej adrese v Kežmarku alebo okolí.']])}</div>
    </div></section>

    <section class="section section-alt"><div class="container">
      ${sectionHead('Ďalšie trasy', 'Obľúbené destinácie')}
      <div class="related-grid">${others.map((x) => routeCard(root, x)).join('')}</div>
    </div></section>

    <section class="section"><div class="container faq-wrap"><div class="section-head-center"><p class="section-kicker">FAQ</p><h2>Časté otázky k trase</h2></div>${faqBlock(faq)}</div></section>
    ${ctaBand(root, { title: `Chcete sa dostať do cieľa ${esc(name)} pohodlne?`, text: 'Napíšte nám termín. Pripravíme čas odchodu a cenu dohodou.', href: `index.html?route=${r.key}#rezervacia` })}`;
  return layout({
    depth: 2, title: `Odvoz z Kežmarku: ${name} (${r.km} km) | STARIA KEŽMAROK`,
    description: `Súkromný odvoz z Kežmarku do cieľa ${name}: ${r.km} km, približne ${r.timeLabel}. Čierny Hyundai Staria 8+1, plánovanie odchodu, cena dohodou.`,
    canonical: urlFor(`trasy/${r.key}/`), image: 'hero', active: 'routes', body,
    jsonld: [ldFaq(faq), ldBreadcrumb([['Domov', ''], [`${name}`, `trasy/${r.key}/`]])],
  });
}

function vehiclePage() {
  const root = '../';
  const specs = [
    ['Model', 'Hyundai Staria'], ['Prevedenie', 'Čierna metalíza'], ['Kapacita', '8 cestujúcich + vodič (8 + 1)'],
    ['Batožina', 'Závisí od počtu cestujúcich a rozmerov batožiny'],
    ['Strecha a osvetlenie', 'Bez panoramatickej strechy a dekoratívneho LED osvetlenia'], ['Cena prepravy', 'Dohodou'],
  ];
  const modes = [
    ['8 + 1 · Plná kapacita', 'Osem miest pre cestujúcich a samostatné miesto vodiča. Objem batožiny závisí od počtu osôb a rozmerov batožiny.'],
    ['6 + 1 · Športová výbava', 'Pri menšej skupine môže zostať viac priestoru na výbavu. Rozmery potvrďte pred cestou.'],
    ['4 + 1 · Menšia skupina', 'Počet cestujúcich a rozmery batožiny určujú, koľko priestoru zostane vo vozidle.'],
  ];
  const body = `
    <section class="page-hero"><div class="container page-hero-grid">
      <div>
        ${breadcrumb(root, [['Hyundai Staria 8+1', null]])}
        <span class="pill-gold">Flotila · Vlajková loď</span>
        <h1>Hyundai Staria <em class="editorial-accent">Čierna metalíza · 8 + 1</em></h1>
        <p class="lead">Čierny Hyundai Staria pre súkromné jazdy z Kežmarku. Kabína má klasickú strechu bez panoramatického presklenia a dekoratívneho LED osvetlenia.</p>
        <div class="cta-row"><a class="btn btn-gold" href="${root}index.html#rezervacia">Pripraviť dopyt · Cena dohodou</a><a class="btn btn-ghost" href="${root}index.html#vozidlo">Pozrieť pôdorys sedadiel</a></div>
        <nav class="vehicle-destinations" aria-label="Obľúbené ciele z Kežmarku"><span>Z Kežmarku</span><a href="${root}trasy/poprad/">Poprad</a><a href="${root}trasy/strbske/">Štrbské Pleso</a><a href="${root}trasy/tatry/">Vysoké Tatry</a><a href="${root}trasy/zakopane/">Zakopané</a></nav>
      </div>
      <figure class="page-hero-media"><img src="${root}assets/staria-interior.webp" alt="${esc(IMG_ALT.interior)}" width="1200" height="900" fetchpriority="high"/><span class="pill-dark ph-tag mono">INTERIÉR</span></figure>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHead('Galéria', 'Exteriér, interiér a pristavenie')}
      <div class="feature-grid">
        ${['hero', 'interior', 'occasions'].map((k, i) => `<figure class="interior-frame" style="margin:0"><img src="${root}assets/${IMG[k]}" alt="${esc(IMG_ALT[k])}" loading="lazy" decoding="async" /><figcaption class="interior-caption"><span>${['Exteriér pod Tatrami', 'Interiér 8+1', 'Svadby a oslavy'][i]}</span><span class="mono">0${i + 1}</span></figcaption></figure>`).join('')}
      </div>
    </div></section>

    <section class="section section-alt"><div class="container split-2">
      <div>${sectionHead('Technické údaje', 'Výbava a parametre')}
        <div class="table-wrap"><table class="routes-table"><tbody>${specs.map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div></div>
      <div>${sectionHead('Konfigurácie', 'Prispôsobíme kabínu vašej jazde')}${timeline(modes)}</div>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHead('Prečo Staria', 'Priestor, pokoj a štýl')}
      ${iconFeatures([
        ['Jedno auto namiesto dvoch', 'Celá skupina cestuje spolu. Menej organizácie, menej parkovania, viac času na rozhovor.'],
        ['Priestor podľa obsadenia', 'Rozmery kufrov a počet cestujúcich ovplyvňujú dostupný priestor. Pri lyžiach alebo kočíku ich uveďte v dopyte.'],
        ['Kapacita 8+1', 'Osem miest pre cestujúcich a samostatné miesto pre vodiča.'],
        ['Reprezentatívny vzhľad', 'Čierna metalíza pôsobí elegantne na svadbách aj pri firemných hosťoch.'],
        ['Strecha bez panorámy', 'Konkrétna verzia vozidla nemá panoramatické presklenie ani dekoratívne LED osvetlenie.'],
        ['Doplnky na potvrdenie', 'Detskú sedačku alebo špeciálnu výbavu uveďte v dopyte; dostupnosť potvrdíme.'],
      ])}
    </div></section>

    <section class="section section-alt"><div class="container">
      ${sectionHead('Využitie', 'Na čo sa Staria najviac hodí')}
      <div class="related-grid">${SERVICES.map((s) => `<a class="rcard" href="${root}sluzby/${s.slug}/"><small>Služba</small><strong>${esc(s.navLabel)}</strong><span>${esc(s.lead.slice(0, 100))}…</span></a>`).join('')}</div>
    </div></section>
    ${ctaBand(root, { title: 'Rezervujte si čierny Hyundai Staria', text: 'Pošlite dátum, trasu a počet osôb. Cenu dohodneme vopred.', href: 'index.html#rezervacia' })}`;
  return layout({
    depth: 1, title: 'Hyundai Staria 8+1 čierna | Vozidlo a výbava | STARIA KEŽMAROK',
    description: 'Čierny Hyundai Staria z Kežmarku s miestami pre osem cestujúcich a vodiča. Batožinu plánujeme podľa počtu osôb a rozmerov. Cena dohodou.',
    canonical: urlFor('vozidlo/'), image: 'interior', active: 'vehicle', body,
    jsonld: [ldBreadcrumb([['Domov', ''], ['Hyundai Staria 8+1', 'vozidlo/']])],
  });
}

function blogIndexPage() {
  const root = '../';
  const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  const feat = ARTICLES.find((a) => a.featured) ?? sorted[0];
  const fm = BLOG_META[feat.slug];
  const rest = sorted.filter((a) => a.slug !== feat.slug);
  const card = (a) => { const m = BLOG_META[a.slug]; return `<article class="blog-card" data-blog-card data-category="${a.category}"><div><div class="blog-meta-top"><span class="pill-gold">${esc(CATEGORY_LABELS[a.category])}</span><span class="mono">${a.read} min čítania</span></div><h3><a href="${root}blog/${a.slug}/">${esc(m.h1)}</a></h3><p>${esc(m.lead)}</p></div><a href="${root}blog/${a.slug}/" class="blog-link">Čítať článok →</a></article>`; };
  const body = `
    <section class="page-hero"><div class="container">
      ${breadcrumb(root, [['Blog', null]])}
      <span class="pill-gold">Magazín · Tipy na cesty</span>
      <h1>Blog o preprave z Kežmarku <em class="editorial-accent">a Tatier</em></h1>
      <p class="lead">Praktické rady na letiská, svadby, firemné akcie a výlety. Reálne časy, doklady, plánovanie a tipy pre cestovanie s deťmi aj lyžami.</p>
    </div></section>
    <section class="section" style="padding-top:0"><div class="container">
      <article class="blog-feature" data-blog-card data-category="${feat.category}"><div class="bf-media"><img src="${root}assets/${IMG[fm.image]}" alt="${esc(IMG_ALT[fm.image])}" loading="eager" /></div><div class="bf-body"><div class="blog-meta-top"><span class="pill-gold">Odporúčame</span><span class="mono">${feat.read} min čítania</span></div><h2><a href="${root}blog/${feat.slug}/">${esc(fm.h1)}</a></h2><p class="muted">${esc(fm.lead)}</p><a class="btn btn-gold" href="${root}blog/${feat.slug}/">Čítať článok</a></div></article>
      <div class="blog-toolbar">
        <div class="filter-tabs" role="group" aria-label="Filter kategórií"><button type="button" class="filter-btn active" data-blog-filter="all" aria-pressed="true">Všetko</button>${Object.entries(CATEGORY_LABELS).map(([k, v]) => `<button type="button" class="filter-btn" data-blog-filter="${k}" aria-pressed="false">${esc(v)}</button>`).join('')}</div>
        <label class="blog-search"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.7"/><path d="M14 14l4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><input id="blogSearch" type="search" placeholder="Hľadať v článkoch…" aria-label="Hľadať v článkoch" /></label>
      </div>
      <p class="blog-result-count" id="blogResultCount" role="status" aria-live="polite"></p>
      <div class="blog-grid-full">${rest.map(card).join('')}</div>
      <p class="blog-empty">Nenašli sa žiadne články. Skúste iný výraz alebo kategóriu.</p>
    </div></section>
    ${ctaBand(root, { title: 'Máte otázku k preprave?', text: 'Napíšte nám a poradíme s trasou, časom odchodu aj cenou dohodou.', href: 'index.html#rezervacia' })}`;
  return layout({
    depth: 1, title: 'Blog o preprave z Kežmarku | Letiská, svadby, Tatry | STARIA KEŽMAROK',
    description: 'Blog s praktickými tipmi: letiskové transfery z Kežmarku, svadobná preprava, výlety do Tatier a Poľska, cestovanie s deťmi a firemná doprava.',
    canonical: urlFor('blog/'), active: 'blog', body,
    jsonld: [ldBreadcrumb([['Domov', ''], ['Blog', 'blog/']]), { '@context': 'https://schema.org', '@type': 'Blog', name: `Blog ${SITE.brand}`, url: urlFor('blog/') }],
  });
}

async function articlePage(a) {
  const root = '../../';
  const m = BLOG_META[a.slug];
  let html = await readFile(path.join(ROOT, 'content/blog', `${a.slug}.html`), 'utf8');
  const toc = [];
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => { const text = inner.replace(/\s+/g, ' ').trim(); const id = slugify(text); toc.push([id, text.replace(/^\d+\.\s*/, '')]); return `<h2 id="${id}">${text}</h2>`; });
  const related = ARTICLES.filter((x) => x.slug !== a.slug).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3);
  const body = `
    <section class="page-hero" style="padding-bottom:1.4rem"><div class="container" style="max-width:900px">
      ${breadcrumb(root, [['Blog', 'blog/'], [CATEGORY_LABELS[a.category], null]])}
      <span class="pill-gold">${esc(CATEGORY_LABELS[a.category])} · ${a.read} min čítania</span>
      <h1 style="font-size:clamp(1.9rem,3.8vw,2.9rem)">${esc(m.h1)}</h1>
      <p class="lead">${esc(m.lead)}</p>
      <p class="muted mono" style="margin:0;font-size:.82rem">Publikované ${fmtDate(a.date)} · Tím ${SITE.brand}</p>
    </div></section>
    <div class="container article-layout">
      <article class="article-shell article-prose">
        <figure class="interior-frame" style="cursor:default;margin:0 0 2rem"><img src="${root}assets/${IMG[m.image]}" alt="${esc(IMG_ALT[m.image])}" width="1120" height="630" loading="eager" /><figcaption class="interior-caption"><span>${esc(m.caption)}</span><span class="mono">${esc(CATEGORY_LABELS[a.category]).toUpperCase()}</span></figcaption></figure>
        ${html}
        <div class="share-row"><button type="button" class="btn btn-sm btn-ghost" data-share="copy">Skopírovať odkaz</button><button type="button" class="btn btn-sm btn-ghost" data-share="native">Zdieľať</button></div>
        <div class="author-box"><span class="avatar" aria-hidden="true">SK</span><div><strong>Tím ${SITE.brand}</strong><p class="muted" style="margin:.2rem 0 0">Súkromná preprava osôb z Kežmarku a Tatier. Píšeme o tom, čo sme sami overili na cestách.</p></div></div>
      </article>
      <aside class="toc" aria-label="Obsah článku"><strong>Obsah článku</strong>${toc.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}<div style="margin-top:1rem"><a class="btn btn-sm btn-gold" style="display:flex;justify-content:center;border:0" href="${root}index.html#rezervacia">Dopyt · cena dohodou</a></div></aside>
    </div>
    <section class="section section-alt"><div class="container">
      ${sectionHead('Čítajte ďalej', 'Súvisiace články')}
      <div class="related-grid">${related.map((x) => articleCard(root, x)).join('')}</div>
    </div></section>`;
  return layout({
    depth: 2, title: m.title, description: m.description, canonical: urlFor(`blog/${a.slug}/`), image: m.image, article: true, active: 'blog', body,
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'Article', headline: m.h1, description: m.description, datePublished: a.date, dateModified: SITE.updated, inLanguage: 'sk', image: urlFor(`assets/${IMG[m.image]}`), mainEntityOfPage: urlFor(`blog/${a.slug}/`), author: { '@type': 'Organization', name: SITE.brand }, publisher: { '@type': 'Organization', name: SITE.brand } },
      ldBreadcrumb([['Domov', ''], ['Blog', 'blog/'], [m.h1, `blog/${a.slug}/`]]),
    ],
  });
}

function notFoundPage() {
  const body = `
    <section class="page-hero"><div class="container" style="text-align:center;max-width:720px">
      <p class="mono" style="font-size:clamp(4rem,12vw,8rem);margin:0;color:var(--gold-light);line-height:1">404</p>
      <h1>Táto stránka neexistuje</h1>
      <p class="lead" style="margin-inline:auto">Odkaz je pravdepodobne zastaraný. Vráťte sa na úvod alebo si pozrite naše služby.</p>
      <div class="cta-row" style="justify-content:center"><a class="btn btn-gold" href="${SITE.basePath}/index.html">Späť na úvod</a><a class="btn btn-ghost" href="${SITE.basePath}/blog/">Blog</a></div>
    </div></section>`;
  // The 404 page is served from arbitrary depths, so every asset path is absolute.
  return layout({ depth: 0, title: 'Stránka nenájdená | STARIA KEŽMAROK', description: 'Stránka nenájdená.', canonical: urlFor('404.html'), body })
    .replace(/(href|src)="(?!https?:|tel:|mailto:|#|\/)([^"]+)"/g, `$1="${SITE.basePath}/$2"`)
    .replace('</head>', '<meta name="robots" content="noindex" /></head>');
}

/* -------------------------------------------------------------------- run */

async function write(rel, content) {
  const file = path.join(OUT, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  for (const f of ['index.html', 'styles.css', 'motion.css', 'theme.css', 'app.js', 'motion.js', 'favicon.svg', 'manifest.webmanifest', 'robots.txt']) {
    if (f === 'index.html') {
      const html = await readFile(path.join(ROOT, f), 'utf8');
      await writeFile(path.join(OUT, f), html
        .replace('href="styles.css"', `href="styles.css?v=${ASSET_VERSION}"`)
        .replace('href="motion.css"', `href="motion.css?v=${ASSET_VERSION}"`)
        .replace('href="theme.css"', `href="theme.css?v=${ASSET_VERSION}"`)
        .replace('src="app.js"', `src="app.js?v=${ASSET_VERSION}"`)
        .replace('src="motion.js"', `src="motion.js?v=${ASSET_VERSION}"`));
    } else {
      await cp(path.join(ROOT, f), path.join(OUT, f));
    }
  }
  await cp(path.join(ROOT, 'assets'), path.join(OUT, 'assets'), { recursive: true });
  await writeFile(path.join(OUT, '.nojekyll'), '');

  const urls = ['', 'vozidlo/', 'blog/'];
  for (const s of SERVICES) { await write(`sluzby/${s.slug}/index.html`, servicePage(s)); urls.push(`sluzby/${s.slug}/`); }
  for (const r of ROUTES.filter((x) => x.key !== 'svadba')) { await write(`trasy/${r.key}/index.html`, routePage(r)); urls.push(`trasy/${r.key}/`); }
  await write('vozidlo/index.html', vehiclePage());
  await write('blog/index.html', blogIndexPage());
  for (const a of ARTICLES) { await write(`blog/${a.slug}/index.html`, await articlePage(a)); urls.push(`blog/${a.slug}/`); }
  await write('404.html', notFoundPage());

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${urlFor(u)}</loc><lastmod>${SITE.updated}</lastmod><changefreq>${u.startsWith('blog/') ? 'monthly' : 'weekly'}</changefreq><priority>${u === '' ? '1.0' : u.startsWith('blog/') ? '0.6' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`;
  await write('sitemap.xml', sitemap);
  if (!existsSync(path.join(OUT, 'robots.txt'))) await write('robots.txt', '');
  const robots = (await readFile(path.join(OUT, 'robots.txt'), 'utf8')).split('\n').filter((l) => l.trim() && !/^sitemap:/i.test(l)).join('\n');
  await write('robots.txt', `${robots}\nSitemap: ${urlFor('sitemap.xml')}\n`);

  console.log(`Built ${urls.length} pages -> ${path.relative(ROOT, OUT) || '.'}`);
}

await main();
