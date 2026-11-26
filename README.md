# statatlas-usa

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/q190970079/statatlas-usa/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/q190970079/statatlas-usa/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

StatAtlas USA — The United States in Numbers. Population, economy and every state: the headline figures for America in one place, drawn from the Census Bureau, the BEA, the BLS, the CDC and the Treasury. Fully offline, hand-rolled SVG charts, hash-routed pages for overview, population, economy, a searchable and sortable states explorer, a detail page per state, and a sources and method page.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=k2f0jehz&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>

## What is inside

- `app/` — the site itself: `index.html`, `style.css`, `data.js` (every figure, with source and year), `charts.js` (hand-rolled SVG charts), `views.js` (page renderers), `main.js` (hash router). No libraries, no network loads.
- `main.ts` — the entry runner: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` (Node 22, standard library only).
- `screenshots/` — four screenshots of the site running: overview, economy, states explorer, and a phone-size overview.
- `shots.json` — which views the screenshots were taken of.

## Figures

Reference year 2024 unless stated: population 341.8 million (Census Bureau estimate, July 1, 2025), GDP $29.30 trillion (BEA, 2024), GDP per capita $85,810 (BEA, 2024), real GDP growth 2.8% (BEA, 2024), median household income $81,604 (Census Bureau, ACS 2024), unemployment 4.0% and CPI inflation 2.9% (BLS, 2024). All 50 states plus the District of Columbia, with 2024 GDP, 2025 population and 2024 GDP per capita for each. See `#/sources` in the site for the full methodology.
