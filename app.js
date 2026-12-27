/**
 * Centrálna konfigurácia pre Preprava Kežmarok.
 * Upravte telefón, e-mail, WhatsApp a orientačné sadzby na jednom mieste.
 */
const SITE_CONFIG = {
  phoneDisplay: '+421 900 000 000',
  phoneRaw: '421900000000',
  email: 'info@prepravakezmarok.sk',
  baseFee: 18,
  ratePerKm: 0.95,
  roundtripDiscount: 0.92,
  minPrice: 25
};

const ROUTES = [
  { key: 'poprad', sk: 'Letisko Poprad-Tatry (TAT)', en: 'Poprad-Tatry Airport (TAT)', km: 18, time: '~22 min', price: 35 },
  { key: 'tatry', sk: 'Tatranská Lomnica / Starý Smokovec', en: 'Tatranská Lomnica / Starý Smokovec', km: 16, time: '~20 min', price: 30 },
  { key: 'strbske', sk: 'Štrbské Pleso', en: 'Štrbské Pleso', km: 34, time: '~40 min', price: 55 },
  { key: 'kosice', sk: 'Letisko Košice (KSC)', en: 'Košice Airport (KSC)', km: 135, time: '~1 h 45 min', price: 145 },
  { key: 'krakov', sk: 'Letisko Krakov (KRK)', en: 'Kraków Airport (KRK)', km: 175, time: '~2 h 50 min', price: 185 },
  { key: 'budapest', sk: 'Letisko Budapešť (BUD)', en: 'Budapest Airport (BUD)', km: 290, time: '~3 h 45 min', price: 295 },
  { key: 'bratislava', sk: 'Letisko Bratislava (BTS)', en: 'Bratislava Airport (BTS)', km: 345, time: '~3 h 50 min', price: 340 },
  { key: 'vieden', sk: 'Letisko Viedeň Schwechat (VIE)', en: 'Vienna Airport (VIE)', km: 410, time: '~4 h 30 min', price: 400 }
];

