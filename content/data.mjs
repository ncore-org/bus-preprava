// Single source of truth for contact data, navigation and long-form content.
// Edit here, then run `npm run build` (or just push: CI builds on every commit).

export const SITE = {
  brand: 'STARIA KEŽMAROK',
  tagline: 'Executive Transfer · 8+1',
  origin: 'https://ncore-org.github.io',
  basePath: '/bus-preprava',
  phoneDisplay: '',
  phoneRaw: '',
  email: '',
  updated: '2026-12-27',
};

export const SERVICES = [
  {
    slug: 'letiskove-transfery',
    kind: 'airport',
    navLabel: 'Letiskové transfery',
    title: 'Letiskové transfery z Kežmarku | STARIA KEŽMAROK',
    description: 'Súkromný letiskový transfer z Kežmarku na letiská Poprad, Košice, Krakov, Budapešť, Bratislava a Viedeň v čiernom Hyundai Staria 8+1. Cena dohodou.',
    kicker: 'Služba · Letiská SR & EÚ',
    h1: 'Letiskový transfer z Kežmarku, <em class="editorial-accent">od dverí k terminálu</em>',
    lead: 'Nemusíte riešiť parkovanie, prestupy ani nočné šoférovanie po návrate. Čierny Hyundai Staria pre 8 osôb vás vyzdvihne na dohodnutej adrese a odvezie k odletovej hale.',
    image: 'hero',
    imageAlt: 'Čierny Hyundai Staria pod Vysokými Tatrami',
    facts: [['Letiská v dosahu', '6'], ['Kapacita', '8 + 1'], ['Cena', 'Dohodou'], ['Dostupnosť', 'Podľa dohody']],
    features: [
      ['Dohoda o vyzdvihnutí', 'Pri návrate uveďte číslo letu a potvrďte čas vyzdvihnutia podľa aktuálnych informácií od dopravcu.'],
      ['Pristavenie na adresu', 'Vodič príde pred váš dom, hotel alebo penzión v Kežmarku, Tatrách či okolí a pomôže s batožinou.'],
      ['Jedna skupina v jednom vozidle', 'Vozidlo má osem miest pre cestujúcich a jedno miesto vodiča. Batožinu plánujeme podľa počtu osôb a rozmerov kufrov.'],
      ['Spiatočné aj jednosmerné jazdy', 'Odvoz pred odletom, vyzdvihnutie po pristátí alebo obe jazdy v jednom balíku.'],
      ['Firemný doklad', 'Ak potrebujete doklad pre firmu, uveďte to v dopyte; formu potvrdíme pred rezerváciou.'],
      ['Detská sedačka', 'Ak potrebujete detskú sedačku, uveďte vek dieťaťa a požiadavku v dopyte; dostupnosť potvrdíme pred cestou.'],
    ],
    steps: [
      ['Pošlete dopyt', 'Dátum, letisko, čas letu, počet osôb a batožiny. Stačí 1 minúta vo formulári.'],
      ['Dohodneme cenu', 'Navrhneme cenu dohodou za celé vozidlo. Žiadny taxameter, žiadne skryté príplatky.'],
      ['Vypočítame čas odchodu', 'Z času letu a vzdialenosti určíme, kedy presne vyraziť. Pomôže vám plánovač na hlavnej stránke.'],
      ['Odvezieme vás k terminálu', 'Pristavenie na adresu, nakladanie batožiny a pokojná jazda bez stresu z premávky.'],
    ],
    checklist: [
      'Číslo letu a aktuálny čas príletu pri spiatočnej ceste',
      'Počet kufrov a športovej batožiny (lyže, golfové tašky)',
      'Prípadné deti, ktoré potrebujú sedačku alebo podsedák',
      'Kontakt na osobu, ktorá bude na mieste vyzdvihnutia',
    ],
    routes: ['poprad', 'kosice', 'krakov', 'budapest', 'bratislava', 'vieden'],
    articles: ['letiskovy-transfer-kezmarok-krakov-vieden-kosice', 'zimna-cesta-na-letisko-z-kezmarku'],
    faq: [
      ['Ako vyberiete čas odchodu?', 'Z času letu odpočítame odporúčanú rezervu na letisku (podľa typu letu), pridáme čas jazdy a bezpečnostnú rezervu na premávku a hranice. Konečný čas vždy odsúhlasíme s vami.'],
      ['Čo ak má lietadlo meškanie?', 'Pošlite aktuálny čas príletu a potvrďte si čas vyzdvihnutia s dopravcom.'],
      ['Môžem ísť s veľkou batožinou?', 'Priestor závisí od počtu cestujúcich a rozmerov batožiny. Uveďte kufre, lyže či kočík v dopyte.'],
    ],
  },
  {
    slug: 'svadby-oslavy',
    kind: 'wedding_event',
    navLabel: 'Svadby & oslavy',
    title: 'Svadobná preprava a rozvoz hostí | Kežmarok a Tatry | STARIA KEŽMAROK',
    description: 'Svadobný odvoz, presun hostí medzi obradom a hostinou a nočný rozvoz domov. Čierny Hyundai Staria 8+1 s vodičom, individuálna pohotovosť, cena dohodou.',
    kicker: 'Služba · Svadby, krstiny, jubileá',
    h1: 'Svadby a oslavy bez <em class="editorial-accent">starostí o dopravu</em>',
    lead: 'Reprezentatívny čierny Hyundai Staria pre mladomanželov, rodinu a hostí. Od obradu a fotenia až po bezpečný rozvoz po polnoci. Nikto z rodiny sa nemusí obetovať ako šofér.',
    image: 'occasions',
    imageAlt: 'Čierny Hyundai Staria pristavený pred kaštieľom',
    facts: [['Hostí naraz', '8'], ['Pohotovosť', 'Podľa plánu'], ['Cena', 'Dohodou'], ['Rozvoz', 'Aj nadránom']],
    features: [
      ['Pristavenie ako na fotkách', 'Vozidlo pripravené na fotenie. Čierna metalíza sa pri kostole, kaštieli aj hoteli hodí do každého záberu.'],
      ['Pohotovosť počas celej noci', 'Dohodneme hodinový alebo celonočný režim. Vozidlo je k dispozícii presne vtedy, keď ho potrebujete.'],
      ['Rozvoz hostí v niekoľkých vlnách', 'Prvá vlna s deťmi a staršími hosťami, hlavná vlna po polnoci. Plán nastavíme spolu.'],
      ['Nástup hostí podľa plánu', 'Uveďte miesta vyzdvihnutia a časy presunov, aby sa dala pripraviť vhodná zostava jázd.'],
      ['Svadobné štandardy', 'Vopred dohodnutý harmonogram, kontaktná osoba a záložný plán pre meškanie obradu.'],
      ['Aj menšie oslavy', 'Krstiny, výročia, stužkové aj firemné večierky. Cena vždy dohodou podľa trasy a času.'],
    ],
    steps: [
      ['Pošlite harmonogram', 'Čas obradu, miesto hostiny a odhad počtu hostí. Stačí hrubý plán, doladíme spolu.'],
      ['Dohodneme cenu a režim', 'Pevný presun alebo pohotovosť na hodiny. Cenu odsúhlasíme vopred za celé vozidlo.'],
      ['Potvrdíme vozidlo a vodiča', 'Termín si rezervujeme výhradne pre vás. Pošleme kontakt na vodiča v deň akcie.'],
      ['Svadba prebehne bez zmätku', 'Presuny podľa plánu, bezpečný nočný rozvoz a pokoj pre rodinu.'],
    ],
    checklist: [
      'Presné adresy: ubytovanie, kostol alebo radnica, sála',
      'Predpokladaný koniec hostiny a počet hostí vo vlnách',
      'Mená a telefóny kontaktných osôb na mieste',
      'Špeciálne priania: dekorácia, stužka, fotenie pri aute',
    ],
    routes: ['svadba', 'tatry', 'strbske'],
    articles: ['svadobny-rozvoz-hosti-kezmarok-tatry', 'cestovanie-s-detmi-autosedacka-isofix'],
    faq: [
      ['Môžeme auto ozdobiť?', 'Áno, jednoduchú dekoráciu dohodneme vopred. Dôležité je, aby nepoškodila lak a nebránila výhľadu vodiča.'],
      ['Ako sa určuje cena?', 'Vždy dohodou podľa trasy, časov a dĺžky pohotovosti. Konečnú sumu za celé vozidlo poznáte pred potvrdením.'],
      ['Čo ak obrad mešká?', 'Vopred si dohodneme rezervu a kontakt na koordinátora, takže vodič sa prispôsobí aktuálnemu stavu.'],
    ],
  },
  {
    slug: 'firemna-preprava',
    kind: 'corporate_vip',
    navLabel: 'Firemná preprava',
    title: 'Firemná a VIP preprava osôb | Tatry, Kežmarok | STARIA KEŽMAROK',
    description: 'Preprava obchodných partnerov, konferencie, teambuildingy a hotelové transfery v čiernom Hyundai Staria 8+1. Cena dohodou.',
    kicker: 'Služba · Firmy a hotely',
    h1: 'Firemná a VIP preprava, <em class="editorial-accent">diskrétna a dochvíľna</em>',
    lead: 'Súkromný transfer pre obchodných partnerov, tím na konferenciu alebo hostí hotela v Tatrách. Jedno vozidlo pre 8 osôb a harmonogram dohodnutý pred cestou.',
    image: 'interior',
    imageAlt: 'Interiér čierneho Hyundai Staria s miestami pre osem cestujúcich a vodiča',
    facts: [['Kapacita', '8 + 1'], ['Doklady', 'Faktúra'], ['Cena', 'Dohodou'], ['Dochvíľnosť', 'Priorita']],
    features: [
      ['Firemný doklad', 'Požiadavku na doklad pre firmu uveďte v dopyte; jeho formu potvrdíme pred rezerváciou.'],
      ['Diskrétnosť', 'Súkromná jazda len pre vašu skupinu. Rozhovory v aute zostávajú v aute.'],
      ['Teambuildingy a konferencie', 'Zvoz účastníkov z letiska či hotela, presuny medzi programom a ubytovaním.'],
      ['Pravidelné trasy', 'Opakované jazdy pre stálych klientov dohodneme v režime rámcovej dohody.'],
      ['Jasný harmonogram', 'Vopred si zosúlaďte adresy, časy presunov a počet cestujúcich.'],
      ['Hotely a penzióny', 'Partnerský transfer pre hostí. Dohodneme spoluprácu na pravidelné odvozy.'],
    ],
    steps: [
      ['Zadajte požiadavku', 'Trasa, termín, počet osôb a prípadná požiadavka na firemný doklad. Pre opakované jazdy uveďte frekvenciu.'],
      ['Dostanete cenu dohodou', 'Jasná cena za vozidlo bez skrytých príplatkov, prípadne rámcová dohoda.'],
      ['Potvrdenie a kontakt na vodiča', 'Pred jazdou dostanete potvrdenie s kontaktom a časom pristavenia.'],
      ['Jazda a doklad', 'Prípadnú požiadavku na firemný doklad potvrďte pri objednávke.'],
    ],
    checklist: [
      'Ak treba firemný doklad: názov firmy a údaje na jeho vystavenie',
      'Zoznam cestujúcich a kontakt na koordinátora',
      'Harmonogram: kedy, odkiaľ, kam a s akým čakaním',
      'Požiadavky na batožinu a technické vybavenie',
    ],
    routes: ['poprad', 'kosice', 'tatry', 'bratislava'],
    articles: ['firemna-preprava-konferencie-teambuilding-tatry', 'skupinova-preprava-8-plus-1-vyhody-hyundai-staria'],
    faq: [
      ['Viete vystaviť firemný doklad?', 'Požiadavku uveďte v dopyte; dostupnosť a formu dokladu potvrdíme pred rezerváciou.'],
      ['Dá sa dohodnúť pravidelná preprava?', 'Áno. Pri opakovaných jazdách dohodneme rámcové podmienky a prioritné termíny.'],
      ['Viete prepraviť celý tím?', 'Vozidlo má konfiguráciu 8 + 1, teda 8 pasažierov a vodiča. Pre väčšie skupiny vieme naplánovať viac jázd po sebe.'],
    ],
  },
  {
    slug: 'vylety-tatry',
    kind: 'tatras_trip',
    navLabel: 'Výlety & Tatry',
    title: 'Výlety a odvoz v Tatrách | Lyžovačky, Zakopane, Pieniny | STARIA KEŽMAROK',
    description: 'Odvoz do Tatranskej Lomnice, Štrbského Plesa, Bachledky, Pienin a Zakopaného. Lyže, kočík alebo väčšiu batožinu uveďte v dopyte. Hyundai Staria 8+1, cena dohodou.',
    kicker: 'Služba · Tatry, Pieniny, Zakopane',
    h1: 'Tatry, lyžovačky a výlety <em class="editorial-accent">bez hľadania parkovania</em>',
    lead: 'Vyložíme vás pri lanovke, začiatku túry alebo termáloch a po dohode sa pre vás vrátime. Ideálne pre rodiny a partie do 8 osôb.',
    image: 'hero',
    imageAlt: 'Čierny Hyundai Staria s Vysokými Tatrami v pozadí',
    facts: [['Lomnica', '20 min'], ['Štrbské Pleso', '40 min'], ['Zakopane', '1 h 10'], ['Cena', 'Dohodou']],
    features: [
      ['Lyže a snowboardy', 'Vezmeme lyžiarsku výbavu vrátane detskej. Pri menšej skupine ostáva viac miesta v batožinovom priestore.'],
      ['Odvoz aj návrat', 'Dohodnuté vyzdvihnutie po lyžovačke alebo túre, bez čakania na autobus a bez starostí o šoférovanie po lyžovačke.'],
      ['Rodiny s deťmi', 'Detské sedačky a kočíky na požiadanie, jazda bez zbytočných zastávok.'],
      ['Celodenné výlety', 'Pieniny, Bachledova dolina, Zakopane a termály. Plán dňa doladíme podľa počasia.'],
      ['Miestny vodič', 'Znalosť horských ciest aj zimných podmienok na Spiši a v Tatrách.'],
      ['Skupiny priateľov', 'Jedno auto na 8 ľudí. Spoločná cesta, spoločný zážitok.'],
    ],
    steps: [
      ['Vyberte cieľ', 'Lomnica, Smokovec, Štrbské Pleso, Bachledka, Pieniny alebo Zakopane.'],
      ['Dohodneme cenu', 'Podľa trasy, času čakania a spiatočnej jazdy. Vždy dohodou vopred.'],
      ['Vyraziť môžete', 'Pristavíme sa k vášmu ubytovaniu v dohodnutom čase.'],
      ['Návrat po dohode', 'Dohodnuté miesto a čas vyzdvihnutia po výlete.'],
    ],
    checklist: [
      'Počet osôb a vek detí (sedačky, kočíky)',
      'Lyžiarska alebo turistická výbava',
      'Predpokladaný čas návratu',
      'Alternatíva pri zlom počasí',
    ],
    routes: ['tatry', 'strbske', 'zakopane'],
    articles: ['vylety-z-kezmarku-vysoke-tatry-pieniny-zakopane', 'zakopane-a-krakov-z-kezmarku-cez-hranicu'],
    faq: [
      ['Viete odviezť lyže pre celú partiu?', 'Pri plnej obsadenosti obmedzuje miesto tvar výbavy. Napíšte nám počet osôb a lyží, spolu to naplánujeme.'],
      ['Počíta sa čakanie?', 'Áno. Pri celodennom výlete dohodneme jednu cenu za celé vozidlo vrátane čakania.'],
      ['Je možný výlet do Poľska?', 'Áno, Zakopane aj poľské termály sú bežnou trasou. Vezmite si občiansky preukaz alebo pas.'],
    ],
  },
];

