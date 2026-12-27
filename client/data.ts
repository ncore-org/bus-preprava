export type Lang = 'sk' | 'en';
export type RouteCategory = 'airport' | 'tatry' | 'event';
export type PhotoKey = 'hero' | 'interior' | 'occasions';

export interface SiteContactConfig {
  readonly phoneDisplay: string;
  readonly phoneRaw: string;
  readonly email: string;
}

export interface RouteDefinition {
  readonly key: string;
  readonly cat: RouteCategory;
  readonly code: string;
  readonly shortSk: string;
  readonly shortEn: string;
  readonly sk: string;
  readonly skSub: string;
  readonly en: string;
  readonly enSub: string;
  readonly km: number;
  readonly driveMin: number;
  readonly safetyMin: number;
  readonly timeLabel: string;
  readonly timeLabelEn: string;
  readonly mapX: number;
  readonly mapY: number;
  readonly pathD: string;
  readonly highways: readonly string[];
  readonly borderNoteSk: string;
  readonly borderNoteEn: string;
  readonly countryLabel: 'SK' | 'PL' | 'AT' | 'HU';
  readonly profile: readonly number[];
}

export interface PhotoHotspot {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly tagSk: string;
  readonly tagEn: string;
  readonly titleSk: string;
  readonly titleEn: string;
  readonly descSk: string;
  readonly descEn: string;
}

export interface SearchEntry {
  readonly kind: 'route' | 'service' | 'tool' | 'blog';
  readonly titleSk: string;
  readonly titleEn: string;
  readonly metaSk: string;
  readonly metaEn: string;
  readonly href: string;
  readonly action?: 'theme';
  readonly keywords: string;
}

export const SITE_CONFIG: SiteContactConfig = {
  phoneDisplay: '',
  phoneRaw: '',
  email: '',
};

/** Center node (Kežmarok, 49.13°N, 20.43°E) in the 880x460 Central European SVG map. */
export const MAP_ORIGIN = { x: 560, y: 188, label: 'Kežmarok' } as const;

