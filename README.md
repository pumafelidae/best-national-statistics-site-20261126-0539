# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/pumafelidae/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/pumafelidae/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaData — Portal Statistik Indonesia. A national statistics site for Indonesia
that runs offline in a web browser, on a desktop and on a phone, from its own
files. No build step, no network requests, no account: open `app/index.html`
and the country's key figures are there, with real data, and every control
does what it says.

Built for the make.fun bounty
[best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## What it does

Seven pages, each reached from the header navigation (which scrolls
horizontally on a phone):

- **Beranda** — six headline indicators (population, nominal GDP, growth,
  inflation, unemployment, poverty), a GDP-growth chart, the latest releases,
  and topic cards.
- **Ekonomi** — GDP with a real series switch (growth % vs nominal Rp
  trillion), December inflation, merchandise trade, and the top export
  commodities.
- **Penduduk** — population, the five most populous provinces with a chart and
  table, life expectancy, literacy, and internet use.
- **Kerja** — open unemployment by survey, average wages, and the 2025
  provincial minimum-wage range.
- **Sosial** — the poverty series, HDI, Gini ratio, life expectancy,
  literacy, and internet use.
- **Provinsi** — a searchable, sortable table of the five most populous
  provinces with population and GRDP share, plus the five largest provincial
  economies.
- **Metodologi** — the surveys behind every figure (Susenas, Sakernas, SUPAS),
  a source table for each indicator, and definitions.

Every chart has a working Grafik/Tabel toggle showing the same numbers as a
table. Every figure carries its source and year.

## Why trust the numbers

- **Real figures only.** Population 284.44 million (mid-2025), GDP Rp22,139
  trillion (2024), growth 5.03% (2024), inflation 2.86% y-on-y (Oct 2025),
  unemployment 4.85% (Aug 2025), poverty 8.47% (Mar 2025) — all from BPS
  press releases and publications, plus the World Bank for GDP in US dollars.
- **Researched, not recalled.** The figures were verified against primary
  sources with Parallel web research on 28 Nov 2026 before a single line of
  the site was written; the time series (GDP growth, nominal GDP, December
  inflation, poverty, unemployment, 2020–2025) were checked figure by figure.
- **No fabrication.** Where BPS publishes no figure (e.g. a September 2023
  national poverty rate), the site says so instead of inventing one.
- **Small first load.** The whole site is six small source files
  (`index.html`, `style.css`, `main.js`, `data.js`, `views.js`, `charts.js`
  plus a tiny `format.js`); charts are hand-drawn canvas, no framework.

NusaData is an independent portal presenting official figures. It is not the
official BPS website.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
