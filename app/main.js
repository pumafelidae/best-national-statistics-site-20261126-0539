// NusaData router and controls. Hash routes, one page per topic; every
// control on a page works: chart Grafik/Tabel toggles, the PDB series
// switch, province search and column sorting. Charts redraw on resize.
//
//   #/            Beranda
//   #/ekonomi     Ekonomi
//   #/penduduk    Penduduk
//   #/kerja       Ketenagakerjaan
//   #/sosial      Sosial
//   #/provinsi    Provinsi
//   #/metodologi  Metodologi & Sumber
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { META, SERIES } from './data.js';
import {
  home,
  economy,
  population,
  labour,
  social,
  provinces,
  methods,
  missing,
  DRAW,
} from './views.js';
import { lineChart, barChart } from './charts.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

const ROUTES = {
  '': { title: `${META.siteName} — ${META.tagline}`, view: home },
  '/ekonomi': { title: `Ekonomi | ${META.siteName}`, view: economy },
  '/penduduk': { title: `Penduduk | ${META.siteName}`, view: population },
  '/kerja': { title: `Ketenagakerjaan | ${META.siteName}`, view: labour },
  '/sosial': { title: `Sosial | ${META.siteName}`, view: social },
  '/provinsi': { title: `Provinsi | ${META.siteName}`, view: provinces },
  '/metodologi': { title: `Metodologi & Sumber | ${META.siteName}`, view: methods },
};

let gdpSeries = 'growth';
let provSort = { key: null, dir: 1 };

function drawGdp() {
  const canvas = document.getElementById('chart-gdp');
  if (!canvas) return;
  if (gdpSeries === 'growth') {
    lineChart(canvas, SERIES.gdpGrowth.years, SERIES.gdpGrowth.values, {
      formatValue: (v) => `${String(v).replace('.', ',')}%`,
      formatTick: (v) => `${v}%`,
    });
  } else {
    barChart(canvas, SERIES.gdpNominal.years.map(String), SERIES.gdpNominal.values, {
      formatValue: (v) => v.toLocaleString('id-ID'),
      formatTick: (v) => `${v}`,
    });
  }
}

async function drawAll() {
  const jobs = [];
  for (const canvas of document.querySelectorAll('canvas.chart')) {
    const fn = DRAW[canvas.id];
    if (fn) jobs.push(fn(canvas));
  }
  drawGdp();
  await Promise.all(jobs);
}

function setActiveNav(path) {
  for (const a of nav.querySelectorAll('a')) {
    const href = a.getAttribute('href');
    const p = href === '#/' ? '' : href.slice(1);
    a.classList.toggle('active', p === path);
    if (p === path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

function currentPath() {
  const m = location.hash.match(/^#(\/[^?]*)/);
  const p = m ? m[1] : '';
  return p === '/' ? '' : p;
}

async function render() {
  window.__shotReady = false;
  const path = currentPath();
  const route = ROUTES[path];
  document.title = route ? route.title : `Tidak ditemukan | ${META.siteName}`;
  app.innerHTML = route ? route.view() : missing();
  setActiveNav(path);
  wireControls();
  await drawAll();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  // Grafik / Tabel toggles inside every chart box.
  for (const box of document.querySelectorAll('.chartbox')) {
    const canvas = box.querySelector('canvas.chart');
    const table = box.querySelector('.chart-table');
    if (!canvas || !table) continue;
    for (const btn of box.querySelectorAll('[data-view]')) {
      btn.addEventListener('click', () => {
        for (const b of box.querySelectorAll('[data-view]')) b.classList.toggle('on', b === btn);
        const showTable = btn.dataset.view === 'table';
        canvas.hidden = showTable;
        table.hidden = !showTable;
      });
    }
  }
  // PDB series switch (growth % vs nominal Rp T).
  const gdpBox = document.querySelector('[data-chart="gdp"]');
  if (gdpBox) {
    const table = document.getElementById('table-gdp');
    for (const btn of gdpBox.querySelectorAll('[data-series]')) {
      btn.addEventListener('click', () => {
        for (const b of gdpBox.querySelectorAll('[data-series]'))
          b.classList.toggle('on', b === btn);
        gdpSeries = btn.dataset.series;
        const s = gdpSeries === 'growth' ? SERIES.gdpGrowth : SERIES.gdpNominal;
        table.innerHTML = `<table class="mini"><thead><tr><th>Tahun</th><th>Nilai (${s.unit})</th></tr></thead><tbody>${s.years
          .map((y, i) => `<tr><td>${y}</td><td>${String(s.values[i]).replace('.', ',')}</td></tr>`)
          .join('')}</tbody></table>`;
        const src = gdpBox.querySelector('.src');
        if (src) src.textContent = `Sumber: ${s.source}`;
        const note = gdpBox.querySelector('.note');
        if (note) note.textContent = s.note;
        drawGdp();
      });
    }
  }
  wireProvinces();
}

function wireProvinces() {
  const input = document.getElementById('prov-search');
  const table = document.getElementById('prov-table');
  if (!input || !table) return;
  const tbody = table.querySelector('tbody');
  const count = document.getElementById('prov-count');
  const empty = document.getElementById('prov-empty');
  const original = [...tbody.querySelectorAll('tr')];

  function apply() {
    const q = input.value.trim().toLowerCase();
    let rows = original.filter((tr) => tr.dataset.name.includes(q));
    if (provSort.key) {
      const get = (tr) => {
        if (provSort.key === 'name') return tr.dataset.name;
        const raw = tr.querySelector(`[data-${provSort.key}]`).dataset[provSort.key];
        return raw === '' ? null : Number(raw);
      };
      rows = [...rows].sort((a, b) => {
        const va = get(a);
        const vb = get(b);
        if (va === '' || va === null) return 1;
        if (vb === '' || vb === null) return -1;
        return (va < vb ? -1 : va > vb ? 1 : 0) * provSort.dir;
      });
    }
    tbody.replaceChildren(...rows);
    count.textContent = `${rows.length} provinsi`;
    empty.hidden = rows.length > 0;
  }
  input.addEventListener('input', apply);
  for (const btn of table.querySelectorAll('[data-sort]')) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (provSort.key === key) provSort.dir *= -1;
      else provSort = { key, dir: 1 };
      for (const b of table.querySelectorAll('[data-sort]'))
        b.textContent = b.textContent.replace(/ [↑↓↕]+$/, '') + (b === btn ? (provSort.dir === 1 ? ' ↑' : ' ↓') : ' ↕');
      apply();
    });
  }
}

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.__shotReady) drawAll();
  }, 150);
});

window.addEventListener('hashchange', render);
render();