export const ROUTES: readonly RouteDefinition[] = [
  {
    key: 'poprad',
    cat: 'airport',
    code: 'TAT',
    shortSk: 'Poprad',
    shortEn: 'Poprad',
    sk: 'Letisko Poprad-Tatry (TAT)',
    skSub: 'Priamy letiskový transfer od dverí k terminálu',
    en: 'Poprad-Tatry Airport (TAT)',
    enSub: 'Direct door-to-terminal airport transfer',
    km: 18,
    driveMin: 22,
    safetyMin: 15,
    timeLabel: '22 min',
    timeLabelEn: '22 min',
    mapX: 492,
    mapY: 228,
    pathD: 'M560 188 Q528 210 492 228',
    highways: ['I/66'],
    borderNoteSk: 'Vnútroštátna trasa, rýchle odbavenie',
    borderNoteEn: 'Domestic route, quick terminal drop-off',
    countryLabel: 'SK',
    profile: [25, 30, 34, 32, 36, 33, 30],
  },
  {
    key: 'tatry',
    cat: 'tatry',
    code: 'TATRY',
    shortSk: 'Vysoké Tatry',
    shortEn: 'High Tatras',
    sk: 'Tatranská Lomnica / Starý Smokovec',
    skSub: 'Hotely, lanovky, turistika a lyžiarske strediská',
    en: 'Tatranská Lomnica / Starý Smokovec',
    enSub: 'Hotels, cable cars, hiking & ski resorts',
    km: 16,
    driveMin: 20,
    safetyMin: 10,
    timeLabel: '20 min',
    timeLabelEn: '20 min',
    mapX: 506,
    mapY: 162,
    pathD: 'M560 188 Q536 172 506 162',
    highways: ['II/542', 'II/537'],
    borderNoteSk: 'Horská trasa bez starostí s parkovaním',
    borderNoteEn: 'Alpine route with door-to-trailhead drop-off',
    countryLabel: 'SK',
    profile: [20, 36, 52, 68, 78, 84, 88],
  },
  {
    key: 'strbske',
    cat: 'tatry',
    code: 'STRB',
    shortSk: 'Štrbské Pleso',
    shortEn: 'Štrbské Pleso',
    sk: 'Štrbské Pleso (Vysoké Tatry)',
    skSub: 'Celoročný súkromný odvoz pre rodiny a skupiny',
    en: 'Štrbské Pleso (High Tatras)',
    enSub: 'Private year-round alpine resort transfer',
    km: 34,
    driveMin: 40,
    safetyMin: 15,
    timeLabel: '40 min',
    timeLabelEn: '40 min',
    mapX: 432,
    mapY: 196,
    pathD: 'M560 188 Q496 170 432 196',
    highways: ['Cesta slobody II/537'],
    borderNoteSk: 'V zime odporúčame časovú rezervu na sneh',
    borderNoteEn: 'Winter snow buffer recommended',
    countryLabel: 'SK',
    profile: [22, 42, 60, 74, 86, 94, 100],
  },
  {
    key: 'zakopane',
    cat: 'tatry',
    code: 'PL',
    shortSk: 'Zakopane',
    shortEn: 'Zakopane',
    sk: 'Zakopane / Białka Tatrzańska (PL)',
    skSub: 'Termálne kúpele, trhy a skupinové výlety',
    en: 'Zakopane / Białka Tatrzańska (PL)',
    enSub: 'Thermal spas & group day trips',
    km: 58,
    driveMin: 70,
    safetyMin: 20,
    timeLabel: '1 h 10 min',
    timeLabelEn: '1 h 10 min',
    mapX: 492,
    mapY: 112,
    pathD: 'M560 188 C538 152 518 130 492 112',
    highways: ['I/66', 'Lysá Poľana'],
    borderNoteSk: 'Hranica SK/PL · vezmite si doklad totožnosti',
    borderNoteEn: 'SK/PL border · bring valid ID or passport',
    countryLabel: 'PL',
    profile: [24, 48, 72, 62, 54, 44, 40],
  },
  {
    key: 'kosice',
    cat: 'airport',
    code: 'KSC',
    shortSk: 'Košice',
    shortEn: 'Košice',
    sk: 'Letisko Košice (KSC)',
    skSub: 'Čas vyzdvihnutia po dohode podľa príletu',
    en: 'Košice International Airport (KSC)',
    enSub: 'Agreed pickup time based on arrival details',
    km: 135,
    driveMin: 100,
    safetyMin: 25,
    timeLabel: '1 h 40 min',
    timeLabelEn: '1 h 40 min',
    mapX: 734,
    mapY: 258,
    pathD: 'M560 188 C628 206 678 232 734 258',
    highways: ['D1', 'Prešov'],
    borderNoteSk: 'Vnútroštátna diaľnica, e-známka SK',
    borderNoteEn: 'Domestic motorway corridor, SK vignette',
    countryLabel: 'SK',
    profile: [44, 62, 58, 36, 30, 22, 18],
  },
  {
    key: 'krakov',
    cat: 'airport',
    code: 'KRK',
    shortSk: 'Krakov',
    shortEn: 'Kraków',
    sk: 'Letisko Krakov Balice (KRK)',
    skSub: 'Priamy transfer na medzinárodné letisko v južnom Poľsku',
    en: 'Kraków John Paul II Airport (KRK)',
    enSub: 'Direct transfer to an international airport in southern Poland',
    km: 175,
    driveMin: 165,
    safetyMin: 35,
    timeLabel: '2 h 45 min',
    timeLabelEn: '2 h 45 min',
    mapX: 468,
    mapY: 54,
    pathD: 'M560 188 C524 134 494 98 468 54',
    highways: ['I/66', 'DK47 Podhale', 'S7'],
    borderNoteSk: 'SK/PL hranica · rezerva na Podhale v cene času',
    borderNoteEn: 'SK/PL border · Podhale traffic buffer included',
    countryLabel: 'PL',
    profile: [48, 66, 72, 52, 34, 24, 20],
  },
  {
    key: 'budapest',
    cat: 'airport',
    code: 'BUD',
    shortSk: 'Budapešť',
    shortEn: 'Budapest',
    sk: 'Letisko Budapešť Ferenc Liszt (BUD)',
    skSub: 'Diaľničná preprava pre až 8 cestujúcich s batožinou',
    en: 'Budapest Ferenc Liszt Airport (BUD)',
    enSub: 'Long-distance executive transfer up to 8 pax',
    km: 290,
    driveMin: 225,
    safetyMin: 40,
    timeLabel: '3 h 45 min',
    timeLabelEn: '3 h 45 min',
    mapX: 526,
    mapY: 398,
    pathD: 'M560 188 C590 264 568 332 526 398',
    highways: ['D1', 'R4', 'M30', 'M3'],
    borderNoteSk: 'SK/HU diaľnice · e-známky dohodneme vopred',
    borderNoteEn: 'SK/HU motorways · vignette terms agreed upfront',
    countryLabel: 'HU',
    profile: [50, 44, 34, 26, 20, 16, 14],
  },
  {
    key: 'bratislava',
    cat: 'airport',
    code: 'BTS',
    shortSk: 'Bratislava',
    shortEn: 'Bratislava',
    sk: 'Letisko Bratislava (BTS)',
    skSub: 'Súkromná jazda po diaľnici bez prestupov',
    en: 'Bratislava Airport (BTS)',
    enSub: 'Direct private motorway transfer',
    km: 345,
    driveMin: 230,
    safetyMin: 40,
    timeLabel: '3 h 50 min',
    timeLabelEn: '3 h 50 min',
    mapX: 226,
    mapY: 332,
    pathD: 'M560 188 C432 238 334 274 226 332',
    highways: ['D1', 'Žilina', 'Trenčín'],
    borderNoteSk: 'Priama diaľnica D1 · prestávka podľa potreby',
    borderNoteEn: 'Direct D1 motorway · comfort stop on request',
    countryLabel: 'SK',
    profile: [52, 60, 48, 34, 24, 18, 14],
  },
  {
    key: 'vieden',
    cat: 'airport',
    code: 'VIE',
    shortSk: 'Viedeň',
    shortEn: 'Vienna',
    sk: 'Letisko Viedeň Schwechat (VIE)',
    skSub: 'Prvotriedny diaľkový transfer priamo pred odletovú halu',
    en: 'Vienna International Airport (VIE)',
    enSub: 'Executive departure-hall drop-off & pickup',
    km: 410,
    driveMin: 270,
    safetyMin: 45,
    timeLabel: '4 h 30 min',
    timeLabelEn: '4 h 30 min',
    mapX: 112,
    mapY: 320,
    pathD: 'M560 188 C416 218 258 268 112 320',
    highways: ['D1', 'D4', 'A4 AT'],
    borderNoteSk: 'SK/AT koridor · pri ranných letoch odchod večer vopred',
    borderNoteEn: 'SK/AT corridor · evening departure for early flights',
    countryLabel: 'AT',
    profile: [54, 58, 44, 30, 22, 16, 14],
  },
  {
    key: 'svadba',
    cat: 'event',
    code: 'VIP',
    shortSk: 'Svadby & oslavy',
    shortEn: 'Weddings & Events',
    sk: 'Svadby, rodinné oslavy a nočný rozvoz hostí',
    skSub: 'Čierny Hyundai Staria s vodičom a individuálnou pohotovosťou',
    en: 'Weddings, Celebrations & Night Guest Shuttle',
    enSub: 'Black Hyundai Staria with chauffeur & custom standby schedule',
    km: 60,
    driveMin: 60,
    safetyMin: 15,
    timeLabel: 'Podľa harmonogramu',
    timeLabelEn: 'Custom schedule',
    mapX: 606,
    mapY: 162,
    pathD: 'M560 188 Q585 162 606 162',
    highways: ['Spiš', 'Kežmarok', 'Tatry'],
    borderNoteSk: 'Nočné vlny rozvozu do 8 hostí na jazdu',
    borderNoteEn: 'Night shuttle waves up to 8 guests per trip',
    countryLabel: 'SK',
    profile: [30, 35, 32, 38, 34, 30, 30],
  },
];