const I18N = {
  sk: {
    'nav.services': 'Služby',
    'nav.vehicle': 'Vozidlo',
    'nav.routes': 'Trasy a ceny',
    'nav.calc': 'Kalkulačka',
    'nav.faq': 'FAQ',
    'nav.book': 'Rezervovať',
    'hero.eyebrow': 'Kežmarok · Vysoké Tatry · Letiská EÚ',
    'hero.title': 'Prémiová preprava osôb v čiernom Hyundai Staria',
    'hero.lead': 'Spoľahlivé transfery na letiská, reprezentatívny odvoz na svadby a oslavy, firemné jazdy aj výlety do Tatier. Priestor pre až 8 pasažierov + vodič s maximálnym komfortom a fixnou cenou vopred.',
    'hero.ctaPrimary': 'Nezáväzná rezervácia',
    'hero.ctaSecondary': 'Odhad ceny trasy',
    'hero.badge1': '8 + 1 miest',
    'hero.badge2': '24/7 po dohode',
    'hero.badge3': 'Cena vopred bez prekvapení',
    'spec.seatsVal': '8 + 1',
    'spec.seats': 'Sedenie',
    'spec.color': 'Farba',
    'spec.bagsVal': '8–10 ks',
    'spec.bags': 'Batožina',
    'spec.ac': 'Klíma',
    'metrics.m1': 'Priestranných miest s dostatkom miesta na nohy',
    'metrics.m2': 'Súkromná jazda — bez zdieľania s cudzími',
    'metrics.m3': 'Skoré ranné aj nočné odlety a návraty',
    'metrics.m4': 'Skryté poplatky — cena sa potvrdí vopred',
    'services.kicker': 'Služby',
    'services.title': 'Preprava na každú príležitosť',
    'services.sub': 'Či potrebujete stihnúť ranný let, odviezť svadobných hostí alebo zabezpečiť pohodlnú cestu pre firemný tím, sme pripravení.',
    'services.s1.t': 'Letiskové transfery',
    'services.s1.d': 'Priamy odvoz z Kežmarku a okolia na letiská Poprad-Tatry, Košice, Krakov, Bratislava, Viedeň či Budapešť. Sledujeme meškanie letu.',
    'services.s2.t': 'Svadby a oslavy',
    'services.s2.d': 'Reprezentatívny čierny Hyundai Staria pre mladomanželov, družbov a svadobných hostí. Rozvoz počas celej noci podľa dohody.',
    'services.s3.t': 'Firemná preprava',
    'services.s3.d': 'Profesionálne jazdy na konferencie, školenia, teambuildingy a stretnutia s klientmi. Možnosť vystavenia dokladu pre firmu.',
    'services.s4.t': 'Výlety do Tatier',
    'services.s4.d': 'Pohodlný presun na túry, lyžovačky a wellness: Tatranská Lomnica, Štrbské Pleso, Starý Smokovec, Jasná či Bachledka.',
    'vehicle.kicker': 'Naše vozidlo',
    'vehicle.title': 'Hyundai Staria — čierna metalíza, 8 + 1 miest',
    'vehicle.desc': 'Moderné, tiché a výnimočne priestranné vozidlo s elegantným čiernym vzhľadom, ktoré pôsobí reprezentatívne na svadbe, firemnom stretnutí aj pri odvoze na letisko.',
    'vehicle.f1': '<strong>Kapacita 8 pasažierov + vodič</strong> — pohodlné sedenie aj na dlhých trasách',
    'vehicle.f2': '<strong>Veľký batožinový priestor</strong> — kufre, kočík alebo lyžiarska výstroj',
    'vehicle.f3': '<strong>Viaczónová klimatizácia</strong> — príjemná teplota v každom rade',
    'vehicle.f4': '<strong>Tónované sklá a USB nabíjanie</strong> — súkromie a nabité zariadenia po ceste',
    'vehicle.f5': '<strong>Detská sedačka na požiadanie</strong> — bezpečná jazda pre celú rodinu',
    'vehicle.layoutTitle': 'Rozloženie sedadiel (8 + 1)',
    'vehicle.layoutNote': 'Presnú konfiguráciu sedadiel a miesta na batožinu prispôsobíme počtu osôb a typu cesty.',
    'routes.kicker': 'Obľúbené trasy',
    'routes.title': 'Orientačný cenník z Kežmarku',
    'routes.sub': 'Ceny sú orientačné pre celé vozidlo (nie na osobu). Konečnú fixnú cenu vám vždy potvrdíme vopred podľa termínu a prípadného čakania.',
    'routes.th1': 'Trasa (z Kežmarku)',
    'routes.th2': 'Vzdialenosť',
    'routes.th3': 'Čas jazdy',
    'routes.th4': 'Orientačná cena (1 smer)',
    'calc.kicker': 'Kalkulačka jazdy',
    'calc.title': 'Rýchly odhad ceny za pár sekúnd',
    'calc.sub': 'Vyberte si cieľovú destináciu alebo zadajte približnú vzdialenosť. Výsledok sa dá jedným kliknutím preniesť priamo do rezervácie.',
    'calc.preset': 'Destinácia z Kežmarku',
    'calc.distance': 'Vzdialenosť (km, 1 smer)',
    'calc.tripType': 'Typ jazdy',
    'calc.oneway': 'Jednosmerná',
    'calc.roundtrip': 'Spiatočná',
    'calc.passengers': 'Počet osôb (max 8)',
    'calc.paxUnit': 'osôb',
    'calc.estimateBadge': 'Orientačný odhad',
    'calc.apply': 'Preniesť do rezervácie',
    'calc.disclaimer': '* Uvedená suma je nezáväzný odhad. Konečnú cenu potvrdzujeme vopred telefonicky alebo e-mailom.',
    'book.kicker': 'Rezervácia a dopyt',
    'book.title': 'Napíšte nám termín a trasu',
    'book.sub': 'Formulár pripraví kompletný prehľad vašej jazdy, ktorý si môžete ihneď poslať cez WhatsApp, e-mail alebo skopírovať.',
    'contact.phoneLabel': 'Telefón / WhatsApp',
    'contact.emailLabel': 'E-mail',
    'contact.baseLabel': 'Základňa',
    'contact.placeholderNote': 'Ukážkový údaj — upravíte v app.js',
    'contact.areaNote': 'Výjazdy po celom Slovensku aj EÚ',
    'form.name': 'Meno a priezvisko *',
    'form.phone': 'Telefón *',
    'form.from': 'Odkiaľ *',
    'form.to': 'Kam *',
    'form.date': 'Dátum a čas jazdy *',
    'form.pax': 'Počet osôb',
    'form.type': 'Typ služby',
    'form.note': 'Poznámka (číslo letu, batožina, detská sedačka…)',
    'form.submit': 'Pripraviť rezerváciu',
    'faq.title': 'Časté otázky',
    'faq.q1': 'Koľko osôb a batožiny sa zmestí do Hyundai Staria?',
    'faq.a1': 'Vozidlo má kapacitu 8 pasažierov + vodič (8+1). Pri plnom obsadení ostáva pohodlné miesto na cestovné kufre, pri menšom počte osôb nie je problém ani s kočíkom alebo lyžiarskou výstrojou.',
    'faq.q2': 'Je cena za osobu alebo za celé vozidlo?',
    'faq.a2': 'Všetky ceny sú vždy za celé súkromné vozidlo vrátane vodiča — nikdy necestujete s cudzími ľuďmi.',
    'faq.q3': 'Čo ak bude mať moje lietadlo meškanie?',
    'faq.a3': 'Pri letiskových transferoch stačí uviesť číslo letu. Čas príletu sledujeme a príchod prispôsobíme bez zbytočného stresu.',
    'faq.q4': 'Dá sa objednať rozvoz hostí na svadbu alebo oslavu počas celej noci?',
    'faq.a4': 'Áno. Pri svadbách a oslavách si vieme vopred dohodnúť presný časový rozvrh alebo pohotovosť vozidla podľa vašich potrieb.',
    'footer.copy': 'Súkromná preprava osôb · Hyundai Staria (čierna, 8+1 miest) · Kežmarok & EÚ'
  },
  en: {
    'nav.services': 'Services',
    'nav.vehicle': 'Vehicle',
    'nav.routes': 'Routes & Rates',
    'nav.calc': 'Estimator',
    'nav.faq': 'FAQ',
    'nav.book': 'Book Now',
    'hero.eyebrow': 'Kežmarok · High Tatras · EU Airports',
    'hero.title': 'Executive passenger transport in a black Hyundai Staria',
    'hero.lead': 'Reliable airport transfers, weddings, celebrations, corporate rides, and High Tatras trips. Spacious seating for up to 8 passengers + driver with fixed upfront pricing.',
    'hero.ctaPrimary': 'Request a Booking',
    'hero.ctaSecondary': 'Estimate Price',
    'hero.badge1': '8 + 1 seats',
    'hero.badge2': '24/7 by arrangement',
    'hero.badge3': 'Fixed price upfront',
    'spec.seatsVal': '8 + 1',
    'spec.seats': 'Seating',
    'spec.color': 'Color',
    'spec.bagsVal': '8–10 pcs',
    'spec.bags': 'Luggage',
    'spec.ac': 'Climate',
    'metrics.m1': 'Spacious seats with generous legroom',
    'metrics.m2': 'Private ride — never shared with strangers',
    'metrics.m3': 'Early morning and late-night airport runs',
    'metrics.m4': 'Hidden fees — confirmed upfront',
    'services.kicker': 'Services',
    'services.title': 'Transport for every occasion',
    'services.sub': 'Whether you need to catch an early flight, shuttle wedding guests, or move a corporate team, we are ready.',
    'services.s1.t': 'Airport Transfers',
    'services.s1.d': 'Direct pickup from Kežmarok to Poprad-Tatry, Košice, Kraków, Bratislava, Vienna, or Budapest airports with flight delay monitoring.',
    'services.s2.t': 'Weddings & Events',
    'services.s2.d': 'Sleek black Hyundai Staria for couples, bridal parties, and guests. Flexible late-night shuttle schedule.',
    'services.s3.t': 'Corporate Transport',
    'services.s3.d': 'Professional rides to conferences, training sessions, team events, and client meetings. Business invoicing available.',
    'services.s4.t': 'Tatra Trips',
    'services.s4.d': 'Comfortable transfers for hiking, skiing, and wellness: Tatranská Lomnica, Štrbské Pleso, Starý Smokovec, Jasná, and more.',
    'vehicle.kicker': 'Our Vehicle',
    'vehicle.title': 'Hyundai Staria — Obsidian Black, 8 + 1 seats',
    'vehicle.desc': 'Modern, quiet, and remarkably spacious van in black metallic finish — ideal for weddings, executive trips, and airport transfers.',
    'vehicle.f1': '<strong>8 passengers + driver</strong> — generous comfort even on long routes',
    'vehicle.f2': '<strong>Large luggage bay</strong> — suitcases, strollers, or ski gear',
    'vehicle.f3': '<strong>Multi-zone climate control</strong> — comfort in every row',
    'vehicle.f4': '<strong>Privacy glass & USB charging</strong> — relaxed, connected travel',
    'vehicle.f5': '<strong>Child seat on request</strong> — safe travel for the whole family',
    'vehicle.layoutTitle': 'Seating Layout (8 + 1)',
    'vehicle.layoutNote': 'We adapt the exact seat and luggage configuration to your group size and trip.',
    'routes.kicker': 'Popular Routes',
    'routes.title': 'Indicative rates from Kežmarok',
    'routes.sub': 'Prices are indicative for the entire private vehicle (not per person). Final fixed price is confirmed before departure.',
    'routes.th1': 'Route (from Kežmarok)',
    'routes.th2': 'Distance',
    'routes.th3': 'Est. time',
    'routes.th4': 'Indicative price (1 way)',
    'calc.kicker': 'Fare Estimator',
    'calc.title': 'Quick price estimate in seconds',
    'calc.sub': 'Select a destination or enter a custom distance. Transfer the estimate directly into the booking form with one click.',
    'calc.preset': 'Destination from Kežmarok',
    'calc.distance': 'Distance (km, one way)',
    'calc.tripType': 'Trip type',
    'calc.oneway': 'One way',
    'calc.roundtrip': 'Round trip',
    'calc.passengers': 'Passengers (max 8)',
    'calc.paxUnit': 'passengers',
    'calc.estimateBadge': 'Indicative estimate',
    'calc.apply': 'Copy to booking form',
    'calc.disclaimer': '* Non-binding estimate. Final fixed price is confirmed by phone or email.',
    'book.kicker': 'Booking Inquiry',
    'book.title': 'Send us your date and route',
    'book.sub': 'The form prepares a complete summary you can send immediately via WhatsApp, email, or copy.',
    'contact.phoneLabel': 'Phone / WhatsApp',
    'contact.emailLabel': 'Email',
    'contact.baseLabel': 'Base',
    'contact.placeholderNote': 'Placeholder — edit in app.js',
    'contact.areaNote': 'Service across Slovakia & EU',
    'form.name': 'Full name *',
    'form.phone': 'Phone *',
    'form.from': 'Pickup *',
    'form.to': 'Destination *',
    'form.date': 'Date & time *',
    'form.pax': 'Passengers',
    'form.type': 'Service type',
    'form.note': 'Notes (flight number, luggage, child seat…)',
    'form.submit': 'Prepare booking',
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'How many passengers and bags fit in the Hyundai Staria?',
    'faq.a1': 'Up to 8 passengers plus driver (8+1), with comfortable luggage space for suitcases, strollers, or ski gear.',
    'faq.q2': 'Is the price per person or per vehicle?',
    'faq.a2': 'All rates are for the entire private vehicle including driver — never shared with strangers.',
    'faq.q3': 'What if my flight is delayed?',
    'faq.a3': 'Simply include your flight number when booking. We track arrivals and adjust pickup times accordingly.',
    'faq.q4': 'Can you provide late-night shuttles for weddings or parties?',
    'faq.a4': 'Yes. We can arrange scheduled returns or standby availability throughout the night.',
    'footer.copy': 'Private passenger transport · Hyundai Staria (Black, 8+1 seats) · Kežmarok & EU'
  }
};

