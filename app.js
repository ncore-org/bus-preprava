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
    skSub: 'Monitoring príletu a prispôsobenie pri meškaní letu',
    en: 'Košice International Airport (KSC)',
    enSub: 'Live flight tracking & delay buffer',
    km: 135,
    driveMin: 100,
    safetyMin: 25,
    timeLabel: '1 h 40 min'
  },
  {
    key: 'krakov',
    cat: 'airport',
    sk: 'Letisko Krakov Balice (KRK)',
    skSub: 'Najobľúbenejšie medzinárodné letecké spojenie zo Spiša',
    en: 'Kraków John Paul II Airport (KRK)',
    enSub: 'Most popular international airport route from Spiš',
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
    cargoSk: 'Batožina: 8 cestovných kufrov',
    cargoEn: 'Luggage bay: 8 suitcases',
    paxSk: '8 + vodič',
    paxEn: '8 + driver',
    bagsSk: '8 ks kufrov',
    bagsEn: '8 suitcases',
    bestSk: 'Letiská & svadby',
    bestEn: 'Airports & weddings',
    descSk: 'Všetkých 8 pasažierov má plnohodnotné sedadlo s opierkou hlavy, klimatizáciou a plnohodnotným batožinovým priestorom za 3. radom.',
    descEn: 'All 8 passengers enjoy full-size seats with headrests, climate vents, and a dedicated luggage bay behind the third row.'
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
    cargoSk: 'XXL kufor: kufre + lyže / kočíky',
    cargoEn: 'XXL cargo: bags + skis / strollers',
    paxSk: '6 + vodič',
    paxEn: '6 + driver',
    bagsSk: 'XXL + lyže',
    bagsEn: 'XXL + skis',
    bestSk: 'Tatry & rodiny',
    bestEn: 'Tatras & ski trips',
    descSk: 'Ideálna konfigurácia pre zimné lyžovačky v Tatrách alebo rodiny s detskými kočíkmi a nadrozmernou športovou batožinou.',
    descEn: 'Ideal setup for High Tatras ski trips or families traveling with strollers, snowboards, and oversized gear.'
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
    cargoSk: 'Batožina + salónikový komfort',
    cargoEn: 'Executive legroom & luggage bay',
    paxSk: '4 + vodič',
    paxEn: '4 + driver',
    bagsSk: '8–10 ks',
    bagsEn: '8–10 pcs',
    bestSk: 'Mladomanželia & VIP',
    bestEn: 'Newlyweds & VIP',
    descSk: 'Voľné stredové miesta a oddelený predný rad poskytujú maximálne súkromie pre mladomanželov, manažérov a dlhé cesty do Viedne či Budapešti.',
    descEn: 'Open middle consoles and separated front seating deliver limousine-grade privacy for newlyweds and corporate executives.'
  }
};

const PHOTO_SRC = {
  hero: 'assets/staria-hero.webp',
  interior: 'assets/staria-interior.webp',
  occasions: 'assets/staria-occasions.webp'
};

