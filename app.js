/**
 * Centrálna konfigurácia — STARIA KEŽMAROK (Preprava osôb 8+1 · Cena dohodou)
 * Tu na jednom mieste upravíte telefónne číslo, e-mail a WhatsApp kontakt.
 */
const SITE_CONFIG = {
  phoneDisplay: '',
  phoneRaw: '',
  email: ''
};

const ROUTES = [
  {
    key: 'poprad',
    cat: 'airport',
    sk: 'Letisko Poprad-Tatry (TAT)',
    skSub: 'Priamy letiskový transfer od dverí k terminálu',
    en: 'Poprad-Tatry Airport (TAT)',
    enSub: 'Direct door-to-terminal airport transfer',
    km: 18,
    driveMin: 22,
    safetyMin: 15,
    timeLabel: '22 min'
  },
  {
    key: 'tatry',
    cat: 'tatry',
    sk: 'Tatranská Lomnica / Starý Smokovec',
    skSub: 'Hotely, lanovky, turistika a lyžiarske strediská',
    en: 'Tatranská Lomnica / Starý Smokovec',
    enSub: 'Hotels, cable cars, hiking & ski resorts',
    km: 16,
    driveMin: 20,
    safetyMin: 10,
    timeLabel: '20 min'
  },
  {
    key: 'strbske',
    cat: 'tatry',
    sk: 'Štrbské Pleso (Vysoké Tatry)',
    skSub: 'Celoročný súkromný odvoz pre rodiny a skupiny',
    en: 'Štrbské Pleso (High Tatras)',
    enSub: 'Private year-round alpine resort transfer',
    km: 34,
    driveMin: 40,
    safetyMin: 15,
    timeLabel: '40 min'
  },
  {
    key: 'zakopane',
    cat: 'tatry',
    sk: 'Zakopane / Białka Tatrzańska (PL)',
    skSub: 'Termálne kúpele, trhy a skupinové výlety',
    en: 'Zakopane / Białka Tatrzańska (PL)',
    enSub: 'Thermal spas & group day trips',
    km: 58,
    driveMin: 70,
    safetyMin: 20,
    timeLabel: '1 h 10 min'
  },
  {
    key: 'kosice',
    cat: 'airport',
    sk: 'Letisko Košice (KSC)',
    skSub: 'Čas vyzdvihnutia po dohode podľa príletu',
    en: 'Košice International Airport (KSC)',
    enSub: 'Agreed pickup time based on arrival details',
    km: 135,
    driveMin: 100,
    safetyMin: 25,
    timeLabel: '1 h 40 min'
  },
  {
    key: 'krakov',
    cat: 'airport',
    sk: 'Letisko Krakov Balice (KRK)',
    skSub: 'Priamy transfer na medzinárodné letisko v južnom Poľsku',
    en: 'Kraków John Paul II Airport (KRK)',
    enSub: 'Direct transfer to an international airport in southern Poland',
    km: 175,
    driveMin: 165,
    safetyMin: 35,
    timeLabel: '2 h 45 min'
  },
  {
    key: 'budapest',
    cat: 'airport',
    sk: 'Letisko Budapešť Ferenc Liszt (BUD)',
    skSub: 'Diaľničná preprava pre až 8 cestujúcich s batožinou',
    en: 'Budapest Ferenc Liszt Airport (BUD)',
    enSub: 'Long-distance executive transfer up to 8 pax',
    km: 290,
    driveMin: 225,
    safetyMin: 40,
    timeLabel: '3 h 45 min'
  },
  {
    key: 'bratislava',
    cat: 'airport',
    sk: 'Letisko Bratislava (BTS)',
    skSub: 'Súkromná jazda po diaľnici bez prestupov',
    en: 'Bratislava Airport (BTS)',
    enSub: 'Direct private motorway transfer',
    km: 345,
    driveMin: 230,
    safetyMin: 40,
    timeLabel: '3 h 50 min'
  },
  {
    key: 'vieden',
    cat: 'airport',
    sk: 'Letisko Viedeň Schwechat (VIE)',
    skSub: 'Prvotriedny diaľkový transfer priamo pred odletovú halu',
    en: 'Vienna International Airport (VIE)',
    enSub: 'Executive departure-hall drop-off & pickup',
    km: 410,
    driveMin: 270,
    safetyMin: 45,
    timeLabel: '4 h 30 min'
  },
  {
    key: 'svadba',
    cat: 'event',
    sk: 'Svadby, rodinné oslavy a nočný rozvoz hostí',
    skSub: 'Čierny Hyundai Staria s vodičom a individuálnou pohotovosťou',
    en: 'Weddings, Celebrations & Night Guest Shuttle',
    enSub: 'Black Hyundai Staria with chauffeur & custom standby schedule',
    km: 60,
    driveMin: 60,
    safetyMin: 15,
    timeLabel: 'Podľa harmonogramu'
  }
];

const CABIN_MODES = {
  full: {
    seats: [
      { row: 0, col: 0, label: 'VODIČ', labelEn: 'DRIVER', kind: 'driver' },
      { row: 0, col: 1, label: 'P1', labelEn: 'P1', kind: 'active' },
      { row: 0, col: 2, label: 'P2', labelEn: 'P2', kind: 'active' },
      { row: 1, col: 0, label: 'P3', labelEn: 'P3', kind: 'active' },
      { row: 1, col: 1, label: 'P4', labelEn: 'P4', kind: 'active' },
      { row: 1, col: 2, label: 'P5', labelEn: 'P5', kind: 'active' },
      { row: 2, col: 0, label: 'P6', labelEn: 'P6', kind: 'active' },
      { row: 2, col: 1, label: 'P7', labelEn: 'P7', kind: 'active' },
      { row: 2, col: 2, label: 'P8', labelEn: 'P8', kind: 'active' }
    ],
    cargoSk: 'Priestor podľa obsadenia',
    cargoEn: 'Luggage space varies by group size',
    paxSk: '8 + vodič',
    paxEn: '8 + driver',
    bagsSk: 'Podľa batožiny',
    bagsEn: 'Depends on luggage',
    bestSk: 'Letiská & svadby',
    bestEn: 'Airports & weddings',
    descSk: 'Vozidlo má osem miest pre cestujúcich a vodiča. Priestor na batožinu sa mení podľa obsadenia a rozmerov batožiny.',
    descEn: 'The vehicle seats eight passengers plus a driver. Available luggage space depends on group size and luggage dimensions.'
  },
  ski: {
    seats: [
      { row: 0, col: 0, label: 'VODIČ', labelEn: 'DRIVER', kind: 'driver' },
      { row: 0, col: 1, label: '—', labelEn: '—', kind: 'muted' },
      { row: 0, col: 2, label: 'P1', labelEn: 'P1', kind: 'active' },
      { row: 1, col: 0, label: 'P2', labelEn: 'P2', kind: 'active' },
      { row: 1, col: 1, label: 'P3', labelEn: 'P3', kind: 'active' },
      { row: 1, col: 2, label: 'P4', labelEn: 'P4', kind: 'active' },
      { row: 2, col: 0, label: 'P5', labelEn: 'P5', kind: 'active' },
      { row: 2, col: 1, label: 'P6', labelEn: 'P6', kind: 'active' },
      { row: 2, col: 2, label: 'LYŽE', labelEn: 'SKIS', kind: 'cargo' }
    ],
    cargoSk: 'Priestor podľa batožiny',
    cargoEn: 'Space depends on luggage',
    paxSk: '6 + vodič',
    paxEn: '6 + driver',
    bagsSk: 'Viac miesta',
    bagsEn: 'More room',
    bestSk: 'Tatry & rodiny',
    bestEn: 'Tatras & ski trips',
    descSk: 'Pri menšej skupine môže zostať viac priestoru na športovú výbavu. Rozmery a počet kusov si potvrďte pri dopyte.',
    descEn: 'A smaller group may leave more room for sports equipment. Confirm dimensions and item count when preparing your inquiry.'
  },
  vip: {
    seats: [
      { row: 0, col: 0, label: 'VODIČ', labelEn: 'DRIVER', kind: 'driver' },
      { row: 0, col: 1, label: '—', labelEn: '—', kind: 'muted' },
      { row: 0, col: 2, label: '—', labelEn: '—', kind: 'muted' },
      { row: 1, col: 0, label: 'VIP 1', labelEn: 'VIP 1', kind: 'active' },
      { row: 1, col: 1, label: '—', labelEn: '—', kind: 'muted' },
      { row: 1, col: 2, label: 'VIP 2', labelEn: 'VIP 2', kind: 'active' },
      { row: 2, col: 0, label: 'VIP 3', labelEn: 'VIP 3', kind: 'active' },
      { row: 2, col: 1, label: '—', labelEn: '—', kind: 'muted' },
      { row: 2, col: 2, label: 'VIP 4', labelEn: 'VIP 4', kind: 'active' }
    ],
    cargoSk: 'Priestor podľa batožiny',
    cargoEn: 'Luggage space varies by group size',
    paxSk: '4 + vodič',
    paxEn: '4 + driver',
    bagsSk: 'Podľa batožiny',
    bagsEn: 'Depends on luggage',
    bestSk: 'Mladomanželia & VIP',
    bestEn: 'Newlyweds & VIP',
    descSk: 'Pri menšej skupine zostáva viac priestoru na plánovanie batožiny. Počet kusov a rozmery uveďte v dopyte.',
    descEn: 'A smaller group may leave more room for luggage. Include item count and dimensions in your inquiry.'
  }
};