let currentLang = 'sk';

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      if (dict[key].includes('<strong>')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });
  document.getElementById('langToggle').textContent = lang === 'sk' ? 'EN' : 'SK';
  renderRoutes();
  updateCalculator();
}

function renderRoutes() {
  const tbody = document.getElementById('routesBody');
  const btnText = currentLang === 'sk' ? 'Rezervovať' : 'Book';
  tbody.innerHTML = ROUTES.map((r) => `
    <tr>
      <td><strong>${currentLang === 'sk' ? r.sk : r.en}</strong></td>
      <td>${r.km} km</td>
      <td>${r.time}</td>
      <td class="price-cell">od ${r.price} €</td>
      <td style="text-align:right">
        <button type="button" class="btn btn-sm btn-ghost" data-route="${r.key}">${btnText}</button>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('button[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const route = ROUTES.find((item) => item.key === btn.dataset.route);
      if (!route) return;
      document.getElementById('fTo').value = currentLang === 'sk' ? route.sk : route.en;
      document.getElementById('rezervacia').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function calculatePrice(km, tripType) {
  const base = SITE_CONFIG.baseFee + km * SITE_CONFIG.ratePerKm;
  let total = Math.max(SITE_CONFIG.minPrice, base);
  if (tripType === 'roundtrip') {
    total = total * 2 * SITE_CONFIG.roundtripDiscount;
  }
  return Math.round(total / 5) * 5;
}

function updateCalculator() {
  const presetEl = document.getElementById('calcPreset');
  const kmEl = document.getElementById('calcKm');
  const typeEl = document.getElementById('calcTripType');
  const paxEl = document.getElementById('calcPax');

  const km = Math.max(1, Number(kmEl.value) || 1);
  const tripType = typeEl.value;
  const pax = Math.max(1, Number(paxEl.value) || 1);

  document.getElementById('calcPaxVal').textContent = pax;
  const route = ROUTES.find((r) => r.key === presetEl.value);
  let total = route && km === route.km ? route.price : calculatePrice(km, 'oneway');
  if (tripType === 'roundtrip') {
    total = Math.round((total * 2 * SITE_CONFIG.roundtripDiscount) / 5) * 5;
  }

  document.getElementById('calcPrice').textContent = `${total} €`;
  const tripLabel = tripType === 'roundtrip'
    ? (currentLang === 'sk' ? 'spiatočná' : 'round trip')
    : (currentLang === 'sk' ? '1 smer' : 'one way');
  document.getElementById('calcMeta').textContent = currentLang === 'sk'
    ? `${km} km · ${tripLabel} · celé vozidlo Hyundai Staria (8+1)`
    : `${km} km · ${tripLabel} · entire Hyundai Staria (8+1)`;

  const perPerson = (total / pax).toFixed(2).replace('.', currentLang === 'sk' ? ',' : '.');
  document.getElementById('calcPerPerson').textContent = currentLang === 'sk'
    ? `≈ ${perPerson} € / osoba`
    : `≈ €${perPerson} / person`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('contactPhone').textContent = SITE_CONFIG.phoneDisplay;
  document.getElementById('contactEmail').textContent = SITE_CONFIG.email;

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'sk' ? 'en' : 'sk');
  });

  const presetEl = document.getElementById('calcPreset');
  const kmEl = document.getElementById('calcKm');
  presetEl.addEventListener('change', () => {
    const route = ROUTES.find((r) => r.key === presetEl.value);
    if (route) kmEl.value = route.km;
    updateCalculator();
  });
  kmEl.addEventListener('input', () => {
    const route = ROUTES.find((r) => r.km === Number(kmEl.value));
    presetEl.value = route ? route.key : 'custom';
    updateCalculator();
  });
  document.getElementById('calcTripType').addEventListener('change', updateCalculator);
  document.getElementById('calcPax').addEventListener('input', updateCalculator);

  document.getElementById('applyCalcBtn').addEventListener('click', () => {
    const route = ROUTES.find((r) => r.key === presetEl.value);
    if (route) {
      document.getElementById('fTo').value = currentLang === 'sk' ? route.sk : route.en;
    } else {
      document.getElementById('fTo').value = `${kmEl.value} km (${currentLang === 'sk' ? 'vlastná trasa' : 'custom route'})`;
    }
    document.getElementById('fPax').value = document.getElementById('calcPax').value;
    const est = document.getElementById('calcPrice').textContent;
    const noteEl = document.getElementById('fNote');
    const trip = document.getElementById('calcTripType').value === 'roundtrip'
      ? (currentLang === 'sk' ? 'spiatočná jazda' : 'round trip')
      : (currentLang === 'sk' ? 'jednosmerná jazda' : 'one way');
    noteEl.value = `${trip}, odhad z kalkulačky: ${est}`;
    document.getElementById('rezervacia').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const phone = document.getElementById('fPhone').value.trim();
    const from = document.getElementById('fFrom').value.trim();
    const to = document.getElementById('fTo').value.trim();
    const date = document.getElementById('fDate').value;
    const pax = document.getElementById('fPax').value;
    const service = document.getElementById('fService').value;
    const note = document.getElementById('fNote').value.trim();
    const out = document.getElementById('bookingOutput');

    if (!name || !phone || !from || !to || !date) {
      out.hidden = false;
      out.textContent = currentLang === 'sk'
        ? 'Prosím vyplňte všetky povinné polia označené hviezdičkou (*).'
        : 'Please fill in all required fields marked with (*).';
      return;
    }

    const formattedDate = date.replace('T', ' ');
    const summary = [
      'Dopyt na prepravu — Hyundai Staria (8+1)',
      `Meno: ${name}`,
      `Telefón: ${phone}`,
      `Trasa: ${from} -> ${to}`,
      `Termín: ${formattedDate}`,
      `Počet osôb: ${pax}`,
      `Služba: ${service}`,
      note ? `Poznámka: ${note}` : ''
    ].filter(Boolean).join('\n');

    const waUrl = `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(summary)}`;
    const mailUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('Rezervácia prepravy — ' + from + ' → ' + to)}&body=${encodeURIComponent(summary)}`;

    out.hidden = false;
    out.innerHTML = `
      <strong>${currentLang === 'sk' ? 'Súhrn rezervácie je pripravený:' : 'Your booking summary is ready:'}</strong>
      <pre style="white-space:pre-wrap;margin:0.5rem 0;font-family:inherit;color:#e5e7eb">${summary}</pre>
      <div class="actions-row">
        <a class="btn btn-sm btn-gold" href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn btn-sm btn-ghost" href="${mailUrl}">E-mail</a>
        <button type="button" class="btn btn-sm btn-ghost" id="copySummaryBtn">${currentLang === 'sk' ? 'Kopírovať text' : 'Copy text'}</button>
      </div>
    `;
    document.getElementById('copySummaryBtn').addEventListener('click', () => {
      navigator.clipboard?.writeText(summary);
      document.getElementById('copySummaryBtn').textContent = currentLang === 'sk' ? 'Skopírované ✓' : 'Copied ✓';
    });
  });

  applyLanguage('sk');
});