export const PHOTO_FILES: Readonly<Record<PhotoKey, string>> = {
  hero: 'assets/staria-hero.webp',
  interior: 'assets/staria-interior.webp',
  occasions: 'assets/staria-occasions.webp',
};

export const PHOTO_CAPTIONS: Readonly<Record<PhotoKey, { readonly sk: string; readonly en: string }>> = {
  hero: {
    sk: 'Hyundai Staria čierna metalíza (8+1) pod štítmi Vysokých Tatier',
    en: 'Black metallic Hyundai Staria (8+1) beneath the High Tatras',
  },
  interior: {
    sk: 'Kabína 8+1 s pevnou strechou bez panoramatického presklenia a dekoratívnych LED',
    en: '8+1 cabin with standard solid roof without panoramic glazing or decorative LEDs',
  },
  occasions: {
    sk: 'Reprezentatívne pristavenie na svadby, rodinné oslavy a VIP podujatia',
    en: 'Executive arrival for weddings, celebrations, and VIP occasions',
  },
};

export const PHOTO_HOTSPOTS: Readonly<Record<PhotoKey, readonly PhotoHotspot[]>> = {
  hero: [
    {
      id: 'h-exterior',
      x: 56,
      y: 44,
      tagSk: '01 · Exteriér',
      tagEn: '01 · Exterior',
      titleSk: 'Čierna metalíza s reprezentatívnym profilom',
      titleEn: 'Black metallic executive silhouette',
      descSk: 'Moderná karoséria Hyundai Staria pripravená na letiskové transfery, svadby aj firemných hostí.',
      descEn: 'Modern Hyundai Staria profile ready for airport transfers, weddings, and corporate guests.',
    },
    {
      id: 'h-glass',
      x: 71,
      y: 46,
      tagSk: '02 · Diskrétnosť',
      tagEn: '02 · Privacy',
      titleSk: 'Tmavé tónované zadné okná',
      titleEn: 'Dark tinted rear passenger windows',
      descSk: 'Priestor pre 8 pasažierov s väčším súkromím počas jazdy na letisko alebo svadbu.',
      descEn: 'Space for 8 passengers with extra privacy during airport or wedding transfers.',
    },
    {
      id: 'h-base',
      x: 28,
      y: 66,
      tagSk: '03 · Základňa',
      tagEn: '03 · Base',
      titleSk: 'Výjazd priamo z Kežmarku do celej EÚ',
      titleEn: 'Direct dispatch from Kežmarok across the EU',
      descSk: 'Poprad (22 min), Košice (1 h 40), Krakov (2 h 45), Budapešť, Bratislava aj Viedeň.',
      descEn: 'Poprad (22 min), Košice (1 h 40), Kraków (2 h 45), Budapest, Bratislava, and Vienna.',
    },
  ],
  interior: [
    {
      id: 'i-roof',
      x: 52,
      y: 16,
      tagSk: '01 · Presná verzia',
      tagEn: '01 · Exact Spec',
      titleSk: 'Pevná strecha bez panorámy a bez LED',
      titleEn: 'Solid roof, no panoramic glass or LEDs',
      descSk: 'Naše vozidlo je vo verzii bez panoramatického presklenia a bez dekoratívneho LED osvetlenia stropu.',
      descEn: 'This specific vehicle comes without a panoramic glass roof and without decorative ambient LED strips.',
    },
    {
      id: 'i-seats',
      x: 45,
      y: 57,
      tagSk: '02 · Kapacita',
      tagEn: '02 · Seating',
      titleSk: '8 plnohodnotných sedadiel + vodič',
      titleEn: '8 full passenger seats + driver',
      descSk: 'Tri rady sedadiel pre spoločnú cestu celej skupiny v jednom vozidle bez potreby dvoch áut.',
      descEn: 'Three seating rows keeping your whole group together in one private vehicle.',
    },
    {
      id: 'i-doors',
      x: 78,
      y: 60,
      tagSk: '03 · Nástup',
      tagEn: '03 · Access',
      titleSk: 'Široké posuvné dvere pre pohodlný nástup',
      titleEn: 'Wide sliding doors for effortless boarding',
      descSk: 'Jednoduchý prístup pre seniorov, deti aj svadobných hostí v spoločenskom oblečení.',
      descEn: 'Easy access for families, senior guests, and wedding attire.',
    },
  ],
  occasions: [
    {
      id: 'o-wedding',
      x: 52,
      y: 48,
      tagSk: '01 · Svadby',
      tagEn: '01 · Weddings',
      titleSk: 'Elegantný odvoz mladomanželov aj hostí',
      titleEn: 'Refined transfers for couples & guests',
      descSk: 'Čierny Hyundai Staria zapadne pred kostol, kaštieľ aj horský hotel a zvládne nočné vlny rozvozu.',
      descEn: 'Blends effortlessly in front of churches, castles, and mountain hotels with night shuttle waves.',
    },
    {
      id: 'o-standby',
      x: 28,
      y: 58,
      tagSk: '02 · Harmonogram',
      tagEn: '02 · Schedule',
      titleSk: 'Pohotovosť podľa vášho plánu noci',
      titleEn: 'Standby tailored to your night schedule',
      descSk: 'Prvá vlna pre rodiny s deťmi, ďalšie vlny po polnoci. Využite kalkulačku rozvozu v plánovači.',
      descEn: 'First wave for families, later waves after midnight. Use our shuttle calculator in the planner.',
    },
    {
      id: 'o-price',
      x: 72,
      y: 64,
      tagSk: '03 · Férové podmienky',
      tagEn: '03 · Clear Terms',
      titleSk: 'Cena vždy vopred dohodou',
      titleEn: 'Pricing always agreed upfront',
      descSk: 'Žiadny taxameter ani skryté nočné príplatky. Celkovú sumu odsúhlasíme pred potvrdením termínu.',
      descEn: 'No running meter or surprise night fees. Final total is approved before confirmation.',
    },
  ],
};

