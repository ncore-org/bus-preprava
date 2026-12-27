# STARIA KEŽMAROK — Enterprise Full-Stack Web & Preprava Osôb (Hyundai Staria 8+1)

Kompletná enterprise full-stack webová aplikácia pre súkromnú prepravu osôb z Kežmarku a Vysokých Tatier vozidlom **Hyundai Staria** v čiernej metalíze (**8 + 1 miest na sedenie**, klasická pevná strecha bez panoramatického presklenia a bez dekoratívnych LED pásov). Všetky cenové ponuky sú stanovené individuálne **Dohodou**.

## Živé nasadenie
- **GitHub Pages (primárna živá adresa):** https://ncore-org.github.io/bus-preprava/ *(publikuje sa z vetvy `gh-pages`)*

## Architektúra repozitára (v4 Enterprise)
```text
bus-preprava/
├── .github/workflows/pages.yml   # CI: npm ci, typecheck (server + client), build 25 stránok, npm test
├── Dockerfile                    # Dvojfázový Node 22 Alpine build s HEALTHCHECK
├── docker-compose.yml            # Produkčné spustenie s perzistentným úložiskom
├── package.json                  # Full-stack & bundling skripty (build, start, dev, test, typecheck)
├── tsconfig.json                 # Striktná TypeScript konfigurácia pre server/
├── tsconfig.client.json          # Striktná TypeScript konfigurácia pre client/
├── scripts/build.mjs             # esbuild bundler (client/main.ts -> app.js) + generátor 25 stránok
├── client/                       # Modulárny striktne typovaný frontend + animačný engine
│   ├── main.ts                   # Vstupný bod (prepojenie modulov naprieč domovom aj podstránkami)
│   ├── data.ts                   # Trasy, súradnice mapy EÚ, hotspoty vozidla, index pre ⌘K
│   ├── i18n.ts                   # Kompletný SK / EN slovník
│   ├── theme.ts                  # Prepínač tém Obsidian Atelier (dark) / Alpine Daylight (light)
│   ├── utils.ts                  # Čisté doménové výpočty a export .ics / .txt
│   ├── motion-engine.ts          # GSAP 3.15 + ScrollTrigger + Flip + Lenis smooth scroll
│   ├── hero-showcase.ts          # Interaktívne fotky, pulzujúce hotspot piny a lightbox
│   ├── map-radar.ts              # Stredoeurópsky SVG radar koridorov (880×460) z Kežmarku
│   ├── cabin-lab.ts              # Klikací konfigurátor sedadiel P1–P8 a batožiny / lyží / kočíka
│   ├── planner-engine.ts         # Dvojrežimový plánovač odletu (.ics) + svadobného rozvozu
│   ├── routes-explorer.ts        # Filter, vyhľadávanie a GSAP Flip prepínač kariet / tabuľky
│   ├── command-palette.ts        # Rýchle hľadanie ⌘K / Ctrl+K
│   └── booking-pass.ts           # Formulár dopytu, prefill z URL a karta dopytu (.txt/.ics/tlač)
├── server/                       # Full-stack TypeScript REST API + statický server
│   ├── index.ts                  # /api/health, /api/routes, /api/departure-plan, /api/wedding-plan, /api/inquiries, /api/blog
│   ├── domain/catalog.ts         # Doménový katalóg trás a vozidla (ceny: Dohodou)
│   ├── schemas/inquiry.schema.ts # Diskriminované únie a validácia dopytov
│   ├── services/dispatch.service.ts # Plánovač odletu, svadobných vĺn a tvorba dopytovej karty
│   ├── services/logger.ts        # Štruktúrovaná JSON telemetria s X-Request-Id
│   ├── store/inquiry.store.ts    # Perzistentné JSONL úložisko
│   └── __tests__/dispatch.test.ts# Jednotkové a build-invariant testy (8/8)
├── index.html                    # Hlavná stránka (v4 štruktúra bez legacy theme.css / motion.js)
├── styles.css                    # Jednotný dvojtémový dizajn systém + @media print štýly
├── motion.css                    # GPU animácie, radar pulzy, ticker a prefers-reduced-motion
├── content/                      # Jediný zdroj pravdy pre služby, trasy a 8 článkov blogu
├── assets/                       # Optimalizované WebP fotografie čierneho Hyundai Staria
├── manifest.webmanifest          # PWA manifest
└── robots.txt                    # SEO pravidlá + odkaz na sitemap (25 URL)
```

## Lokálne spustenie a kontrola
```bash
# Inštalácia závislostí
npm ci

# Build (esbuild bundle + generovanie 25 statických stránok do _site)
BUILD_OUT=_site npm run build

# Typová kontrola servera aj klienta
npm run typecheck

# Jednotkové a invariant testy
npm test

# Spustenie full-stack API + web servera na http://localhost:3000
npm start

# Alebo cez Docker Compose
docker compose up --build -d
```

## Konfigurácia kontaktov
Reálny telefón, WhatsApp a e-mail sa nastavujú v `client/data.ts` (`SITE_CONFIG`) a v `content/data.mjs` (`SITE`). Pri nenastavených údajoch web nezobrazuje ukážkové čísla ani nefunkčné odkazy; namiesto toho pripraví kartu dopytu na skopírovanie, stiahnutie `.txt`, uloženie do kalendára `.ics` alebo tlač.
