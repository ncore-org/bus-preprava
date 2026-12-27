export type RouteCategory = "airport" | "tatry" | "event";

export interface RouteItem {
  readonly key: string;
  readonly category: RouteCategory;
  readonly titleSk: string;
  readonly subtitleSk: string;
  readonly titleEn: string;
  readonly subtitleEn: string;
  readonly distanceKm: number;
  readonly driveMinutes: number;
  readonly safetyBufferMinutes: number;
  readonly pricingLabelSk: "Dohodou";
  readonly pricingLabelEn: "By agreement";
}

export interface BlogArticleMeta {
  readonly slug: string;
  readonly category: "airports" | "weddings" | "fleet" | "trips";
  readonly categoryLabelSk: string;
  readonly titleSk: string;
  readonly excerptSk: string;
  readonly readingMinutes: number;
  readonly publishedDate: string;
}

export const VEHICLE_SPEC = {
  model: "Hyundai Staria",
  colorSk: "Čierna metalíza (Obsidian Black)",
  colorEn: "Obsidian Black Metallic",
  capacityLabel: "8 + 1",
  maxPassengers: 8,
  baseCity: "Kežmarok",
  pricingPolicySk: "Cena dohodou",
  pricingPolicyEn: "Price by agreement",
} as const;

export const ROUTES_CATALOG: readonly RouteItem[] = [
  {
    key: "poprad",
    category: "airport",
    titleSk: "Letisko Poprad-Tatry (TAT)",
    subtitleSk: "Priamy letiskový transfer od dverí k terminálu",
    titleEn: "Poprad-Tatry Airport (TAT)",
    subtitleEn: "Direct door-to-terminal airport transfer",
    distanceKm: 18,
    driveMinutes: 22,
    safetyBufferMinutes: 15,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "tatry",
    category: "tatry",
    titleSk: "Tatranská Lomnica / Starý Smokovec",
    subtitleSk: "Hotely, lanovky, turistika a lyžiarske strediská",
    titleEn: "Tatranská Lomnica / Starý Smokovec",
    subtitleEn: "Hotels, cable cars, hiking & ski resorts",
    distanceKm: 16,
    driveMinutes: 20,
    safetyBufferMinutes: 10,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "strbske",
    category: "tatry",
    titleSk: "Štrbské Pleso (Vysoké Tatry)",
    subtitleSk: "Celoročný súkromný odvoz pre rodiny a skupiny",
    titleEn: "Štrbské Pleso (High Tatras)",
    subtitleEn: "Private year-round alpine resort transfer",
    distanceKm: 34,
    driveMinutes: 40,
    safetyBufferMinutes: 15,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "zakopane",
    category: "tatry",
    titleSk: "Zakopane / Białka Tatrzańska (PL)",
    subtitleSk: "Termálne kúpele, trhy a celodenné výlety",
    titleEn: "Zakopane / Białka Tatrzańska (PL)",
    subtitleEn: "Thermal spas & private group day trips",
    distanceKm: 58,
    driveMinutes: 70,
    safetyBufferMinutes: 20,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "kosice",
    category: "airport",
    titleSk: "Letisko Košice (KSC)",
    subtitleSk: "Monitoring príletu a čakanie pri meškaní letu",
    titleEn: "Košice International Airport (KSC)",
    subtitleEn: "Live flight tracking & delay buffer",
    distanceKm: 135,
    driveMinutes: 100,
    safetyBufferMinutes: 25,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "krakov",
    category: "airport",
    titleSk: "Letisko Krakov Balice (KRK)",
    subtitleSk: "Najobľúbenejšie medzinárodné letecké spojenie zo Spiša",
    titleEn: "Kraków John Paul II Airport (KRK)",
    subtitleEn: "Most popular international airport route from Spiš",
    distanceKm: 175,
    driveMinutes: 165,
    safetyBufferMinutes: 35,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "budapest",
    category: "airport",
    titleSk: "Letisko Budapešť Ferenc Liszt (BUD)",
    subtitleSk: "Diaľničný transfer pre až 8 cestujúcich s veľkou batožinou",
    titleEn: "Budapest Ferenc Liszt Airport (BUD)",
    subtitleEn: "Executive motorway transfer for up to 8 passengers",
    distanceKm: 290,
    driveMinutes: 225,
    safetyBufferMinutes: 40,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "bratislava",
    category: "airport",
    titleSk: "Letisko Bratislava (BTS)",
    subtitleSk: "Súkromná jazda po diaľnici bez prestupov",
    titleEn: "Bratislava Airport (BTS)",
    subtitleEn: "Direct private motorway transfer across Slovakia",
    distanceKm: 345,
    driveMinutes: 230,
    safetyBufferMinutes: 40,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "vieden",
    category: "airport",
    titleSk: "Letisko Viedeň Schwechat (VIE)",
    subtitleSk: "Prvotriedny diaľkový transfer priamo pred odletový terminál",
    titleEn: "Vienna International Airport (VIE)",
    subtitleEn: "First-class long-distance terminal drop-off & pickup",
    distanceKm: 410,
    driveMinutes: 270,
    safetyBufferMinutes: 45,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
  {
    key: "svadba",
    category: "event",
    titleSk: "Svadby, oslavy a nočný rozvoz hostí",
    subtitleSk: "Pristavenie čierneho Hyundai Staria s hodinovou pohotovosťou",
    titleEn: "Weddings, Celebrations & Night Guest Shuttle",
    subtitleEn: "Chauffeured black Hyundai Staria with flexible standby",
    distanceKm: 60,
    driveMinutes: 240,
    safetyBufferMinutes: 20,
    pricingLabelSk: "Dohodou",
    pricingLabelEn: "By agreement",
  },
] as const;

export const BLOG_CATALOG: readonly BlogArticleMeta[] = [
  {
    slug: "letiskovy-transfer-kezmarok-krakov-vieden-kosice",
    category: "airports",
    categoryLabelSk: "Letiskové transfery",
    titleSk: "Ako si naplánovať odvoz z Kežmarku na letiská Krakov, Košice, Viedeň a Budapešť",
    excerptSk: "Praktický prehľad reálnych jazdných časov zo Spiša, hraničných rezerv a odporúčaného odchodu z domu pred odletom.",
    readingMinutes: 5,
    publishedDate: "2026-12-27",
  },
  {
    slug: "svadobny-rozvoz-hosti-kezmarok-tatry",
    category: "weddings",
    categoryLabelSk: "Svadby & oslavy",
    titleSk: "Svadobná preprava bez chaosu: Ako zorganizovať odvoz mladomanželov a nočný rozvoz hostí",
    excerptSk: "Osvedčený harmonogram pre svadby v Kežmarku a Vysokých Tatrách — od obradu až po bezpečný rozvoz hostí nadránom.",
    readingMinutes: 4,
    publishedDate: "2026-12-27",
  },
  {
    slug: "skupinova-preprava-8-plus-1-vyhody-hyundai-staria",
    category: "fleet",
    categoryLabelSk: "Hyundai Staria 8+1",
    titleSk: "Prečo je čierny Hyundai Staria (8+1) lepšia voľba než dve osobné autá",
    excerptSk: "Porovnanie priestoru na nohy, kapacity kufrov, lyžiarskej výstroje a komfortu pri skupinovom cestovaní.",
    readingMinutes: 4,
    publishedDate: "2026-12-27",
  },
  {
    slug: "vylety-z-kezmarku-vysoke-tatry-pieniny-zakopane",
    category: "trips",
    categoryLabelSk: "Tipy na výlety",
    titleSk: "5 najkrajších celodenných výletov z Kežmarku pre rodiny a partie so súkromným vodičom",
    excerptSk: "Vysoké Tatry, Bachledka, Pieniny aj Zakopane bez hľadania parkovania a bez starostí o šoférovanie.",
    readingMinutes: 5,
    publishedDate: "2026-12-27",
  },
] as const;