export const SEARCH_INDEX: readonly SearchEntry[] = [
  { kind: 'tool', titleSk: 'Interaktívna mapa trás EÚ', titleEn: 'Interactive EU route radar', metaSk: 'Domov · #mapa-tras', metaEn: 'Home · #mapa-tras', href: 'index.html#mapa-tras', keywords: 'mapa radar trasy eu koridor' },
  { kind: 'tool', titleSk: 'Konfigurátor kabíny 8+1', titleEn: '8+1 Cabin configurator', metaSk: 'Klikacie sedadlá a batožina', metaEn: 'Interactive seats & luggage', href: 'vozidlo/', keywords: 'vozidlo kabina sedadla batozina lyze staria strecha' },
  { kind: 'tool', titleSk: 'Plánovač odletu & svadobného rozvozu', titleEn: 'Flight & wedding shuttle planner', metaSk: 'Časová os + .ics kalendár', metaEn: 'Timeline + .ics calendar', href: 'planovac/', keywords: 'planovac odlet cas letisko svadba rozvoz ics kalendar' },
  { kind: 'tool', titleSk: 'Formulár nezáväzného dopytu', titleEn: 'Quote inquiry form', metaSk: 'Cena dohodou · export .txt/.ics', metaEn: 'Price by agreement · .txt/.ics', href: 'index.html#rezervacia', keywords: 'dopyt rezervacia cena dohodou kontakt formular' },
  { kind: 'tool', titleSk: 'Prepnúť farebný režim (Tmavý / Svetlý)', titleEn: 'Toggle color theme (Dark / Light)', metaSk: 'Vzhľad rozhrania', metaEn: 'Interface appearance', href: '#', action: 'theme', keywords: 'tema dark light tmavy svetly rezim' },
  ...SERVICES_INDEX(),
  ...ROUTES.filter((r) => r.key !== 'svadba').map((r) => ({
    kind: 'route' as const,
    titleSk: r.sk,
    titleEn: r.en,
    metaSk: `${r.km} km · ${r.timeLabel} · Dohodou`,
    metaEn: `${r.km} km · ${r.timeLabelEn} · By agreement`,
    href: `trasy/${r.key}/`,
    keywords: `${r.code} ${r.shortSk} ${r.shortEn} ${r.highways.join(' ')} trasa letisko`.toLowerCase(),
  })),
  { kind: 'blog', titleSk: 'Odvoz z Kežmarku na letiská Krakov, Košice, Viedeň, Budapešť', titleEn: 'Kežmarok airport transfers guide', metaSk: 'Blog · 5 min čítania', metaEn: 'Blog · 5 min read', href: 'blog/letiskovy-transfer-kezmarok-krakov-vieden-kosice/', keywords: 'blog letisko krakov vieden kosice budapest' },
  { kind: 'blog', titleSk: 'Svadobná preprava bez chaosu a nočný rozvoz hostí', titleEn: 'Wedding shuttle planning guide', metaSk: 'Blog · 4 min čítania', metaEn: 'Blog · 4 min read', href: 'blog/svadobny-rozvoz-hosti-kezmarok-tatry/', keywords: 'blog svadba rozvoz hosti nocny' },
  { kind: 'blog', titleSk: 'Skupinová preprava 8+1: čo zvážiť pred cestou', titleEn: 'Group transport 8+1 planning guide', metaSk: 'Blog · 4 min čítania', metaEn: 'Blog · 4 min read', href: 'blog/skupinova-preprava-8-plus-1-vyhody-hyundai-staria/', keywords: 'blog staria 8+1 skupina batozina' },
  { kind: 'blog', titleSk: '5 celodenných výletov z Kežmarku (Tatry, Pieniny, Zakopane)', titleEn: '5 full-day trips from Kežmarok', metaSk: 'Blog · 5 min čítania', metaEn: 'Blog · 5 min read', href: 'blog/vylety-z-kezmarku-vysoke-tatry-pieniny-zakopane/', keywords: 'blog vylety tatry pieniny zakopane bachledka' },
  { kind: 'blog', titleSk: 'Zimná cesta na letisko z Kežmarku', titleEn: 'Winter airport drive from Kežmarok', metaSk: 'Blog · 4 min čítania', metaEn: 'Blog · 4 min read', href: 'blog/zimna-cesta-na-letisko-z-kezmarku/', keywords: 'blog zima sneh letisko rezerva' },
  { kind: 'blog', titleSk: 'Cestovanie s deťmi: autosedačky a ISOFIX', titleEn: 'Travelling with children & ISOFIX', metaSk: 'Blog · 4 min čítania', metaEn: 'Blog · 4 min read', href: 'blog/cestovanie-s-detmi-autosedacka-isofix/', keywords: 'blog deti isofix autosedacka kocik' },
  { kind: 'blog', titleSk: 'Firemná preprava: konferencie a teambuilding v Tatrách', titleEn: 'Corporate transport & conferences', metaSk: 'Blog · 4 min čítania', metaEn: 'Blog · 4 min read', href: 'blog/firemna-preprava-konferencie-teambuilding-tatry/', keywords: 'blog firma konferencia teambuilding hotel' },
  { kind: 'blog', titleSk: 'Zakopane a Krakov cez hranicu bez stresu', titleEn: 'Zakopane & Kraków border guide', metaSk: 'Blog · 4 min čítania', metaEn: 'Blog · 4 min read', href: 'blog/zakopane-a-krakov-z-kezmarku-cez-hranicu/', keywords: 'blog polsko hranica zakopane krakov podhale' },
];