// Practical, conservative notes for each destination page.
export const ROUTE_NOTES = {
  poprad: {
    headline: 'Najkratší transfer z Kežmarku, ideálny pre ranné aj večerné lety',
    notes: [
      'Letisko je malé a odbavenie býva rýchle, napriek tomu odporúčame rezervu minimálne 2 hodiny pred odletom.',
      'Dostupnosť letov je sezónna. Aktuálne spoje si overte u prevádzkovateľa letiska alebo leteckej spoločnosti.',
      'Vhodné aj ako zvoz hostí svadby alebo konferencie, ktorí prilietajú do regiónu.',
    ],
  },
  tatry: {
    headline: 'Tatranská Lomnica a Starý Smokovec bez parkovania a stresu',
    notes: [
      'V sezóne býva parkovanie pri lanovkách a v centre stredísk plné a spoplatnené, transfer vás vyloží blízko cieľa.',
      'Pri zimných výletoch dohodneme čas vyzdvihnutia podľa skončenia lyžovania.',
      'Vhodné pre rodiny s deťmi, lyžiarov aj turistov so športovou batožinou.',
    ],
  },
  strbske: {
    headline: 'Štrbské Pleso a okolie: bezpečný odvoz v každom ročnom období',
    notes: [
      'V zime počítajte s dlhším časom jazdy pri snehu. Čas odchodu nastavíme s rezervou.',
      'Pri nepriaznivom počasí môže dôjsť k obmedzeniam na cestách. Vtedy sa dohodneme na úprave plánu.',
      'Ideálne na celodenné túry aj lyžovačky bez vlastného šoférovania.',
    ],
  },
  zakopane: {
    headline: 'Zakopane z Kežmarku: poľské Tatry a termály bez volantu',
    notes: [
      'Slovensko aj Poľsko sú v Schengene, no cestujte s platným občianskym preukazom alebo pasom. Dočasné kontroly sa môžu objaviť.',
      'V Zakopanom býva cez víkendy a sviatky veľká premávka, odporúčame vyraziť skôr.',
      'Termálne kúpele a promenáda Krupówki sú obľúbeným cieľom rodín aj partií.',
    ],
  },
  kosice: {
    headline: 'Letisko Košice: pohodlný transfer s dostatkom času',
    notes: [
      'Trasa vedie cez Prešov. V špičke a pri stavebných uzávierach počítame s rezervou navyše.',
      'Pri návrate uveďte číslo letu a potvrďte si čas vyzdvihnutia podľa aktuálneho príletu.',
      'Vhodné pre rodiny s kuframi a väčšie skupiny, ktoré by inak išli dvoma autami.',
    ],
  },
  krakov: {
    headline: 'Letisko Krakov Balice: cez Zakopane a Podhale, bez parkovného',
    notes: [
      'Trasa vedie cez hranicu pri Lysej Poľane a poľskú cestu cez Podhale. Víkendy a sviatky bývajú preplnené.',
      'Cestujte s platným občianskym preukazom alebo pasom, aj keď sú hranice v Schengene otvorené.',
      'Pri ranných odletoch odporúčame odchod počas noci s dostatočnou rezervou.',
    ],
  },
  budapest: {
    headline: 'Letisko Budapešť (BUD): diaľkový transfer pre celú skupinu',
    notes: [
      'Dlhá trasa, preto počítame s prestávkou a vyššou rezervou pred odletom.',
      'Na maďarských diaľniciach platí elektronická diaľničná známka. Spôsob zohľadnenia v cene dohodneme vopred.',
      'Hodí sa pre skupiny, ktoré cestujú spolu a nechcú riešiť dlhodobé parkovanie.',
    ],
  },
  bratislava: {
    headline: 'Letisko Bratislava (BTS): diaľničný transfer bez prestupov',
    notes: [
      'Trasa vedie takmer celá po diaľnici D1. V piatok a nedeľu popoludní počítame s kolónami pri veľkých mestách.',
      'Diaľničná známka v SR je elektronická. Spôsob jej zohľadnenia v cene dohodneme vopred.',
      'Vhodné aj pre obchodné cesty, kde potrebujete prísť dochvíľne a oddýchnutí.',
    ],
  },
  vieden: {
    headline: 'Letisko Viedeň Schwechat (VIE): prémiový diaľkový transfer',
    notes: [
      'Najdlhšia z našich letiskových trás. Počítame s prestávkou, vyššou rezervou a dostatočným časom na odbavenie.',
      'V Rakúsku platí diaľničná známka. Spôsob zohľadnenia v cene dohodneme vopred.',
      'Skvelé pre skupiny a rodiny, pre ktoré je dlhodobé parkovanie vo Viedni zbytočný náklad.',
    ],
  },
};

