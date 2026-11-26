# arunika-indonesia-in-numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mrzaepudin40/arunika-indonesia-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mrzaepudin40/arunika-indonesia-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

ARUNIKA — Indonesia in Numbers: a national statistics site for Indonesia — population, economy, all 38 provinces, people (health, education, work) and environment — with real figures from BPS–Statistics Indonesia, the World Bank, the IMF and other public sources, every source cited on the site. Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

or open `app/index.html` through any static server. The hand-in program is
`main.ts` (Node 22, standard library only): it copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` via `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=erq9vqtn&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>

## What it is

- **Overview** — headline indicators (population 283.5M, GDP $1.40T, growth 5.03%,
  poverty 8.57%, HDI 75.02), GDP growth and population charts, largest provinces.
- **Population** — age structure, growth 2010–2024, density, urban share.
- **Economy** — tabbed views: GDP and growth, sectors, trade (exports vs imports
  2020–2024), prices, debt and reserves.
- **Provinces** — a searchable, sortable table of all 38 provinces with populations
  and shares, plus a working CSV download.
- **People** — health, education and work: life expectancy, stunting, schooling,
  unemployment, labour force, inequality.
- **Environment** — land, islands, forests, renewable energy, electrification.
- **Sources** — every figure's origin and the methods note.

Everything is static and self-contained: `app/` holds plain HTML, CSS and ES modules
with no build step and no network request at runtime. All charts are hand-built SVG
rendered from the data in `app/data.js`.

Screenshots in `screenshots/` are real renders of the site in desktop Chrome
(1280×800) and on a phone (390×844), as listed in `shots.json`.

## Data

Figures are published statistics, rounded for display, vintage November 2026.
Sources: BPS–Statistics Indonesia, World Bank (WDI), IMF (WEO), UNDP,
Bank Indonesia, Ministry of Energy and Mineral Resources, Ministry of Environment
and Forestry, APJII, Ministry of Health (SSGI). See the Sources page on the site.

## License

MIT — see `LICENSE`.