const PHOTO_SRC = {
  hero: 'assets/staria-hero.webp',
  interior: 'assets/staria-interior.webp',
  occasions: 'assets/staria-occasions.webp'
};

const PHOTO_CAPTIONS = {
  hero: {
    sk: 'Hyundai Staria čierna metalíza (8+1) — Základňa Kežmarok & Vysoké Tatry',
    en: 'Black metallic Hyundai Staria (8+1) — Kežmarok & High Tatras'
  },
  interior: {
    sk: 'Interiér Hyundai Staria s miestami pre osem cestujúcich a vodiča',
    en: 'Hyundai Staria cabin with seating for eight passengers and a driver'
  },
  occasions: {
    sk: 'Reprezentatívne pristavenie na svadby, rodinné oslavy a VIP podujatia',
    en: 'Executive arrival for weddings, celebrations, and VIP occasions'
  }
};

const I18N = {
  sk: {
    'hr.title': 'Trasy z Kežmarku naživo',
    'hr.hint': 'klikni na cieľ',
    'common.more': 'Viac o službe →',
    'a11y.skip': 'Preskočiť na hlavný obsah',
    'a11y.heroPhoto': 'Zväčšiť fotografiu vozidla Hyundai Staria',
    'a11y.gallery': 'Fotogaléria vozidla',
    'a11y.routeWidget': 'Interaktívna ukážka trás z Kežmarku',
    'a11y.routeDiagram': 'Animovaná trasa z Kežmarku do vybranej destinácie',
    'a11y.routeSelect': 'Výber cieľa trasy',
    'a11y.quickMode': 'Rýchly výber účelu jazdy',
    'a11y.quickForm': 'Rýchly dopyt prepravy',
    'a11y.destinations': 'Obsluhované destinácie',
    'a11y.openMenu': 'Otvoriť menu',
    'a11y.closeMenu': 'Zavrieť menu',
    'a11y.vehiclePhoto': 'Zväčšiť fotografiu interiéru Hyundai Staria',
    'a11y.cabinModes': 'Orientačné usporiadanie sedadiel',
    'a11y.cabinDiagram': 'Pôdorys sedadiel Hyundai Staria 8+1',
    'a11y.routeFilter': 'Filter kategórií trás',
    'common.dohodou': 'Cena dohodou',
    'common.priceByAgreement': 'Cena prepravy: Dohodou',
    'topbar.avail': 'Súkromná preprava z Kežmarku · Letiská · Tatry · Oslavy',
    'topbar.pricing': 'CENA DOHODOU',
    'brand.sub': 'Súkromná preprava · 8+1',
    'nav.services': 'Služby',
    'nav.vehicle': 'Hyundai Staria',
    'nav.routes': 'Trasy',
    'nav.planner': 'Plánovač odchodu',
    'nav.blog': 'Blog',
    'nav.faq': 'FAQ',
    'nav.book': 'Nezáväzný dopyt',
    'hero.eyebrow': 'Súkromná preprava Kežmarok · Tatry · Letiská EÚ',
    'hero.titleMain': 'Preprava z Kežmarku, ktorá začína pri vašich dverách.',
    'hero.vehicleLine': 'Čierny Hyundai Staria 8+1',
    'hero.lead': 'Jeden súkromný odvoz z Kežmarku na letisko, svadbu, oslavu alebo do Tatier. Čierny Hyundai Staria má osem miest pre cestujúcich a vodiča; cenu si dohodneme vopred.',
    'hero.ctaPrimary': 'Pripraviť dopyt · Cena dohodou',
    'hero.ctaSecondary': 'Plánovač odletu z Kežmarku',
    'hero.captionTitle': 'Čierna metalíza · 8 pasažierov + vodič',
    'gal.t1': '01 · Exteriér Tatry',
    'gal.t2': '02 · Interiér 8+1',
    'gal.t3': '03 · Svadby & oslavy',
    'dc.tabAirport': 'Letiskový transfer',
    'dc.tabWedding': 'Svadba & oslava',
    'dc.tabVip': 'Firemná jazda & Tatry',
    'qb.from': 'Miesto vyzdvihnutia',
    'qb.to': 'Cieľ alebo príležitosť',
    'qb.pax': 'Počet pasažierov',
    'qb.submit': 'Naplánovať & dopytovať',
    'services.kicker': 'Služby prepravy',
    'services.title': 'Letiská, svadby, oslavy aj firemná klientela',
    'services.sub': 'Každá jazda je 100 % súkromná — vozidlo rezervujeme výhradne pre vašu skupinu. Cena sa stanovuje vždy férovo a individuálne dohodou podľa trasy a harmonogramu.',
    'services.weddingTag': 'Svadby & oslavy',
    'services.s2.t': 'Svadobný odvoz a nočný rozvoz hostí',
    'services.s2.d': 'Elegantná čierna metalíza Hyundai Staria vynikne pred kostolom, kaštieľom aj moderným hotelom. Zabezpečíme reprezentatívny presun mladomanželov, družbov a bezpečný rozvoz svadobných hostí domov až do ranných hodín.',
    'services.s2.b1': 'Dokonale vyleštené čierne vozidlo pripravené na fotenie',
    'services.s2.b2': 'Individuálna hodinová pohotovosť počas celej noci',
    'services.s2.b3': 'Až 8 hostí naraz v jednom priestrannom aute',
    'services.s2.cta': 'Dohodnúť svadbu alebo oslavu',
    'services.s1.t': 'Letiskové transfery (SR & EÚ)',
    'services.s1.d': 'Priamy odvoz z Kežmarku na letiská Poprad-Tatry, Košice, Krakov, Viedeň, Bratislava a Budapešť. Pri spiatočnej ceste uveďte číslo letu, aby ste si mohli dohodnúť čas vyzdvihnutia podľa aktuálneho príletu.',
    'services.s3.t': 'Firemná a hotelová VIP preprava',
    'services.s3.d': 'Súkromný transfer pre obchodných partnerov, konferencie, hotelových hostí a teambuildingy v Tatrách. V dopyte uveďte adresy, harmonogram a prípadnú požiadavku na firemný doklad.',
    'services.s4.t': 'Tatry, lyžovačky a rodinné výlety',
    'services.s4.d': 'Odvoz do Tatranskej Lomnice, Starého Smokovca, na Štrbské Pleso, do Bachledky, Pienin či Zakopaného. Lyže, kočík alebo väčšiu batožinu uveďte v dopyte, aby sa dala potvrdiť vhodná zostava.',
    'vehicle.kicker': 'Flotila · Vlajková loď',
    'vehicle.desc': 'Čierny Hyundai Staria z Kežmarku má osem miest pre cestujúcich a jedno pre vodiča. Priestor na batožinu závisí od počtu osôb a rozmerov batožiny.',
    'vehicle.photoCap': 'Kabína bez panoramatickej strechy a dekoratívneho LED osvetlenia',
    'am.acTitle': '8 miest pre cestujúcich',
    'am.acDesc': 'Osem pasažierov a samostatné miesto pre vodiča',
    'am.usbTitle': 'Batožina podľa skupiny',
    'am.usbDesc': 'Počet kusov a rozmery uveďte pri príprave dopytu',
    'am.glassTitle': 'Interiér bez panorámy',
    'am.glassDesc': 'Klasická strecha bez panoramatického presklenia a dekoratívnych LED',
    'am.safeTitle': 'Doplnky na potvrdenie',
    'am.safeDesc': 'Detskú sedačku alebo špeciálnu výbavu uveďte v dopyte; dostupnosť potvrdíme',
    'cabin.kicker': 'Orientačný plán obsadenia',
    'cabin.title': '8 cestujúcich + vodič',
    'cabin.modeFull': '8 + 1 Plná kapacita',
    'cabin.modeSki': '6 + 1 · Športová výbava',
    'cabin.modeVip': '4 + 1 · Menšia skupina',
    'cabin.statPax': 'Obsadenie',
    'cabin.statBags': 'Batožina',
    'cabin.statBest': 'Využitie',
    'routes.kicker': 'Prehľad spojení z Kežmarku',
    'routes.title': 'Prehľad trás a príležitostí',
    'routes.sub': 'Každú jazdu naceníme <strong>individuálne dohodou</strong> podľa presného miesta nástupu, času, počtu pasažierov a prípadného čakania — férovú konečnú sumu poznáte vždy vopred.',
    'routes.fAll': 'Všetky trasy',
    'routes.fAirport': 'Letiská EÚ',
    'routes.fTatry': 'Tatry & región',
    'routes.fEvent': 'Svadby & oslavy',
    'routes.th1': 'Destinácia / Služba',
    'routes.th2': 'Vzdialenosť',
    'routes.th3': 'Čas jazdy',
    'routes.th4': 'Kapacita',
    'routes.th5': 'Cena prepravy',
    'plan.kicker': 'Inteligentný plánovač cesty',
    'plan.title': 'Kedy vyraziť z Kežmarku na letisko alebo akciu?',
    'plan.sub': 'Zadajte cieľové letisko a čas vášho odletu (alebo začiatku svadby). Plánovač vypočíta odporúčaný čas pristavenia vozidla vrátane cestovnej a letiskovej rezervy a pripraví podklad pre individuálnu cenu dohodou.',
    'plan.routeLabel': 'Cieľová destinácia z Kežmarku',
    'plan.timeLabel': 'Čas odletu / začiatku akcie',
    'plan.dateLabel': 'Dátum odletu / začiatku akcie',
    'plan.bufferLabel': 'Rezerva na letisku / mieste',
    'plan.buf120': '2 hod. pred odletom (štandard)',
    'plan.buf150': '2,5 hod. (podaná batožina / rodina)',
    'plan.buf180': '3 hod. (diaľkový let mimo EÚ)',
    'plan.buf30': '30 min. (svadba / oslava / stretnutie)',
    'plan.kmLabel': 'Vzdialenosť (km, 1 smer)',
    'plan.modeLabel': 'Režim prepravy',
    'plan.oneway': 'Jednosmerný odvoz',
    'plan.roundtrip': 'Spiatočný transfer (odvoz + návrat)',
    'plan.standby': 'S čakaním / nočným rozvozom hostí',
    'plan.paxLabel': 'Počet pasažierov v Hyundai Staria',
    'plan.pickupHeading': 'Odporúčaný odchod z Kežmarku',
    'plan.driveTimeLabel': 'Čistý čas jazdy + rezerva',
    'plan.vehicleLabel': 'Vozidlo & obsadenie',
    'plan.priceRowLabel': 'Kalkulácia ceny',
    'plan.priceRowVal': 'Dohodou (ponuka na mieru)',
    'plan.applyBtn': 'Vyžiadať cenovú ponuku na túto trasu',
    'plan.disclaimer': 'Čas odchodu a konečnú cenu dohodou vždy spoločne doladíme podľa aktuálnej premávky, hraničných priechodov a vašich požiadaviek.',
    'std.kicker': 'Garancie kvality',
    'std.title': 'Štandard, na ktorý sa môžete spoľahnúť',
    'std.sub': 'Pri medzinárodnom odlete, svadobnom obrade alebo príchode obchodného partnera rozhoduje dochvíľnosť, čistota a osobný prístup.',
    'std.c1.t': 'Dohodnutý čas pri prílete',
    'std.c1.d': 'Pri spiatočnej ceste uveďte číslo letu. Čas vyzdvihnutia si potvrdíte podľa aktuálnych informácií od dopravcu.',
    'std.c2.t': 'Férová cena dohodou vopred',
    'std.c2.d': 'Žiadny bežiaci taxameter v kolóne ani nejasné príplatky. Konečnú sumu si vždy odsúhlasíme vopred pri potvrdení jazdy.',
    'std.c3.t': 'Reprezentatívny čierny vzhľad',
    'std.c3.d': 'Čierny Hyundai Staria prechádza pred každou jazdou dôkladnou prípravou interiéru aj exteriéru — pripravený na svadby aj VIP klientov.',
    'std.c4.t': 'Skúsený vodič zo Spiša',
    'std.c4.d': 'Výborná znalosť Kežmarku, Vysokých Tatier, poľských letísk aj horských ciest v zimnej lyžiarskej sezóne.',
    'blog.kicker': 'Magazín & Tipy na cesty',
    'blog.title': 'Praktický blog o preprave z Kežmarku a Tatier',
    'blog.sub': 'Prečítajte si užitočné rady, kedy vyraziť na letisko Krakov či Viedeň, ako naplánovať svadobný rozvoz hostí a kam vyraziť s partiou v 8+1 Hyundai Staria.',
    'blog.allBtn': 'Otvoriť všetkých 8 článkov →',
    'book.kicker': 'Dispečing & Dopyt',
    'book.title': 'Pripravte si nezáväzný dopyt',
    'book.sub': 'Vyplňte trasu, termín, počet cestujúcich a batožinu. Web pripraví dopyt na skopírovanie alebo stiahnutie; kontaktné údaje na odoslanie zatiaľ nie sú nastavené.',
    'book.step1.t': 'Zadáte trasu a termín',
    'book.step1.d': 'Uvediete miesto vyzdvihnutia, cieľ, počet osôb a typ príležitosti.',
    'book.step2.t': 'Pripravíte si dopyt',
    'book.step2.d': 'Text si môžete skopírovať alebo stiahnuť a poslať zvoleným kanálom.',
    'book.step3.t': 'Cenu a dostupnosť si potvrdíte vopred',
    'book.step3.d': 'Termín jazdy je záväzný až po osobnom potvrdení.',
    'contact.phoneLabel': 'Telefón / WhatsApp',
    'contact.emailLabel': 'E-mailová objednávka',
    'contact.placeholderNote': 'Priamy kontakt bude doplnený.',
    'contact.unavailable': 'Priamy telefón ani e-mail zatiaľ nie sú nastavené.',
    'contact.areaNote': 'Kežmarok · Poprad · Vysoké Tatry · Celá EÚ',
    'form.heading': 'Dopyt na prepravu (8+1)',
    'form.name': 'Meno a priezvisko *',
    'form.phone': 'Telefónny kontakt *',
    'form.from': 'Miesto nástupu *',
    'form.to': 'Cieľová destinácia *',
    'form.date': 'Dátum a čas vyzdvihnutia *',
    'form.pax': 'Počet pasažierov (max 8)',
    'form.pax1': '1 osoba',
    'form.pax2': '2 osoby',
    'form.pax3': '3 osoby',
    'form.pax4': '4 osoby',
    'form.pax5': '5 osôb',
    'form.pax6': '6 osôb',
    'form.pax7': '7 osôb',
    'form.pax8': '8 osôb (plná kapacita)',
    'form.type': 'Príležitosť / typ služby',
    'form.kindAirport': 'Letiskový transfer',
    'form.kindEvent': 'Svadba / rodinná oslava',
    'form.kindCorporate': 'Firemná / VIP preprava',
    'form.kindTrip': 'Výlet / Vysoké Tatry / lyžovačka',
    'form.bags': 'Počet veľkých kufrov (odhad)',
    'form.bags0': '0 veľkých kufrov',
    'form.bagsUnknown': 'Zatiaľ neviem',
    'form.childSeat': 'Potrebujeme detskú sedačku; prosím potvrďte dostupnosť',
    'form.note': 'Športová batožina, kočík, spiatočný odvoz alebo harmonogram…',
    'form.submit': 'Pripraviť dopyt · Cena dohodou',
    'faq.title': 'Často kladené otázky',
    'faq.q1': 'Ako sa určuje cena prepravy?',
    'faq.a1': 'Cena je vždy stanovená individuálne dohodou pred jazdou podľa konkrétnej trasy, dĺžky čakania alebo nočnej pohotovosti (napr. pri svadbách) a termínu. Pred potvrdením rezervácie vždy poznáte konečnú dohodnutú sumu za celé vozidlo.',
    'faq.q2': 'Koľko osôb a batožiny odvezie čierny Hyundai Staria?',
    'faq.a2': 'Vozidlo má konfiguráciu 8 + 1 (8 pasažierov + vodič). Priestor na batožinu závisí od počtu cestujúcich a rozmerov kufrov. Lyže, kočík alebo nadrozmernú výbavu uveďte v dopyte, aby sa dala vhodne naplánovať.',
    'faq.q3': 'Čo sa stane, ak má naše lietadlo pri návrate meškanie?',
    'faq.a3': 'Uveďte číslo letu a pošlite aktuálny čas príletu, ak sa zmení. Čas vyzdvihnutia si následne potvrďte s dopravcom.',
    'faq.q4': 'Ako prebieha odvoz na svadbe alebo rodinnej oslave?',
    'faq.a4': 'Čierny Hyundai Staria pristavíme na dohodnuté časy (obrad, fotenie, presun hostí) alebo zostáva k dispozícii ako nočný svadobný rozvoz, ktorý bezpečne rozvezie hostí po Kežmarku a okolí. Cena za svadobný režim je vždy vopred dohodou.',
    'faq.q5': 'Viete pripraviť firemný doklad alebo detskú sedačku?',
    'faq.a5': 'Požiadavku na firemný doklad alebo detskú sedačku uveďte v dopyte. Formu dokladu a dostupnosť sedačky potvrdíme pred rezerváciou.',
    'footer.copy': 'Prémiová súkromná preprava osôb z Kežmarku a Vysokých Tatier na letiská, svadby, oslavy a firemné podujatia po celom Slovensku a EÚ.',
    'footer.navTitle': 'Navigácia & Blog',
    'footer.servicesTitle': 'Služby & stránky',
    'footer.airportsTitle': 'Obsluhované destinácie',
    'footer.base': 'Základňa: Kežmarok, Prešovský kraj, Slovensko',
    'brand.footerLine': 'Hyundai Staria čierna metalíza · 8+1 · Cena dohodou',
    'footer.airportPoprad': 'Poprad-Tatry (TAT) · Košice (KSC)',
    'footer.airportKrakow': 'Krakov Balice (KRK) · Budapešť (BUD)',
    'footer.airportVienna': 'Viedeň Schwechat (VIE) · Bratislava (BTS)',
    'footer.region': 'Kežmarok · Vysoké Tatry · Pieniny · Zakopane',
    'footer.services.airports': 'Letiskové transfery',
    'footer.services.events': 'Svadby & oslavy',
    'footer.services.corporate': 'Firemná preprava',
    'footer.services.tatras': 'Výlety & Tatry',
    'footer.services.vehicle': 'Hyundai Staria 8+1',
    'footer.services.blog': 'Blog & tipy na cesty',
    'routes.chipPoprad': 'Poprad-Tatry',
    'routes.chipKosice': 'Košice',
    'routes.chipKrakow': 'Krakov',
    'routes.chipBudapest': 'Budapešť',
    'routes.chipVienna': 'Viedeň',
    'routes.events': 'Svadby & oslavy',
    'blog.preview.airportTag': 'Letiskové transfery',
    'blog.preview.weddingTag': 'Svadby & oslavy',
    'blog.preview.vehicleTag': 'Hyundai Staria 8+1',
    'blog.preview.tripTag': 'Tipy na výlety',
    'blog.preview.time5': '5 min čítania',
    'blog.preview.time4': '4 min čítania',
    'blog.preview.airportTitle': 'Ako si naplánovať odvoz z Kežmarku na letiská Krakov, Košice, Viedeň a Budapešť',
    'blog.preview.airportDesc': 'Jazdné časy zo Spiša, rezerva na hraniciach a praktické otázky, ktoré si potvrdiť pred cestou na letisko.',
    'blog.preview.weddingTitle': 'Svadobná preprava bez chaosu: odvoz mladomanželov a nočný rozvoz hostí v Kežmarku',
    'blog.preview.weddingDesc': 'Ako zladiť odvoz na obrad, presun hostí a nočné jazdy podľa vopred dohodnutého harmonogramu.',
    'blog.preview.vehicleTitle': 'Skupinová preprava 8+1: čo zvážiť pred cestou z Kežmarku',
    'blog.preview.vehicleDesc': 'Pred cestou si zosúlaďte veľkosť skupiny, batožinu, trasu aj čas odchodu.',
    'blog.preview.tripTitle': '5 celodenných výletov z Kežmarku pre rodiny a skupiny',
    'blog.preview.tripDesc': 'Nápady na výlety do Tatier, Bachledovej doliny, Pienin a poľského Zakopaného.',
    'blog.preview.read': 'Čítať článok →',
    'footer.legalSuffix': 'STARIA KEŽMAROK · Preprava osôb 8+1 · Ceny dohodou',
    'dock.call': 'Služby',
    'dock.book': 'Dopyt'
  },
  en: {
    'hr.title': 'Live routes from Kežmarok',
    'hr.hint': 'tap a destination',
    'common.more': 'Learn more →',
    'a11y.skip': 'Skip to main content',
    'a11y.heroPhoto': 'Enlarge Hyundai Staria vehicle photo',
    'a11y.gallery': 'Vehicle photo gallery',
    'a11y.routeWidget': 'Interactive route preview from Kežmarok',
    'a11y.routeDiagram': 'Animated route from Kežmarok to the selected destination',
    'a11y.routeSelect': 'Choose a route destination',
    'a11y.quickMode': 'Choose a trip type',
    'a11y.quickForm': 'Quick transport inquiry',
    'a11y.destinations': 'Destinations served',
    'a11y.openMenu': 'Open menu',
    'a11y.closeMenu': 'Close menu',
    'a11y.vehiclePhoto': 'Enlarge Hyundai Staria interior photo',
    'a11y.cabinModes': 'Illustrative seating layouts',
    'a11y.cabinDiagram': 'Hyundai Staria 8+1 seating plan',
    'a11y.routeFilter': 'Filter route categories',
    'common.dohodou': 'By agreement',
    'common.priceByAgreement': 'Pricing: By agreement',
    'topbar.avail': 'Private transport from Kežmarok · Airports · Tatras · Events',
    'topbar.pricing': 'PRICE BY AGREEMENT',
    'brand.sub': 'Private transport · 8+1',
    'nav.services': 'Services',
    'nav.vehicle': 'Hyundai Staria',
    'nav.routes': 'Routes',
    'nav.planner': 'Departure Planner',
    'nav.blog': 'Blog',
    'nav.faq': 'FAQ',
    'nav.book': 'Request a Quote',
    'hero.eyebrow': 'Private Chauffeur Kežmarok · High Tatras · EU Airports',
    'hero.titleMain': 'Private rides from Kežmarok, starting at your door.',
    'hero.vehicleLine': 'Black Hyundai Staria 8+1',
    'hero.lead': 'A private ride from Kežmarok to the airport, a wedding, an event, or the Tatras. The black Hyundai Staria seats eight passengers plus a driver; the price is agreed in advance.',
    'hero.ctaPrimary': 'Prepare inquiry · Price by agreement',
    'hero.ctaSecondary': 'Flight Departure Planner',
    'hero.captionTitle': 'Black metallic · 8 passengers + driver',
    'gal.t1': '01 · Tatras Exterior',
    'gal.t2': '02 · 8+1 Interior',
    'gal.t3': '03 · Weddings & Events',
    'dc.tabAirport': 'Airport Transfer',
    'dc.tabWedding': 'Wedding & Event',
    'dc.tabVip': 'Corporate & Tatras',
    'qb.from': 'Pickup location',
    'qb.to': 'Destination or event',
    'qb.pax': 'Passengers',
    'qb.submit': 'Plan & Request Quote',
    'services.kicker': 'Chauffeur Services',
    'services.title': 'Airports, weddings, celebrations & corporate travel',
    'services.sub': 'Every journey is 100% private — exclusively reserved for your group. Pricing is tailored fairly by agreement based on route and schedule.',
    'services.weddingTag': 'Weddings & Events',
    'services.s2.t': 'Wedding chauffeur & all-night guest shuttle',
    'services.s2.d': 'Our well-prepared black metallic Hyundai Staria is suited to wedding transfers and late-night guest shuttles around Kežmarok.',
    'services.s2.b1': 'Immaculately detailed black metallic finish',
    'services.s2.b2': 'Custom all-night hourly standby schedules',
    'services.s2.b3': 'Up to 8 guests traveling comfortably together',
    'services.s2.cta': 'Arrange Wedding or Event',
    'services.s1.t': 'Airport Transfers (SK & EU)',
    'services.s1.d': 'Direct private rides from Kežmarok to Poprad-Tatry, Košice, Kraków, Vienna, Bratislava, and Budapest airports. For a return pickup, share your flight number and confirm the pickup time using current arrival information.',
    'services.s3.t': 'Corporate & Hotel VIP Transport',
    'services.s3.d': 'Private rides for business partners, conferences, hotel guests, and team trips in the Tatras. Include addresses, schedule, and any company-document request in your inquiry.',
    'services.s4.t': 'High Tatras, Ski & Private Tours',
    'services.s4.d': 'Private rides to Tatranská Lomnica, Štrbské Pleso, Starý Smokovec, Bachledka, Pieniny, and Zakopane. Mention skis, a stroller, or oversized luggage in your inquiry so we can confirm a suitable setup.',
    'vehicle.kicker': 'Fleet · Flagship Vehicle',
    'vehicle.desc': 'The black Hyundai Staria from Kežmarok has seats for eight passengers and one driver. Available luggage space depends on group size and luggage dimensions.',
    'vehicle.photoCap': 'Cabin without a panoramic roof or decorative LED lighting',
    'am.acTitle': 'Eight passenger seats',
    'am.acDesc': 'Eight passengers plus a separate driver seat',
    'am.usbTitle': 'Luggage for your group',
    'am.usbDesc': 'Share item count and dimensions when preparing your inquiry',
    'am.glassTitle': 'Cabin without a panoramic roof',
    'am.glassDesc': 'Standard roof without panoramic glazing or decorative LED lighting',
    'am.safeTitle': 'Extras confirmed in advance',
    'am.safeDesc': 'Request a child seat or special equipment; we will confirm availability',
    'cabin.kicker': 'Passenger planning preview',
    'cabin.title': '8 passengers + driver',
    'cabin.modeFull': '8 + 1 Full Capacity',
    'cabin.modeSki': '6 + 1 · Sports gear',
    'cabin.modeVip': '4 + 1 · Smaller group',
    'cabin.statPax': 'Seating',
    'cabin.statBags': 'Luggage',
    'cabin.statBest': 'Best for',
    'routes.kicker': 'Connections from Kežmarok',
    'routes.title': 'Routes & travel options',
    'routes.sub': 'Every journey is quoted <strong>individually by agreement</strong> according to pickup address, schedule, passenger count, and standby requirements.',
    'routes.fAll': 'All Routes',
    'routes.fAirport': 'EU Airports',
    'routes.fTatry': 'Tatras & Region',
    'routes.fEvent': 'Weddings & Events',
    'routes.th1': 'Destination / Service',
    'routes.th2': 'Distance',
    'routes.th3': 'Drive Time',
    'routes.th4': 'Capacity',
    'routes.th5': 'Fare Terms',
    'plan.kicker': 'Smart Trip Planner',
    'plan.title': 'When should you depart from Kežmarok?',
    'plan.sub': 'Select your airport and flight departure time (or wedding start). The planner calculates your recommended Kežmarok pickup time including road and terminal buffers, ready for a tailored quote.',
    'plan.routeLabel': 'Destination from Kežmarok',
    'plan.timeLabel': 'Flight departure / event time',
    'plan.dateLabel': 'Flight date / event date',
    'plan.bufferLabel': 'Airport / venue arrival buffer',
    'plan.buf120': '2 hrs before flight (standard)',
    'plan.buf150': '2.5 hrs (checked bags / family)',
    'plan.buf180': '3 hrs (long-haul flight)',
    'plan.buf30': '30 min (wedding / celebration / meeting)',
    'plan.kmLabel': 'Distance (km, one way)',
    'plan.modeLabel': 'Transfer mode',
    'plan.oneway': 'One-way transfer',
    'plan.roundtrip': 'Round-trip transfer (outbound + return)',
    'plan.standby': 'With waiting / night guest shuttle',
    'plan.paxLabel': 'Passengers in Hyundai Staria',
    'plan.pickupHeading': 'Recommended Kežmarok pickup',
    'plan.driveTimeLabel': 'Drive time + road buffer',
    'plan.vehicleLabel': 'Vehicle & group',
    'plan.priceRowLabel': 'Pricing',
    'plan.priceRowVal': 'By agreement (custom quote)',
    'plan.applyBtn': 'Request a Quote for This Itinerary',
    'plan.disclaimer': 'Exact pickup timing and final agreed price are confirmed personally with you prior to departure.',
    'std.kicker': 'Quality Guarantees',
    'std.title': 'Service standards you can rely on',
    'std.sub': 'For international flights, weddings, and VIP arrivals, punctuality, cleanliness, and clarity come first.',
    'std.c1.t': 'Agreed airport pickup time',
    'std.c1.d': 'For a return trip, share your flight number. Confirm the pickup time using the latest information from your airline.',
    'std.c2.t': 'Fair Price Agreed Upfront',
    'std.c2.d': 'No running taximeter in traffic and no surprise surcharges. You approve the agreed total before booking.',
    'std.c3.t': 'Immaculate Black Presentation',
    'std.c3.d': 'Our black Hyundai Staria is detailed inside and out before every trip — ready for weddings and executive guests.',
    'std.c4.t': 'Experienced Local Chauffeur',
    'std.c4.d': 'Thorough knowledge of Kežmarok, High Tatras mountain passes, and EU airport corridors.',
    'blog.kicker': 'Magazine & Travel Guides',
    'blog.title': 'Practical guides for travel from Kežmarok & Tatras',
    'blog.sub': 'Read practical advice on planning Kraków or Vienna airport departures, organizing wedding guest shuttles, and group day trips.',
    'blog.allBtn': 'View all 8 blog articles →',
    'book.kicker': 'Dispatch & Quote Request',
    'book.title': 'Prepare a no-obligation inquiry',
    'book.sub': 'Add your route, date, passenger count, and luggage. The website prepares an inquiry to copy or download; contact details for sending are not configured yet.',
    'book.step1.t': 'Submit your route & date',
    'book.step1.d': 'Tell us pickup address, destination, group size, and occasion.',
    'book.step2.t': 'Prepare your inquiry',
    'book.step2.d': 'Copy or download the text, then send it through your preferred channel.',
    'book.step3.t': 'Confirm the price and availability first',
    'book.step3.d': 'The ride is booked only after personal confirmation.',
    'contact.phoneLabel': 'Phone / WhatsApp',
    'contact.emailLabel': 'Email Dispatch',
    'contact.placeholderNote': 'Direct contact details will be added.',
    'contact.unavailable': 'A direct phone number or email has not been configured yet.',
    'contact.areaNote': 'Kežmarok · Poprad · High Tatras · EU-wide',
    'form.heading': 'Transport Quote Request (8+1)',
    'form.name': 'Full name *',
    'form.phone': 'Phone number *',
    'form.from': 'Pickup address *',
    'form.to': 'Destination *',
    'form.date': 'Pickup date & time *',
    'form.pax': 'Passengers (max 8)',
    'form.pax1': '1 passenger',
    'form.pax2': '2 passengers',
    'form.pax3': '3 passengers',
    'form.pax4': '4 passengers',
    'form.pax5': '5 passengers',
    'form.pax6': '6 passengers',
    'form.pax7': '7 passengers',
    'form.pax8': '8 passengers (full capacity)',
    'form.type': 'Occasion / service type',
    'form.kindAirport': 'Airport transfer',
    'form.kindEvent': 'Wedding / family event',
    'form.kindCorporate': 'Corporate / VIP transport',
    'form.kindTrip': 'Trip / High Tatras / ski',
    'form.bags': 'Large suitcases (estimate)',
    'form.bags0': '0 large suitcases',
    'form.bagsUnknown': 'Not sure yet',
    'form.childSeat': 'We need a child seat; please confirm availability',
    'form.note': 'Sports gear, stroller, return trip, or event schedule…',
    'form.submit': 'Prepare inquiry · Price by agreement',
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'How is the transport price determined?',
    'faq.a1': 'Every trip is priced individually by agreement in advance according to the exact route, standby or night shuttle schedule, and date. You always know and approve the agreed total for the entire vehicle upfront.',
    'faq.q2': 'How many passengers and suitcases fit in the black Hyundai Staria?',
    'faq.a2': 'The vehicle seats eight passengers plus a driver. Luggage space depends on group size and suitcase dimensions. Please mention skis, a stroller, or oversized gear in your inquiry.',
    'faq.q3': 'What happens if our return flight is delayed?',
    'faq.a3': 'Share your flight number and send the latest arrival time if it changes. Confirm the pickup time with the transport provider.',
    'faq.q4': 'How does wedding or celebration shuttle service work?',
    'faq.a4': 'We provide ceremony transfers or all-night standby shuttles taking guests safely home around Kežmarok, priced fairly by agreement.',
    'faq.q5': 'Can you provide a company invoice or a child seat?',
    'faq.a5': 'Mention a company invoice or child seat in your inquiry. We will confirm the document format and seat availability before you book.',
    'footer.copy': 'Executive private passenger transport from Kežmarok and the High Tatras for airports, weddings, celebrations, and corporate travel across Slovakia & the EU.',
    'footer.navTitle': 'Navigation & Blog',
    'footer.servicesTitle': 'Services & pages',
    'footer.airportsTitle': 'Served Destinations',
    'footer.base': 'Base: Kežmarok, Slovakia',
    'brand.footerLine': 'Black metallic Hyundai Staria · 8+1 · Price by agreement',
    'footer.airportPoprad': 'Poprad-Tatry (TAT) · Košice (KSC)',
    'footer.airportKrakow': 'Kraków Balice (KRK) · Budapest (BUD)',
    'footer.airportVienna': 'Vienna Schwechat (VIE) · Bratislava (BTS)',
    'footer.region': 'Kežmarok · High Tatras · Pieniny · Zakopane',
    'footer.services.airports': 'Airport transfers',
    'footer.services.events': 'Weddings & celebrations',
    'footer.services.corporate': 'Corporate transport',
    'footer.services.tatras': 'Trips & Tatras',
    'footer.services.vehicle': 'Hyundai Staria 8+1',
    'footer.services.blog': 'Travel blog & tips',
    'routes.chipPoprad': 'Poprad-Tatry',
    'routes.chipKosice': 'Košice',
    'routes.chipKrakow': 'Kraków',
    'routes.chipBudapest': 'Budapest',
    'routes.chipVienna': 'Vienna',
    'routes.events': 'Weddings & celebrations',
    'blog.preview.airportTag': 'Airport transfers',
    'blog.preview.weddingTag': 'Weddings & celebrations',
    'blog.preview.vehicleTag': 'Hyundai Staria 8+1',
    'blog.preview.tripTag': 'Day trip ideas',
    'blog.preview.time5': '5 min read',
    'blog.preview.time4': '4 min read',
    'blog.preview.airportTitle': 'Planning a transfer from Kežmarok to Kraków, Košice, Vienna or Budapest airports',
    'blog.preview.airportDesc': 'Typical drive times from Spiš, border-crossing buffer, and practical details to confirm before an airport trip.',
    'blog.preview.weddingTitle': 'Wedding transport without the scramble: couple transfers and a late-night guest shuttle',
    'blog.preview.weddingDesc': 'Coordinate the ceremony ride, guest transfers, and night schedule in advance.',
    'blog.preview.vehicleTitle': 'Group transport for 8+1: what to consider before travelling from Kežmarok',
    'blog.preview.vehicleDesc': 'Plan the group size, luggage, route, and departure time together before setting off.',
    'blog.preview.tripTitle': 'Five full-day trips from Kežmarok for families and groups',
    'blog.preview.tripDesc': 'Ideas for visiting the Tatras, Bachledova Valley, Pieniny, and Zakopane in Poland.',
    'blog.preview.read': 'Read article →',
    'footer.legalSuffix': 'STARIA KEŽMAROK · Passenger transport 8+1 · Price by agreement',
    'dock.call': 'Services',
    'dock.book': 'Quote'
  }
};