export const ARTICLES = [
  { slug: 'letiskovy-transfer-kezmarok-krakov-vieden-kosice', category: 'airports', date: '2026-12-20', read: 5, featured: true },
  { slug: 'svadobny-rozvoz-hosti-kezmarok-tatry', category: 'weddings', date: '2026-12-18', read: 4 },
  { slug: 'skupinova-preprava-8-plus-1-vyhody-hyundai-staria', category: 'fleet', date: '2026-12-16', read: 4 },
  { slug: 'vylety-z-kezmarku-vysoke-tatry-pieniny-zakopane', category: 'trips', date: '2026-12-14', read: 5 },
  { slug: 'zimna-cesta-na-letisko-z-kezmarku', category: 'airports', date: '2026-12-26', read: 4 },
  { slug: 'cestovanie-s-detmi-autosedacka-isofix', category: 'family', date: '2026-12-24', read: 4 },
  { slug: 'firemna-preprava-konferencie-teambuilding-tatry', category: 'business', date: '2026-12-22', read: 4 },
  { slug: 'zakopane-a-krakov-z-kezmarku-cez-hranicu', category: 'trips', date: '2026-12-27', read: 4 },
];

export const CATEGORY_LABELS = {
  airports: 'Letiská',
  weddings: 'Svadby & oslavy',
  fleet: 'Hyundai Staria',
  trips: 'Výlety & Tatry',
  family: 'Rodiny s deťmi',
  business: 'Firmy',
};