const PHOTO_CAPTIONS = {
  hero: {
    sk: 'Hyundai Staria Obsidian Black (8+1) — Základňa Kežmarok & Vysoké Tatry',
    en: 'Hyundai Staria Obsidian Black (8+1) — Kežmarok & High Tatras'
  },
  interior: {
    sk: 'Priestranná kožená kabína Hyundai Staria (8 pasažierov + vodič)',
    en: 'Spacious leather 8+1 passenger cabin of the Hyundai Staria'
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
    'common.dohodou': 'Cena dohodou',
    'common.priceByAgreement': 'Cena prepravy: Dohodou',
    'topbar.avail': 'Nonstop rezervácie 24/7 · Základňa Kežmarok & Vysoké Tatry',
    'topbar.pricing': 'CENA DOHODOU',
    'brand.sub': 'Executive Transfer · 8+1',
    'nav.services': 'Služby',
    'nav.vehicle': 'Hyundai Staria',
    'nav.routes': 'Trasy',
    'nav.planner': 'Plánovač odchodu',
    'nav.blog': 'Blog',
    'nav.faq': 'FAQ',
    'nav.book': 'Nezáväzný dopyt',
    'hero.eyebrow': 'Súkromná preprava Kežmarok · Tatry · Letiská EÚ',
    'hero.titleMain': 'Reprezentatívna preprava v čiernom',
    'hero.lead': 'Spoľahlivý odvoz z Kežmarku a okolia na medzinárodné letiská, svadby, rodinné oslavy, firemné podujatia a výlety do Tatier. Súkromné vozidlo v čiernej metalíze pre až 8 pasažierov s osobným vodičom a férovou cenou dohodou.',
    'hero.ctaPrimary': 'Vyžiadať cenu dohodou',
    'hero.ctaSecondary': 'Plánovač odletu z Kežmarku',
    'hero.captionTitle': 'Obsidian Black · 8 pasažierov + vodič',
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
    'services.s1.d': 'Priamy odvoz z Kežmarku na letiská Poprad-Tatry, Košice, Krakov, Viedeň, Bratislava a Budapešť. Sledujeme číslo letu online — pri meškaní príletu prispôsobíme vyzdvihnutie.',
    'services.s3.t': 'Firemná a hotelová VIP preprava',
    'services.s3.d': 'Reprezentatívny transfer pre obchodných partnerov, manažérov, konferencie a teambuildingy v Tatrách. Samozrejmosťou je diskrétnosť, dochvíľnosť a fakturácia pre firmy.',
    'services.s4.t': 'Tatry, lyžovačky a rodinné výlety',
    'services.s4.d': 'Pohodlný odvoz do Tatranskej Lomnice, Starého Smokovca, na Štrbské Pleso, do Bachledky, Pienin či Zakopaného — vrátane lyží, snowboardov a detských kočíkov.',
    'vehicle.kicker': 'Flotila · Vlajková loď',
    'vehicle.desc': 'Moderná aerodynamická silueta v čiernej farbe, tmavé tónované okná a nadštandardný vnútorný priestor pre 8 pasažierov + vodiča.',
    'vehicle.photoCap': 'Klimatizovaná kabína s elektrickými posuvnými dverami z oboch strán',
    'am.acTitle': '3-zónová klimatizácia',
    'am.acDesc': 'Samostatné stropné výduchy pre každý rad sedadiel',
    'am.usbTitle': 'USB nabíjanie v každom rade',
    'am.usbDesc': 'Nabité telefóny a tablety aj na dlhých trasách',
    'am.glassTitle': 'Tmavé tónované okná',
    'am.glassDesc': 'Diskrétne súkromie pre VIP hostí aj rodiny',
    'am.safeTitle': 'ISOFIX & asistenčné systémy',
    'am.safeDesc': 'Detská autosedačka pripravená na požiadanie',
    'cabin.kicker': 'Interaktívny pôdorys',
    'cabin.title': 'Konfigurácia sedadiel 8 + 1',
    'cabin.modeFull': '8 + 1 Plná kapacita',
    'cabin.modeSki': '6 + 1 XXL Batožina / Lyže',
    'cabin.modeVip': '4 + 1 Svadba & VIP',
    'cabin.statPax': 'Obsadenie',
    'cabin.statBags': 'Batožina',
    'cabin.statBest': 'Využitie',
    'routes.kicker': 'Prehľad spojení z Kežmarku',
    'routes.title': 'Najčastejšie trasy a príležitosti',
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
    'std.c1.t': 'Monitoring letov v reálnom čase',
    'std.c1.d': 'Sledujeme prílety na letiskách Poprad, Košice, Krakov, Viedeň aj Budapešť. Ak má spoj meškanie, automaticky prispôsobíme čas vyzdvihnutia.',
    'std.c2.t': 'Férová cena dohodou vopred',
    'std.c2.d': 'Žiadny bežiaci taxameter v kolóne ani nejasné príplatky. Konečnú sumu si vždy odsúhlasíme vopred pri potvrdení jazdy.',
    'std.c3.t': 'Reprezentatívny čierny vzhľad',
    'std.c3.d': 'Čierny Hyundai Staria prechádza pred každou jazdou dôkladnou prípravou interiéru aj exteriéru — pripravený na svadby aj VIP klientov.',
    'std.c4.t': 'Skúsený vodič zo Spiša',
    'std.c4.d': 'Výborná znalosť Kežmarku, Vysokých Tatier, poľských letísk aj horských ciest v zimnej lyžiarskej sezóne.',
    'blog.kicker': 'Magazín & Tipy na cesty',
    'blog.title': 'Praktický blog o preprave z Kežmarku a Tatier',
    'blog.sub': 'Prečítajte si užitočné rady, kedy vyraziť na letisko Krakov či Viedeň, ako naplánovať svadobný rozvoz hostí a kam vyraziť s partiou v 8+1 Hyundai Staria.',
    'blog.allBtn': 'Otvoriť celý blog (4 články) →',
    'book.kicker': 'Dispečing & Dopyt',
    'book.title': 'Vyžiadajte si nezáväznú ponuku',
    'book.sub': 'Pošlite nám dátum, trasu a počet pasažierov — pripravíme vám presnú cenu dohodou na mieru a obratom potvrdíme dostupnosť čierneho Hyundai Staria.',
    'book.step1.t': 'Zadáte trasu a termín',
    'book.step1.d': 'Uvediete miesto vyzdvihnutia, cieľ, počet osôb a typ príležitosti.',
    'book.step2.t': 'Navrhneme cenu dohodou',
    'book.step2.d': 'Ozveme sa vám s jasnou ponukou bez skrytých poplatkov.',
    'book.step3.t': 'Pristavenie presne na adresu',
    'book.step3.d': 'Čierny Hyundai Staria 8+1 vás vyzdvihne v dohodnutom čase.',
    'contact.phoneLabel': 'Nonstop Telefón / WhatsApp',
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
    'form.type': 'Príležitosť / typ služby',
    'form.childSeat': 'Potrebujeme pripraviť detskú autosedačku ISOFIX',
    'form.note': 'Doplňujúce informácie (spiatočný odvoz, batožina, harmonogram svadby…)',
    'form.submit': 'Pripraviť dopyt (Cena dohodou)',
    'faq.title': 'Často kladené otázky',
    'faq.q1': 'Ako sa určuje cena prepravy?',
    'faq.a1': 'Cena je vždy stanovená individuálne dohodou pred jazdou podľa konkrétnej trasy, dĺžky čakania alebo nočnej pohotovosti (napr. pri svadbách) a termínu. Pred potvrdením rezervácie vždy poznáte konečnú dohodnutú sumu za celé vozidlo.',
    'faq.q2': 'Koľko osôb a batožiny odvezie čierny Hyundai Staria?',
    'faq.a2': 'Vozidlo má konfiguráciu 8 + 1 (8 pasažierov + vodič). Aj pri plnom obsadení 8 osobami pojme batožinový priestor štandardné cestovné kufre na letisko. Pri menšom počte osôb bez problémov odvezieme aj lyže, snowboardy či detské kočíky.',
    'faq.q3': 'Čo sa stane, ak má naše lietadlo pri návrate meškanie?',
    'faq.a3': 'Pri objednávke stačí uviesť číslo letu. Prílet sledujeme online a čas príchodu vodiča na letisko prispôsobíme skutočnému pristátiu lietadla.',
    'faq.q4': 'Ako prebieha odvoz na svadbe alebo rodinnej oslave?',
    'faq.a4': 'Čierny Hyundai Staria pristavíme na dohodnuté časy (obrad, fotenie, presun hostí) alebo zostáva k dispozícii ako nočný svadobný rozvoz, ktorý bezpečne rozvezie hostí po Kežmarku a okolí. Cena za svadobný režim je vždy vopred dohodou.',
    'faq.q5': 'Viete vystaviť faktúru pre firmu a pripraviť detskú autosedačku?',
    'faq.a5': 'Áno, pre firmy vystavujeme riadny účtovný doklad a detskú autosedačku s uchytením ISOFIX pripravíme na požiadanie.',
    'footer.copy': 'Prémiová súkromná preprava osôb z Kežmarku a Vysokých Tatier na letiská, svadby, oslavy a firemné podujatia po celom Slovensku a EÚ.',
    'footer.navTitle': 'Navigácia & Blog',
    'footer.airportsTitle': 'Obsluhované destinácie',
    'footer.base': 'Základňa: Kežmarok, Prešovský kraj, Slovensko',
    'dock.call': 'Služby',
    'dock.book': 'Dopyt'
  },
  en: {
    'hr.title': 'Live routes from Kežmarok',
    'hr.hint': 'tap a destination',
    'common.more': 'Learn more →',
    'a11y.skip': 'Skip to main content',
    'common.dohodou': 'By agreement',
    'common.priceByAgreement': 'Pricing: By agreement',
    'topbar.avail': '24/7 Reservations · Based in Kežmarok & High Tatras',
    'topbar.pricing': 'PRICE BY AGREEMENT',
    'brand.sub': 'Executive Transfer · 8+1',
    'nav.services': 'Services',
    'nav.vehicle': 'Hyundai Staria',
    'nav.routes': 'Routes',
    'nav.planner': 'Departure Planner',
    'nav.blog': 'Blog',
    'nav.faq': 'FAQ',
    'nav.book': 'Request a Quote',
    'hero.eyebrow': 'Private Chauffeur Kežmarok · High Tatras · EU Airports',
    'hero.titleMain': 'Executive passenger transport in an obsidian-black',
    'hero.lead': 'Dependable door-to-door transfers from Kežmarok and the High Tatras to international airports, weddings, celebrations, corporate events, and mountain resorts. Private 8-passenger van with tailored pricing by agreement.',
    'hero.ctaPrimary': 'Request a Tailored Quote',
    'hero.ctaSecondary': 'Flight Departure Planner',
    'hero.captionTitle': 'Obsidian Black · 8 passengers + driver',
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
    'services.s2.d': 'Our spotless obsidian-black Hyundai Staria looks distinguished at historic chateaus, churches, and hotels. Ideal for bridal parties and safe late-night guest shuttles around Kežmarok.',
    'services.s2.b1': 'Immaculately detailed black metallic finish',
    'services.s2.b2': 'Custom all-night hourly standby schedules',
    'services.s2.b3': 'Up to 8 guests traveling comfortably together',
    'services.s2.cta': 'Arrange Wedding or Event',
    'services.s1.t': 'Airport Transfers (SK & EU)',
    'services.s1.d': 'Direct private rides from Kežmarok to Poprad-Tatry, Košice, Kraków, Vienna, Bratislava, and Budapest airports with live flight tracking.',
    'services.s3.t': 'Corporate & Hotel VIP Transport',
    'services.s3.d': 'Discreet, punctual transfers for executives, partners, conferences, and Tatra retreats. Company invoicing available.',
    'services.s4.t': 'High Tatras, Ski & Private Tours',
    'services.s4.d': 'Spacious transfers to Tatranská Lomnica, Štrbské Pleso, Starý Smokovec, Bachledka, Pieniny, or Zakopane — skis and strollers welcome.',
    'vehicle.kicker': 'Fleet · Flagship Vehicle',
    'vehicle.desc': 'Aerodynamic black metallic silhouette, dark tinted privacy windows, and generous cabin comfort for 8 passengers + driver.',
    'vehicle.photoCap': 'Climate-controlled cabin with dual power sliding doors',
    'am.acTitle': '3-Zone Climate Control',
    'am.acDesc': 'Dedicated overhead vents for every seating row',
    'am.usbTitle': 'USB Charging in Every Row',
    'am.usbDesc': 'Keep phones and tablets powered throughout the ride',
    'am.glassTitle': 'Dark Tinted Windows',
    'am.glassDesc': 'Discreet privacy for VIP guests and families',
    'am.safeTitle': 'ISOFIX & Active Safety',
    'am.safeDesc': 'Child seat prepared upon request',
    'cabin.kicker': 'Interactive Blueprint',
    'cabin.title': '8 + 1 Seating Configuration',
    'cabin.modeFull': '8 + 1 Full Capacity',
    'cabin.modeSki': '6 + 1 XXL Cargo / Skis',
    'cabin.modeVip': '4 + 1 Wedding & VIP',
    'cabin.statPax': 'Seating',
    'cabin.statBags': 'Luggage',
    'cabin.statBest': 'Best for',
    'routes.kicker': 'Connections from Kežmarok',
    'routes.title': 'Most frequent routes & occasions',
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
    'std.c1.t': 'Real-Time Flight Monitoring',
    'std.c1.d': 'We track arrivals across Poprad, Košice, Kraków, Vienna, and Budapest airports and adjust pickup timing automatically.',
    'std.c2.t': 'Fair Price Agreed Upfront',
    'std.c2.d': 'No running taximeter in traffic and no surprise surcharges. You approve the agreed total before booking.',
    'std.c3.t': 'Immaculate Black Presentation',
    'std.c3.d': 'Our black Hyundai Staria is detailed inside and out before every trip — ready for weddings and executive guests.',
    'std.c4.t': 'Experienced Local Chauffeur',
    'std.c4.d': 'Thorough knowledge of Kežmarok, High Tatras mountain passes, and EU airport corridors.',
    'blog.kicker': 'Magazine & Travel Guides',
    'blog.title': 'Practical guides for travel from Kežmarok & Tatras',
    'blog.sub': 'Read practical advice on planning Kraków or Vienna airport departures, organizing wedding guest shuttles, and group day trips.',
    'blog.allBtn': 'View all blog articles (4) →',
    'book.kicker': 'Dispatch & Quote Request',
    'book.title': 'Request a tailored price quote',
    'book.sub': 'Share your date, route, and passenger count — we will reply promptly with an agreed fixed price and vehicle confirmation.',
    'book.step1.t': 'Submit your route & date',
    'book.step1.d': 'Tell us pickup address, destination, group size, and occasion.',
    'book.step2.t': 'Receive tailored quote by agreement',
    'book.step2.d': 'We propose a clear total price with zero hidden extras.',
    'book.step3.t': 'Punctual doorstep pickup',
    'book.step3.d': 'Your black Hyundai Staria 8+1 arrives right on schedule.',
    'contact.phoneLabel': '24/7 Phone / WhatsApp',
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
    'form.type': 'Occasion / service type',
    'form.childSeat': 'Please include an ISOFIX child seat',
    'form.note': 'Additional details (return transfer, luggage, wedding schedule…)',
    'form.submit': 'Prepare Quote Request (Price by agreement)',
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'How is the transport price determined?',
    'faq.a1': 'Every trip is priced individually by agreement in advance according to the exact route, standby or night shuttle schedule, and date. You always know and approve the agreed total for the entire vehicle upfront.',
    'faq.q2': 'How many passengers and suitcases fit in the black Hyundai Staria?',
    'faq.a2': 'Up to 8 passengers plus driver (8+1), with a full rear luggage bay for airport suitcases, skis, snowboards, or strollers.',
    'faq.q3': 'What happens if our return flight is delayed?',
    'faq.a3': 'Include your flight number when booking. We track arrivals online and adjust pickup timing to match actual landing.',
    'faq.q4': 'How does wedding or celebration shuttle service work?',
    'faq.a4': 'We provide ceremony transfers or all-night standby shuttles taking guests safely home around Kežmarok, priced fairly by agreement.',
    'faq.q5': 'Do you offer company invoices and ISOFIX child seats?',
    'faq.a5': 'Yes, company invoices are issued on request and ISOFIX child seats are prepared upon request.',
    'footer.copy': 'Executive private passenger transport from Kežmarok and the High Tatras for airports, weddings, celebrations, and corporate travel across Slovakia & the EU.',
    'footer.navTitle': 'Navigation & Blog',
    'footer.airportsTitle': 'Served Destinations',
    'footer.base': 'Base: Kežmarok, Slovakia',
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
      if (restoreFocus) menuToggle.focus();
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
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
    window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); }, { passive: true });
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
      document.querySelectorAll('.dc-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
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
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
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
    const serviceKind = document.getElementById('fServiceKind').value;
    const extraDetail = document.getElementById('fFlight').value.trim();
    const childSeatIsofix = document.getElementById('fChildSeat').checked;
    const rawNote = document.getElementById('fNote').value.trim();
    const combinedNotes = [extraDetail, rawNote].filter(Boolean).join(' · ');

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
          notes: combinedNotes
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ticket) serverTicket = data.ticket;
      }
    } catch {
      // Static GitHub Pages / OpenBot Site mode — generate client-side ticket seamlessly
    }

    const serviceNamesSk = {
      airport: 'Letiskový transfer',
      wedding_event: 'Svadba / rodinná oslava',
      corporate_vip: 'Firemná / VIP preprava',
      tatras_trip: 'Výlet / Vysoké Tatry'
    };

    const summary = serverTicket || [
      'DOPYT PREPRAVY — STARIA KEŽMAROK (8+1)',
      `Meno: ${customerName}`,
      `Telefón: ${phone}`,
      `Trasa: ${pickupLocation} → ${destination}`,
      `Termín vyzdvihnutia: ${pickupDateTimeIso.replace('T', ' ')}`,
      `Počet pasažierov: ${passengers} / 8 (čierny Hyundai Staria 8+1)`,
      `Služba: ${serviceNamesSk[serviceKind] || serviceKind}`,
      `Detská sedačka ISOFIX: ${childSeatIsofix ? 'Áno' : 'Nie'}`,
      'Cena prepravy: Dohodou (prosím o cenovú ponuku)',
      combinedNotes ? `Poznámka: ${combinedNotes}` : ''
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
  });

  applyLanguage(currentLang);
});