function SERVICES_INDEX(): SearchEntry[] {
  return [
    { kind: 'service', titleSk: 'Letiskové transfery (SR & EÚ)', titleEn: 'Airport Transfers (SK & EU)', metaSk: 'Služba · 6 letísk', metaEn: 'Service · 6 airports', href: 'sluzby/letiskove-transfery/', keywords: 'sluzba letisko transfer odvoz' },
    { kind: 'service', titleSk: 'Svadby a oslavy · nočný rozvoz', titleEn: 'Weddings & Celebrations', metaSk: 'Služba · Cena dohodou', metaEn: 'Service · Price by agreement', href: 'sluzby/svadby-oslavy/', keywords: 'sluzba svadba oslava rozvoz hosti' },
    { kind: 'service', titleSk: 'Firemná a hotelová VIP preprava', titleEn: 'Corporate & Hotel VIP Transport', metaSk: 'Služba · Na mieru', metaEn: 'Service · Tailored', href: 'sluzby/firemna-preprava/', keywords: 'sluzba firma vip hotel konferencia' },
    { kind: 'service', titleSk: 'Tatry, lyžovačky a rodinné výlety', titleEn: 'High Tatras, Ski & Day Trips', metaSk: 'Služba · Tatry & PL', metaEn: 'Service · Tatras & PL', href: 'sluzby/vylety-tatry/', keywords: 'sluzba tatry lyzovacka vylety zakopane' },
  ];
}

export function getRootPrefix(): string {
  const ds = document.documentElement.dataset['root'];
  if (typeof ds === 'string') return ds;
  return '';
}

export function resolveSitePath(relativePath: string): string {
  if (relativePath === '#' || /^(https?:|tel:|mailto:|#)/.test(relativePath)) {
    return relativePath;
  }
  return `${getRootPrefix()}${relativePath}`;
}