// Metadata for the four hand-written articles is parsed from content/blog/*.meta.json;
// the new articles below are authored here.
export const NEW_ARTICLE_META = {
  'zimna-cesta-na-letisko-z-kezmarku': {
    title: 'Zimná cesta na letisko z Kežmarku: ako nezmeškať let | STARIA KEŽMAROK',
    description: 'Praktické tipy na zimný odvoz z Kežmarku na letiská: rezerva času, počasie v horách, odmrazovanie a batožina. Cena dohodou.',
    h1: 'Zimná cesta na letisko z Kežmarku: ako nezmeškať let ani v snehu',
    lead: 'Sneh, poľadovica a horské cesty nevadia, ak s nimi počítate. Tu je krátky sprievodca, ako si naplánovať odvoz na letisko v zime.',
    image: 'hero',
    caption: 'Pri zimných cestách počítame s väčšou rezervou, aby ste na letisko prišli v pokoji',
  },
  'cestovanie-s-detmi-autosedacka-isofix': {
    title: 'Cestovanie s deťmi: autosedačka, ISOFIX a pohodlie | STARIA KEŽMAROK',
    description: 'Čo potrebujete vedieť o detských autosedačkách pri súkromnom transfere: pravidlá v SR, ISOFIX, kočíky a tipy na dlhé cesty s deťmi.',
    h1: 'Cestovanie s deťmi: autosedačky, ISOFIX a ako zvládnuť dlhú cestu',
    lead: 'Rodinná cesta na letisko alebo na svadbu je oveľa pokojnejšia, keď sú deti dobre zabezpečené. Zhrnuli sme, čo treba vedieť.',
    image: 'interior',
    caption: 'Pri plánovaní rodinnej cesty uveďte počet cestujúcich a rozmery batožiny',
  },
  'firemna-preprava-konferencie-teambuilding-tatry': {
    title: 'Firemná preprava: konferencie, hostia a teambuilding v Tatrách | STARIA KEŽMAROK',
    description: 'Ako zorganizovať dopravu pre firemných hostí, konferencie a teambuildingy v Tatrách: harmonogram, fakturácia a dochvíľnosť. Cena dohodou.',
    h1: 'Firemná preprava: ako zorganizovať dopravu pre konferenciu alebo teambuilding v Tatrách',
    lead: 'Dobrá doprava je neviditeľná: hostia dorazia včas, odpočinutí a bez improvizácie. Tu je osvedčený postup pre firemné akcie.',
    image: 'interior',
    caption: 'Interiér vozidla Hyundai Staria s miestami pre osem cestujúcich a vodiča',
  },
  'zakopane-a-krakov-z-kezmarku-cez-hranicu': {
    title: 'Zakopane a Krakov z Kežmarku: cez hranicu bez stresu | STARIA KEŽMAROK',
    description: 'Doklady, premávka na Podhale, najlepší čas na odchod a tipy na výlety v Poľsku. Odvoz z Kežmarku do Zakopaného a Krakova. Cena dohodou.',
    h1: 'Zakopane a Krakov z Kežmarku: cez hranicu bez stresu',
    lead: 'Poľsko je od Kežmarku na dosah. Pomôžeme vám pripraviť doklady, zvoliť čas odchodu a vyhnúť sa najväčším kolónam.',
    image: 'hero',
    caption: 'Z Kežmarku do Zakopaného je to len krátka jazda cez Tatry a Podhale',
  },
};