let currentLang = 'sk';
try { currentLang = localStorage.getItem('staria_lang') === 'en' ? 'en' : 'sk'; } catch { /* storage may be disabled */ }
let currentCabinMode = 'full';
let currentRouteFilter = 'all';

function showToast(msg) {
  const box = document.getElementById('toastBox');
  if (!box) return;
  box.textContent = msg;
  box.classList.add('visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => box.classList.remove('visible'), 3200);
}

function renderCabinSvg(modeKey) {
  currentCabinMode = modeKey;
  const mode = CABIN_MODES[modeKey] || CABIN_MODES.full;
  const group = document.getElementById('cabinSeatsGroup');
  if (!group) return;

  const colX = [66, 146, 226];
  const rowY = [122, 202, 282];
  let html = '';

  mode.seats.forEach((s) => {
    const x = colX[s.col];
    const y = rowY[s.row];
    let fill = '#161C29';
    let stroke = '#384156';
    let textFill = '#F8FAFC';

    if (s.kind === 'driver') {
      fill = 'rgba(214, 178, 110, 0.18)';
      stroke = '#D6B26E';
      textFill = '#EFD6A2';
    } else if (s.kind === 'active') {
      fill = '#1D2537';
      stroke = 'rgba(239, 214, 162, 0.58)';
      textFill = '#F8FAFC';
    } else if (s.kind === 'cargo') {
      fill = 'rgba(52, 211, 153, 0.13)';
      stroke = '#34D399';
      textFill = '#A7F3D0';
    } else {
      fill = '#0E121A';
      stroke = 'rgba(255, 255, 255, 0.1)';
      textFill = '#647087';
    }

    const label = currentLang === 'sk' ? s.label : s.labelEn;
    html += `
      <g>
        <rect x="${x}" y="${y}" width="68" height="58" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
        <rect x="${x + 12}" y="${y + 6}" width="44" height="9" rx="4" fill="${stroke}" fill-opacity="0.35"/>
        <text x="${x + 34}" y="${y + 38}" text-anchor="middle" fill="${textFill}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">${label}</text>
      </g>
    `;
  });

  const cargoLabel = currentLang === 'sk' ? mode.cargoSk : mode.cargoEn;
  html += `
    <g>
      <rect x="66" y="354" width="228" height="48" rx="12" fill="rgba(214, 178, 110, 0.09)" stroke="rgba(214, 178, 110, 0.42)" stroke-dasharray="5 4" stroke-width="1.4"/>
      <text x="180" y="382" text-anchor="middle" fill="#EFD6A2" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">${cargoLabel}</text>
    </g>
  `;

  group.innerHTML = html;

  document.getElementById('cabinStatPaxVal').textContent = currentLang === 'sk' ? mode.paxSk : mode.paxEn;
  document.getElementById('cabinStatBagsVal').textContent = currentLang === 'sk' ? mode.bagsSk : mode.bagsEn;
  document.getElementById('cabinStatBestVal').textContent = currentLang === 'sk' ? mode.bestSk : mode.bestEn;
  document.getElementById('cabinModeDesc').textContent = currentLang === 'sk' ? mode.descSk : mode.descEn;
}

function routeHref(r) {
  return r.key === 'svadba' ? 'sluzby/svadby-oslavy/' : `trasy/${r.key}/`;
}

function renderRoutes() {
  const tbody = document.getElementById('routesBody');
  if (!tbody) return;
  const filtered = currentRouteFilter === 'all'
    ? ROUTES
    : ROUTES.filter((r) => r.cat === currentRouteFilter);

  const btnText = currentLang === 'sk' ? 'Dopytovať' : 'Inquire';
  const capLabel = currentLang === 'sk' ? '1 – 8 osôb' : '1 – 8 pax';
  const agreeLabel = currentLang === 'sk' ? 'Dohodou' : 'By agreement';

  tbody.innerHTML = filtered.map((r) => {
    const title = currentLang === 'sk' ? r.sk : r.en;
    const sub = currentLang === 'sk' ? r.skSub : r.enSub;
    return `
      <tr>
        <td>
          <a class="route-link" href="${routeHref(r)}"><strong>${title}</strong></a>
          <span class="route-sub">${sub}</span>
        </td>
        <td class="mono">${r.km} km</td>
        <td class="mono">${r.timeLabel}</td>
        <td class="mono">${capLabel}</td>
        <td><span class="pill-agreement">${agreeLabel}</span></td>
        <td style="text-align:right">
          <button type="button" class="btn btn-sm btn-ghost" data-select-route="${r.key}">${btnText}</button>
        </td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('button[data-select-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const route = ROUTES.find((item) => item.key === btn.dataset.selectRoute);
      if (!route) return;
      document.getElementById('fTo').value = currentLang === 'sk' ? route.sk : route.en;
      const kindSelect = document.getElementById('fServiceKind');
      if (route.cat === 'event') {
        kindSelect.value = 'wedding_event';
      } else if (route.cat === 'airport') {
        kindSelect.value = 'airport';
      } else {
        kindSelect.value = 'tatras_trip';
      }
      updateDynamicFormField();
      document.getElementById('rezervacia').scrollIntoView({ behavior: 'smooth' });
      showToast(currentLang === 'sk' ? `Vybratá trasa: ${route.sk}` : `Selected route: ${route.en}`);
    });
  });
}

function formatDurationMinutes(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

function updateDeparturePlanner() {
  const routeSelect = document.getElementById('planRoute');
  const timeInput = document.getElementById('planTargetTime');
  const bufferSelect = document.getElementById('planBuffer');
  const kmInput = document.getElementById('planKm');
  const paxInput = document.getElementById('planPax');
  const dateInput = document.getElementById('planTargetDate');
  if (!routeSelect || !timeInput) return;

  const route = ROUTES.find((r) => r.key === routeSelect.value);
  const km = Math.max(5, Number(kmInput.value) || (route ? route.km : 100));
  const driveMin = route && km === route.km ? route.driveMin : Math.max(15, Math.round((km / 78) * 60));
  const safetyMin = route && km === route.km ? route.safetyMin : Math.max(15, Math.round(driveMin * 0.18));
  const checkInMin = Number(bufferSelect.value) || 120;
  const pax = Math.max(1, Math.min(8, Number(paxInput.value) || 4));

  document.getElementById('planPaxVal').textContent = String(pax);

  const parts = (timeInput.value || '14:30').split(':').map(Number);
  const targetH = Number.isFinite(parts[0]) ? parts[0] : 14;
  const targetM = Number.isFinite(parts[1]) ? parts[1] : 30;
  const targetFormatted = `${String(targetH).padStart(2, '0')}:${String(targetM).padStart(2, '0')}`;

  let rawPickup = targetH * 60 + targetM - (driveMin + safetyMin + checkInMin);
  rawPickup = Math.floor(rawPickup / 5) * 5;
  let prevDay = false;
  while (rawPickup < 0) {
    rawPickup += 1440;
    prevDay = true;
  }
  rawPickup = rawPickup % 1440;
  const pickHH = String(Math.floor(rawPickup / 60)).padStart(2, '0');
  const pickMM = String(rawPickup % 60).padStart(2, '0');

  const targetDate = dateInput?.value || '';
  let pickupDate = targetDate;
  if (targetDate && prevDay) {
    const [year, month, day] = targetDate.split('-').map(Number);
    const date = new Date(year, month - 1, day, 12);
    date.setDate(date.getDate() - 1);
    pickupDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  const pickupDateEl = document.getElementById('planPickupDate');
  if (pickupDateEl) {
    pickupDateEl.dataset.date = pickupDate;
    pickupDateEl.textContent = pickupDate
      ? new Intl.DateTimeFormat(currentLang === 'sk' ? 'sk-SK' : 'en-GB', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        }).format(new Date(`${pickupDate}T12:00:00`))
      : (currentLang === 'sk' ? 'Vyberte dátum cesty' : 'Choose a travel date');
  }

  document.getElementById('planPickupTime').textContent = `${pickHH}:${pickMM}`;
  document.getElementById('planMeta').textContent = currentLang === 'sk'
    ? `Pre termín o ${targetFormatted} · ${km} km · vrátane dopravnej rezervy`
    : `For ${targetFormatted} · ${km} km · road & check-in buffer included`;

  document.getElementById('planDriveSummary').textContent =
    `${formatDurationMinutes(driveMin)} + ${safetyMin} min`;

  document.getElementById('planPaxSummary').textContent = currentLang === 'sk'
    ? `Čierny Hyundai Staria (${pax} / 8 os.)`
    : `Black Hyundai Staria (${pax} / 8 pax)`;
}

function updateDynamicFormField() {
  const kind = document.getElementById('fServiceKind')?.value || 'airport';
  const label = document.getElementById('dynamicExtraLabel');
  const input = document.getElementById('fFlight');
  if (!label || !input) return;

  if (kind === 'airport') {
    label.textContent = currentLang === 'sk' ? 'Číslo letu (nepovinné)' : 'Flight number (optional)';
    input.placeholder = 'FR 4128 / OS 742';
  } else if (kind === 'wedding_event') {
    label.textContent = currentLang === 'sk' ? 'Rozsah svadobnej pohotovosti' : 'Wedding standby duration';
    input.placeholder = currentLang === 'sk' ? 'Napr. obrad + nočný rozvoz 22:00–03:00' : 'e.g. ceremony + night shuttle 22:00–03:00';
  } else if (kind === 'corporate_vip') {
    label.textContent = currentLang === 'sk' ? 'Názov firmy / fakturácia' : 'Company name / invoicing';
    input.placeholder = currentLang === 'sk' ? 'Napr. faktúra na firmu s.r.o.' : 'e.g. corporate invoice requested';
  } else {
    label.textContent = currentLang === 'sk' ? 'Športová / XXL batožina' : 'Ski / oversized luggage';
    input.placeholder = currentLang === 'sk' ? 'Napr. 4 páry lyží / detský kočík' : 'e.g. 4 ski sets / stroller';
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem('staria_lang', lang); } catch { /* storage may be disabled */ }
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = dict[key];
    if (!val) return;
    if (val.includes('<strong>')) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const val = dict[el.getAttribute('data-i18n-aria-label')];
    if (val) el.setAttribute('aria-label', val);
  });
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle) {
    const menuKey = navLinks?.classList.contains('open') ? 'a11y.closeMenu' : 'a11y.openMenu';
    menuToggle.setAttribute('aria-label', dict[menuKey]);
  }

  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.textContent = lang === 'sk' ? 'EN' : 'SK';

  renderCabinSvg(currentCabinMode);
  renderRoutes();
  updateDeparturePlanner();
  updateDynamicFormField();
  applyContactConfig();
}

function applyContactConfig() {
  const phoneConfigured = /^\d{7,15}$/.test(SITE_CONFIG.phoneRaw) && !/0{6,}/.test(SITE_CONFIG.phoneRaw);
  const emailConfigured = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE_CONFIG.email) && SITE_CONFIG.email.toLowerCase() !== 'info@prepravakezmarok.sk';
  const telHref = phoneConfigured ? `tel:+${SITE_CONFIG.phoneRaw}` : '';
  const mailHref = emailConfigured ? `mailto:${SITE_CONFIG.email}` : '';

  const setIf = (id, fn) => {
    const el = document.getElementById(id);
    if (el) fn(el);
  };

  setIf('contactPhone', (el) => { el.textContent = phoneConfigured ? SITE_CONFIG.phoneDisplay : (currentLang === 'sk' ? 'Telefón bude doplnený' : 'Phone will be added'); });
  setIf('contactEmail', (el) => { el.textContent = emailConfigured ? SITE_CONFIG.email : (currentLang === 'sk' ? 'E-mail bude doplnený' : 'Email will be added'); });
  ['topPhoneLink', 'cardPhoneLink'].forEach((id) => setIf(id, (el) => {
    if (phoneConfigured) el.href = telHref;
    else { el.removeAttribute('href'); el.hidden = true; }
  }));
  ['topEmailLink', 'cardEmailLink'].forEach((id) => setIf(id, (el) => {
    if (emailConfigured) el.href = mailHref;
    else { el.removeAttribute('href'); el.hidden = true; }
  }));
  setIf('contactUnavailable', (el) => { el.hidden = phoneConfigured || emailConfigured; });
  setIf('contactPanel', (el) => { el.hidden = !phoneConfigured && !emailConfigured; });
  setIf('yearSpan', (el) => { el.textContent = String(new Date().getFullYear()); });
  window.__STARIA_CONTACT__ = { phoneConfigured, emailConfigured, phoneRaw: SITE_CONFIG.phoneRaw, email: SITE_CONFIG.email };
}

document.addEventListener('DOMContentLoaded', () => {
  applyContactConfig();

  // Scroll progress bar & active nav link
  const progressEl = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    progressEl.style.width = `${pct.toFixed(1)}%`;
  }, { passive: true });

  // Default booking date to tomorrow 09:00
  const fDate = document.getElementById('fDate');
  if (fDate && !fDate.value) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);
    const pad = (n) => String(n).padStart(2, '0');
    fDate.value = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}T09:00`;
  }
  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  if (fDate) fDate.min = `${todayIso}T00:00`;
  const plannerDate = document.getElementById('planTargetDate');
  if (plannerDate) plannerDate.min = todayIso;
  if (plannerDate && !plannerDate.value && fDate?.value) plannerDate.value = fDate.value.slice(0, 10);

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    const closeMenu = (restoreFocus = false) => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', I18N[currentLang]['a11y.openMenu']);
      if (restoreFocus) menuToggle.focus();
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', I18N[currentLang][isOpen ? 'a11y.closeMenu' : 'a11y.openMenu']);
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) closeMenu(true);
    });
    document.addEventListener('click', (event) => {
      if (navLinks.classList.contains('open') && !navLinks.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 980) closeMenu(); }, { passive: true });
  }

  // Language Switcher
  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'sk' ? 'en' : 'sk');
  });

  // Lightbox Photo Viewer
  const dialog = document.getElementById('lightboxDialog');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const openLightbox = (key) => {
    const src = PHOTO_SRC[key];
    if (!dialog || !lbImg || !src) return;
    lbImg.src = src;
    const cap = PHOTO_CAPTIONS[key];
    lbCap.textContent = cap ? (currentLang === 'sk' ? cap.sk : cap.en) : 'Hyundai Staria 8+1';
    lbImg.alt = lbCap.textContent;
    if (typeof dialog.showModal === 'function') dialog.showModal();
  };

  document.querySelectorAll('.js-lightbox-trigger').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.dataset.photo));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(el.dataset.photo);
      }
    });
  });
  document.getElementById('lightboxCloseBtn')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // Dispatch Console Mode Tabs
  document.querySelectorAll('.dc-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.dc-tab').forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-pressed', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-pressed', 'true');
      const mode = tab.dataset.presetMode;
      const qbRoute = document.getElementById('qbRoute');
      if (!qbRoute) return;
      if (mode === 'wedding') {
        qbRoute.value = 'svadba';
        document.getElementById('qbPax').value = '8';
      } else if (mode === 'vip') {
        qbRoute.value = 'tatry';
        document.getElementById('qbPax').value = '6';
      } else {
        qbRoute.value = 'krakov';
        document.getElementById('qbPax').value = '4';
      }
    });
  });

  // Quick Dispatch Form
  document.getElementById('quickDispatchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fromVal = document.getElementById('qbFrom').value.trim() || 'Kežmarok';
    const routeKey = document.getElementById('qbRoute').value;
    const paxVal = document.getElementById('qbPax').value;

    document.getElementById('fFrom').value = fromVal;
    document.getElementById('fPax').value = paxVal;
    document.getElementById('planPax').value = paxVal;

    if (routeKey === 'svadba') {
      document.getElementById('fServiceKind').value = 'wedding_event';
      document.getElementById('fTo').value = currentLang === 'sk'
        ? 'Svadobný odvoz a nočný rozvoz hostí (Kežmarok a okolie)'
        : 'Wedding chauffeur & night guest shuttle (Kežmarok area)';
      updateDynamicFormField();
      document.getElementById('rezervacia').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const route = ROUTES.find((r) => r.key === routeKey);
    if (route) {
      document.getElementById('planRoute').value = route.key;
      document.getElementById('planKm').value = String(route.km);
      document.getElementById('fTo').value = currentLang === 'sk' ? route.sk : route.en;
    }
    updateDeparturePlanner();
    document.getElementById('planovac').scrollIntoView({ behavior: 'smooth' });
  });

  // Service buttons prefill
  document.querySelectorAll('.js-prefill-service').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('fServiceKind').value = btn.dataset.kind || 'wedding_event';
      document.getElementById('fTo').value = btn.dataset.to || '';
      updateDynamicFormField();
      document.getElementById('rezervacia').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Cabin configurator tabs
  document.querySelectorAll('.cabin-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cabin-mode-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderCabinSvg(btn.dataset.mode);
    });
  });

  // Route category filter tabs
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      currentRouteFilter = btn.dataset.filter;
      renderRoutes();
    });
  });

  // Smart Departure Planner listeners
  const planRoute = document.getElementById('planRoute');
  const planKm = document.getElementById('planKm');
  planRoute?.addEventListener('change', () => {
    const route = ROUTES.find((r) => r.key === planRoute.value);
    if (route) planKm.value = String(route.km);
    updateDeparturePlanner();
  });
  planKm?.addEventListener('input', () => {
    const match = ROUTES.find((r) => r.km === Number(planKm.value));
    planRoute.value = match ? match.key : 'custom';
    updateDeparturePlanner();
  });
  document.getElementById('planTargetTime')?.addEventListener('input', updateDeparturePlanner);
  document.getElementById('planTargetDate')?.addEventListener('change', updateDeparturePlanner);
  document.getElementById('planBuffer')?.addEventListener('change', updateDeparturePlanner);
  document.getElementById('planTripMode')?.addEventListener('change', updateDeparturePlanner);
  document.getElementById('planPax')?.addEventListener('input', updateDeparturePlanner);

  document.getElementById('applyPlanBtn')?.addEventListener('click', () => {
    const route = ROUTES.find((r) => r.key === planRoute.value);
    document.getElementById('fTo').value = route
      ? (currentLang === 'sk' ? route.sk : route.en)
      : `${planKm.value} km (${currentLang === 'sk' ? 'vlastná trasa' : 'custom route'})`;

    document.getElementById('fPax').value = document.getElementById('planPax').value;
    const pickupHHMM = document.getElementById('planPickupTime').textContent;
    const fDateEl = document.getElementById('fDate');
    const pickupDate = document.getElementById('planPickupDate')?.dataset.date;
    if (fDateEl && pickupDate) fDateEl.value = `${pickupDate}T${pickupHHMM}`;

    const modeVal = document.getElementById('planTripMode').value;
    const modeLabel = modeVal === 'roundtrip'
      ? (currentLang === 'sk' ? 'Spiatočný transfer' : 'Round-trip transfer')
      : modeVal === 'standby'
        ? (currentLang === 'sk' ? 'Jazda s pohotovosťou / čakaním' : 'Transfer with standby')
        : (currentLang === 'sk' ? 'Jednosmerný odvoz' : 'One-way transfer');
    const targetTime = document.getElementById('planTargetTime').value;

    document.getElementById('fNote').value = currentLang === 'sk'
      ? `${modeLabel} · plánovaný odlet/začiatok o ${targetTime} (odporúčaný odchod z Kežmarku ${pickupHHMM}) · prosím o cenovú ponuku dohodou`
      : `${modeLabel} · scheduled flight/event at ${targetTime} (recommended Kežmarok pickup ${pickupHHMM}) · please send custom quote`;

    document.getElementById('rezervacia').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('fName').focus({ preventScroll: true });
    showToast(currentLang === 'sk' ? 'Údaje z plánovača boli prenesené do dopytu.' : 'Planner itinerary copied to form.');
  });

  document.getElementById('fServiceKind')?.addEventListener('change', updateDynamicFormField);

  // Accessible Booking Form Validation + Progressive Full-Stack Submit
  const requiredFields = [
    { id: 'fName', errId: 'errName', sk: 'Zadajte prosím vaše meno.', en: 'Please enter your name.' },
    { id: 'fPhone', errId: 'errPhone', sk: 'Zadajte telefónne číslo.', en: 'Please enter a phone number.' },
    { id: 'fFrom', errId: 'errFrom', sk: 'Zadajte miesto nástupu.', en: 'Please enter pickup address.' },
    { id: 'fTo', errId: 'errTo', sk: 'Zadajte cieľ cesty.', en: 'Please enter destination.' },
    { id: 'fDate', errId: 'errDate', sk: 'Vyberte dátum a čas.', en: 'Please select date and time.' }
  ];

  requiredFields.forEach((f) => {
    const input = document.getElementById(f.id);
    input?.addEventListener('input', () => {
      if (input.value.trim()) {
        input.removeAttribute('aria-invalid');
        document.getElementById(f.errId).textContent = '';
      }
    });
  });

  document.getElementById('bookingForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    let firstInvalid = null;

    requiredFields.forEach((f) => {
      const input = document.getElementById(f.id);
      const err = document.getElementById(f.errId);
      if (!input.value.trim()) {
        input.setAttribute('aria-invalid', 'true');
        err.textContent = currentLang === 'sk' ? f.sk : f.en;
        if (!firstInvalid) firstInvalid = input;
      } else {
        input.removeAttribute('aria-invalid');
        err.textContent = '';
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const customerName = document.getElementById('fName').value.trim();
    const phone = document.getElementById('fPhone').value.trim();
    const pickupLocation = document.getElementById('fFrom').value.trim();
    const destination = document.getElementById('fTo').value.trim();
    const pickupDateTimeIso = document.getElementById('fDate').value;
    const passengers = Number(document.getElementById('fPax').value) || 4;
    const luggageCount = document.getElementById('fBags').value;
    const serviceKind = document.getElementById('fServiceKind').value;
    const extraDetail = document.getElementById('fFlight').value.trim();
    const childSeatIsofix = document.getElementById('fChildSeat').checked;
    const rawNote = document.getElementById('fNote').value.trim();
    const luggageLine = luggageCount === 'unknown'
      ? (currentLang === 'sk' ? 'Batožina (odhad): zatiaľ neviem' : 'Luggage (estimate): not sure yet')
      : (currentLang === 'sk' ? `Batožina (odhad): ${luggageCount} veľkých kufrov` : `Luggage (estimate): ${luggageCount} large suitcases`);
    const combinedNotes = [extraDetail, rawNote].filter(Boolean).join(' · ');
    const requestNotes = [luggageLine, combinedNotes].filter(Boolean).join(' · ');

    // Progressive enhancement: try full-stack /api/inquiries endpoint if running on Node backend
    let serverTicket = null;
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          pickupLocation,
          destination,
          pickupDateTimeIso,
          passengers,
          childSeatIsofix,
          serviceKind,
          flightNumber: serviceKind === 'airport' ? extraDetail : '',
          notes: requestNotes
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ticket) serverTicket = data.ticket;
      }
    } catch {
      // Static GitHub Pages / OpenBot Site mode — generate client-side ticket seamlessly
    }

    const serviceNames = currentLang === 'sk' ? {
      airport: 'Letiskový transfer',
      wedding_event: 'Svadba / rodinná oslava',
      corporate_vip: 'Firemná / VIP preprava',
      tatras_trip: 'Výlet / Vysoké Tatry'
    } : {
      airport: 'Airport transfer',
      wedding_event: 'Wedding / family event',
      corporate_vip: 'Corporate / VIP transport',
      tatras_trip: 'Trip / High Tatras'
    };
    const labels = currentLang === 'sk'
      ? { title: 'DOPYT PREPRAVY — STARIA KEŽMAROK (8+1)', name: 'Meno', phone: 'Telefón', route: 'Trasa', pickup: 'Termín vyzdvihnutia', passengers: 'Počet pasažierov', service: 'Služba', seat: 'Požiadavka na detskú sedačku', yes: 'Áno', no: 'Nie', price: 'Cena prepravy: Dohodou (prosím o cenovú ponuku)', note: 'Poznámka' }
      : { title: 'TRANSPORT INQUIRY — STARIA KEŽMAROK (8+1)', name: 'Name', phone: 'Phone', route: 'Route', pickup: 'Pickup time', passengers: 'Passengers', service: 'Service', seat: 'Child seat requested', yes: 'Yes', no: 'No', price: 'Transport price: By agreement (please send a quote)', note: 'Note' };

    const summary = serverTicket || [
      labels.title,
      `${labels.name}: ${customerName}`,
      `${labels.phone}: ${phone}`,
      `${labels.route}: ${pickupLocation} → ${destination}`,
      `${labels.pickup}: ${pickupDateTimeIso.replace('T', ' ')}`,
      `${labels.passengers}: ${passengers} / 8 (Hyundai Staria 8+1)`,
      luggageLine,
      `${labels.service}: ${serviceNames[serviceKind] || serviceKind}`,
      `${labels.seat}: ${childSeatIsofix ? labels.yes : labels.no}`,
      labels.price,
      combinedNotes ? `${labels.note}: ${combinedNotes}` : ''
    ].filter(Boolean).join('\n');

    const phoneConfigured = window.__STARIA_CONTACT__?.phoneConfigured === true;
    const emailConfigured = window.__STARIA_CONTACT__?.emailConfigured === true;
    const waUrl = phoneConfigured ? `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(summary)}` : '';
    const mailUrl = emailConfigured ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Dopyt prepravy (Cena dohodou): ${pickupLocation} → ${destination}`)}&body=${encodeURIComponent(summary)}` : '';

    const out = document.getElementById('bookingOutput');
    out.hidden = false;
    out.innerHTML = `
      <strong>${currentLang === 'sk' ? (phoneConfigured || emailConfigured ? 'Dopyt (Cena dohodou) je pripravený na odoslanie:' : 'Dopyt (Cena dohodou) je pripravený na skopírovanie:') : (phoneConfigured || emailConfigured ? 'Your quote inquiry (Price by agreement) is ready to send:' : 'Your quote inquiry (Price by agreement) is ready to copy:')}</strong>
      ${!phoneConfigured && !emailConfigured ? `<p>${currentLang === 'sk' ? 'Priamy telefón ani e-mail zatiaľ nie sú nastavené. Dopyt si môžete skopírovať, no web ho nedokáže odoslať.' : 'No phone or email is configured yet. You can copy this inquiry, but the website cannot send it.'}</p>` : ''}
      <pre class="ticket-pre"></pre>
      <div class="actions-row">
        ${phoneConfigured ? `<a class="btn btn-sm btn-gold" href="${waUrl}" target="_blank" rel="noopener">Odoslať cez WhatsApp</a>` : ''}
        ${emailConfigured ? `<a class="btn btn-sm btn-ghost" href="${mailUrl}">Odoslať E-mailom</a>` : ''}
        <button type="button" class="btn btn-sm btn-ghost" id="copyTicketBtn">${currentLang === 'sk' ? 'Skopírovať text' : 'Copy text'}</button>
        <button type="button" class="btn btn-sm btn-ghost" id="downloadTicketBtn">${currentLang === 'sk' ? 'Stiahnuť .txt' : 'Download .txt'}</button>
      </div>
    `;
    out.querySelector('.ticket-pre').textContent = summary;

    document.getElementById('copyTicketBtn').addEventListener('click', async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(summary);
        document.getElementById('copyTicketBtn').textContent = currentLang === 'sk' ? 'Skopírované ✓' : 'Copied ✓';
        showToast(currentLang === 'sk' ? 'Dopyt bol skopírovaný do schránky.' : 'Inquiry copied to clipboard.');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(out.querySelector('.ticket-pre'));
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        showToast(currentLang === 'sk' ? 'Text dopytu je označený. Skopírujte ho cez Ctrl+C alebo Kopírovať.' : 'Inquiry text is selected. Copy it with Ctrl+C or Copy.');
      }
    });

    document.getElementById('downloadTicketBtn').addEventListener('click', () => {
      const file = new Blob([summary], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'dopyt-preprava-staria-kezmarok.txt';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  });

  applyLanguage(currentLang);
});
