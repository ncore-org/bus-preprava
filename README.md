# STARIA KEŽMAROK — Enterprise Full-Stack Web & Preprava Osôb (Hyundai Staria 8+1)

Kompletná enterprise full-stack webová aplikácia pre súkromnú prepravu osôb z Kežmarku a Vysokých Tatier vozidlom **Hyundai Staria** v čiernej metalíze (**8 + 1 miest na sedenie**). Všetky cenové kalkulácie sú nastavené individuálne **Dohodou**.

## Živé nasadenie
- **Okamžitý živý web (OpenBot Hosting):** https://staria-kezmarok-preprava-osob-premiova-sukromna-9zrfp9k2jc.openbot.site
- **GitHub Pages adresa:** https://ncore-org.github.io/bus-preprava/ *(publikuje sa z vetvy `gh-pages`)*

## Architektúra repozitára (Enterprise Full-Stack)
```text
bus-preprava/
├── .github/workflows/pages.yml   # CI testy (Node 22) + kontrolný statický build
├── Dockerfile                    # Produkčný Node 22 Alpine kontajner s HEALTHCHECK
├── docker-compose.yml            # Jednoduché produkčné spustenie s perzistentným úložiskom
├── package.json                  # Full-stack skripty (start, dev, test, typecheck)
├── tsconfig.json                 # Striktná TypeScript konfigurácia (strict, exactOptionalPropertyTypes)
├── server/                       # Full-stack TypeScript REST API + statický server
│   ├── index.ts                  # HTTP server (/api/health, /api/routes, /api/departure-plan, /api/inquiries, /api/blog)
│   ├── domain/catalog.ts         # Doménový katalóg trás, vozidla (8+1) a článkov (ceny: Dohodou)
│   ├── schemas/inquiry.schema.ts # Diskriminované únie a hraničná validácia dopytov
│   ├── services/dispatch.service.ts # Výpočet času odchodu z Kežmarku na letiská + tvorba dopytového lístka
│   ├── services/logger.ts        # Štruktúrovaná JSON telemetria s korelačným X-Request-Id
│   ├── store/inquiry.store.ts    # Perzistentné JSONL úložisko prijatých dopytov
│   └── __tests__/dispatch.test.ts# Jednotkové testy doménovej logiky a validácie
├── index.html                    # Hlavná stránka, interaktívny plán obsadenia, plánovač a dopyt
├── styles.css                    # Základné štýly komponentov
├── theme.css                     # Svetlý horský/editoriálny vizuál s tmavým dispečerským panelom
├── motion.css                    # Rešpektuje nastavenie zníženého pohybu
├── motion.js                     # Jemné odhalenie sekcií, trasa a interakcie
├── app.js                        # SK/EN preklad, plánovače, dopyt a voliteľné REST API
├── assets/                       # Optimalizované WebP fotomoduly čierneho Hyundai Staria
├── blog/                         # Podadresár s odborným magazínom a SEO článkami
│   ├── index.html
│   ├── letiskovy-transfer-kezmarok-krakov-vieden-kosice.html
│   ├── svadobny-rozvoz-hosti-kezmarok-tatry.html
│   ├── skupinova-preprava-8-plus-1-vyhody-hyundai-staria.html
│   └── vylety-z-kezmarku-vysoke-tatry-pieniny-zakopane.html
├── manifest.webmanifest          # PWA manifest
└── robots.txt                    # SEO pravidlá + odkaz na vygenerovaný sitemap
```

## Lokálne spustenie (Full-Stack Node 22 / Docker)
```bash
# Spustenie jednotkových testov
npm test

# Spustenie full-stack API + web servera na http://localhost:3000
npm start

# Alebo cez Docker Compose
docker compose up --build -d
```

## Konfigurácia kontaktov
Na úvodnej stránke nastavte skutočný telefón, WhatsApp a e-mail v `app.js` v objekte `SITE_CONFIG`. Stránky generované buildom preberajú kontakty z `content/data.mjs` v objekte `SITE`. Pri nenastavených kontaktoch sa nezobrazujú nefunkčné odkazy na ukážkové údaje.
