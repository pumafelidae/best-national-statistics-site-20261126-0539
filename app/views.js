// Page renderers for NusaData. Every page is built from data.js — no page
// is empty, no control is decorative. Charts are drawn by draw() after the
// HTML lands in the DOM (see main.js).

import {
  HEADLINES,
  SERIES,
  TRADE,
  TOP_EXPORTS,
  PROVINCES,
  SOCIAL,
  LABOUR,
  RELEASES,
  META,
} from './data.js';
import { escape, fmtInt, fmtPop, fmtPct } from './format.js';

// A chart section: canvas + a real Grafik/Tabel toggle + source line.
function chartBox(id, title, sub, source, note, tableHtml) {
  return `<section class="chartbox" data-chart="${id}">
  <div class="chart-head">
    <div><h3>${escape(title)}</h3>${sub ? `<p class="muted">${escape(sub)}</p>` : ''}</div>
    <div class="seg" role="group" aria-label="Tampilan">
      <button type="button" data-view="chart" class="on">Grafik</button>
      <button type="button" data-view="table">Tabel</button>
    </div>
  </div>
  <canvas class="chart" id="chart-${id}" height="260" aria-label="${escape(title)}"></canvas>
  <div class="chart-table" hidden>${tableHtml}</div>
  <p class="src">Sumber: ${escape(source)}</p>
  ${note ? `<p class="note">${escape(note)}</p>` : ''}
</section>`;
}

function seriesTable(s) {
  const rows = s.years
    .map((y, i) => `<tr><td>${y}</td><td>${String(s.values[i]).replace('.', ',')}</td></tr>`)
    .join('');
  return `<table class="mini"><thead><tr><th>Tahun</th><th>Nilai (${escape(s.unit)})</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function srcLine(text) {
  return `<p class="src">${escape(text)}</p>`;
}

export function home() {
  const cards = HEADLINES.map(
    (h) => `<a class="kpi" href="${h.route}">
  <span class="kpi-label">${escape(h.label)} <span class="en">${escape(h.labelEn)}</span></span>
  <span class="kpi-value">${escape(h.value)}</span>
  <span class="kpi-unit">${escape(h.unit)} · ${escape(h.period)}</span>
  <span class="kpi-change">${escape(h.change)}</span>
  <span class="kpi-src">Sumber: ${escape(h.source)}</span>
</a>`,
  ).join('');
  const releases = RELEASES.map(
    (r) => `<li><a href="${r.route}"><span class="rel-date">${escape(r.date)}</span><span class="rel-title">${escape(r.title)}</span></a></li>`,
  ).join('');
  const topics = [
    ['#/ekonomi', 'Ekonomi', 'PDB, inflasi, perdagangan'],
    ['#/penduduk', 'Penduduk', 'Jumlah, provinsi, demografi'],
    ['#/kerja', 'Ketenagakerjaan', 'Pengangguran dan upah'],
    ['#/sosial', 'Sosial', 'Kemiskinan, IPM, kesenjangan'],
    ['#/provinsi', 'Provinsi', 'Bandingkan 5 provinsi terbesar'],
    ['#/metodologi', 'Metodologi', 'Sumber, definisi, survei'],
  ]
    .map(
      ([href, t, d]) =>
        `<a class="topic" href="${href}"><strong>${escape(t)}</strong><span>${escape(d)}</span></a>`,
    )
    .join('');
  return `<section class="hero">
  <p class="eyebrow">Indonesia · Data resmi BPS &amp; Bank Dunia</p>
  <h1>Statistik Indonesia,<br>terbuka untuk semua.</h1>
  <p class="lede">Angka-angka kunci tentang penduduk, ekonomi, pekerjaan, dan kehidupan
  sosial Indonesia — lengkap dengan sumber dan tahunnya, tanpa perlu tahu
  struktur internal lembaga statistik.</p>
  <p class="updated">Terakhir diperbarui: ${escape(META.updated)} · Semua angka terverifikasi dari sumber primer.</p>
</section>
<section aria-label="Indikator utama">
  <h2>Indikator utama</h2>
  <div class="kpi-grid">${cards}</div>
</section>
${chartBox('gdp-home', SERIES.gdpGrowth.title, 'PDB riil Indonesia pulih dari kontraksi 2020 dan tumbuh di atas 5% sejak 2022.', SERIES.gdpGrowth.source, SERIES.gdpGrowth.note, seriesTable(SERIES.gdpGrowth))}
<section aria-label="Rilis terbaru">
  <h2>Rilis terbaru</h2>
  <ul class="releases">${releases}</ul>
</section>
<section aria-label="Jelajahi menurut topik">
  <h2>Jelajahi menurut topik</h2>
  <div class="topic-grid">${topics}</div>
</section>
<p class="fine">${escape(META.disclaimer)}</p>`;
}

export function economy() {
  const tradeRows = TRADE.periods
    .map(
      (p) =>
        `<tr><td>${escape(p.label)}</td><td>${p.exports.toFixed(2).replace('.', ',')}</td><td>${p.imports.toFixed(2).replace('.', ',')}</td><td class="pos">+${p.balance.toFixed(2).replace('.', ',')}</td></tr>`,
    )
    .join('');
  const tradeTable = `<table class="mini"><thead><tr><th>Periode</th><th>Ekspor</th><th>Impor</th><th>Neraca</th></tr></thead><tbody>${tradeRows}</tbody></table>`;
  const expRows = TOP_EXPORTS.rows
    .map(
      (r) =>
        `<tr><td>${escape(r.code)}</td><td>${escape(r.name)}</td><td>${r.value.toFixed(2).replace('.', ',')}</td></tr>`,
    )
    .join('');
  const expTable = `<table class="mini"><thead><tr><th>Kode HS</th><th>Komoditas</th><th>Nilai (miliar US$)</th></tr></thead><tbody>${expRows}</tbody></table>`;
  return `<p class="crumb"><a href="#/">Beranda</a> / Ekonomi</p>
<h1>Ekonomi <span class="en">Economy</span></h1>
<p class="lede">PDB, pertumbuhan, inflasi, dan perdagangan luar negeri Indonesia.</p>
<div class="chips">
  <div class="chip"><span>PDB nominal 2024</span><strong>Rp22.139 T</strong><span>US$1.396,3 miliar · World Bank</span></div>
  <div class="chip"><span>Pertumbuhan Q3-2025</span><strong>5,04%</strong><span>y-on-y · BPS</span></div>
  <div class="chip"><span>Inflasi Okt 2025</span><strong>2,86%</strong><span>y-on-y · BPS</span></div>
</div>
<section class="chartbox" data-chart="gdp">
  <div class="chart-head">
    <div><h3>Produk Domestik Bruto</h3><p class="muted">Beralih antara pertumbuhan riil dan nilai nominal.</p></div>
    <div class="seg" role="group" aria-label="Seri PDB">
      <button type="button" data-series="growth" class="on">Pertumbuhan %</button>
      <button type="button" data-series="nominal">Nominal Rp T</button>
    </div>
    <div class="seg" role="group" aria-label="Tampilan">
      <button type="button" data-view="chart" class="on">Grafik</button>
      <button type="button" data-view="table">Tabel</button>
    </div>
  </div>
  <canvas class="chart" id="chart-gdp" height="260" aria-label="PDB Indonesia"></canvas>
  <div class="chart-table" id="table-gdp" hidden>${seriesTable(SERIES.gdpGrowth)}</div>
  <p class="src">Sumber: ${escape(SERIES.gdpGrowth.source)}</p>
  <p class="note">${escape(SERIES.gdpGrowth.note)}</p>
</section>
${chartBox('inflation', SERIES.inflationDec.title, 'Inflasi Desember melonjak pada 2022, lalu kembali ke kisaran 1–3%.', SERIES.inflationDec.source, SERIES.inflationDec.note, seriesTable(SERIES.inflationDec))}
${chartBox('trade', TRADE.title, 'Ekspor dan impor barang, beserta neraca perdagangan.', TRADE.source, TRADE.note, tradeTable)}
${chartBox('exports', TOP_EXPORTS.title, 'Tiga kelompok komoditas terbesar menurut nilai ekspor.', TOP_EXPORTS.source, TOP_EXPORTS.note, expTable)}
${srcLine('Angka perdagangan memakai nilai kumulatif Januari–Desember 2024 dan Januari–Oktober 2025 (periode terakhir belum setahun penuh).')}`;
}

export function population() {
  const rows = PROVINCES.rows
    .map(
      (r, i) =>
        `<tr><td>${i + 1}</td><td>${escape(r.name)}</td><td>${fmtInt(r.pop)}</td><td>${r.grdpShare === null ? '—' : `${r.grdpShare.toFixed(2).replace('.', ',')}%`}</td></tr>`,
    )
    .join('');
  const table = `<table class="mini"><thead><tr><th>#</th><th>Provinsi</th><th>Penduduk (2025)</th><th>Pangsa PDRB</th></tr></thead><tbody>${rows}</tbody></table>`;
  return `<p class="crumb"><a href="#/">Beranda</a> / Penduduk</p>
<h1>Penduduk <span class="en">Population</span></h1>
<p class="lede">Indonesia adalah negara terpadat keempat di dunia. Lebih dari separuh
penduduknya tinggal di Jawa.</p>
<div class="chips">
  <div class="chip"><span>Penduduk, pertengahan 2025</span><strong>284,44 jt</strong><span>BPS, Statistical Yearbook 2025</span></div>
  <div class="chip"><span>Penduduk, pertengahan 2024</span><strong>281,60 jt</strong><span>BPS, Statistical Yearbook 2025</span></div>
  <div class="chip"><span>Umur harapan hidup 2024</span><strong>74,15 thn</strong><span>BPS, IPM 2024</span></div>
</div>
${chartBox('provinces-pop', 'Lima provinsi terpadat, 2025 (jiwa)', 'Jawa Barat sendiri menampung sekitar 18% penduduk Indonesia.', PROVINCES.popSource, PROVINCES.note, table)}
<section>
  <h2>Provinsi terpadat</h2>
  ${table}
  ${srcLine(`Penduduk: ${PROVINCES.popSource}. Pangsa PDRB: ${PROVINCES.grdpSource}.`)}
  <p class="note">Pangsa PDRB memakai gabungan PDRB 38 provinsi sebagai penyebut, bukan PDB nasional. Banten tidak masuk lima besar PDRB.</p>
</section>
<section>
  <h2>Kehidupan sehari-hari</h2>
  <div class="fact-grid">
    <div class="fact"><strong>96,67%</strong><span>Melek huruf, penduduk 15 tahun ke atas, 2024 · BPS, Statistik Pendidikan 2024</span></div>
    <div class="fact"><strong>72,78%</strong><span>Mengakses internet, penduduk 5 tahun ke atas, 2024 · BPS, Statistik Telekomunikasi 2024</span></div>
    <div class="fact"><strong>74,15 thn</strong><span>Umur harapan hidup saat lahir, 2024 · BPS, IPM 2024</span></div>
  </div>
</section>`;
}

export function labour() {
  const augRows = SERIES.unemploymentAug.years
    .map(
      (y, i) =>
        `<tr><td>Agustus ${y}</td><td>${SERIES.unemploymentAug.values[i].toFixed(2).replace('.', ',')}%</td></tr>`,
    )
    .join('');
  const extra = `<tr><td>Februari 2025</td><td>4,76%</td></tr><tr><td>Agustus 2025</td><td>4,85%</td></tr>`;
  const table = `<table class="mini"><thead><tr><th>Periode survei</th><th>TPT (%)</th></tr></thead><tbody>${augRows}${extra}</tbody></table>`;
  const wageRows = LABOUR.wage
    .map((w) => `<tr><td>${escape(w.period)}</td><td>${escape(w.value)}</td></tr>`)
    .join('');
  return `<p class="crumb"><a href="#/">Beranda</a> / Ketenagakerjaan</p>
<h1>Ketenagakerjaan <span class="en">Labour</span></h1>
<p class="lede">Pengangguran terbuka turun dari 7,07% pada Agustus 2020 menjadi 4,85%
pada Agustus 2025.</p>
<div class="chips">
  <div class="chip"><span>Pengangguran, Agu 2025</span><strong>4,85%</strong><span>Sakernas · BPS</span></div>
  <div class="chip"><span>Pengangguran, Feb 2025</span><strong>4,76%</strong><span>Sakernas · BPS</span></div>
  <div class="chip"><span>Upah rata-rata, Agu 2025</span><strong>Rp3,33 jt/bln</strong><span>Sakernas · BPS</span></div>
</div>
${chartBox('unemployment', SERIES.unemploymentAug.title, 'Tingkat pengangguran terbuka (TPT) dari survei Agustus tiap tahun.', SERIES.unemploymentAug.source, SERIES.unemploymentAug.note, table)}
<section>
  <h2>Upah rata-rata buruh</h2>
  <table class="mini"><thead><tr><th>Periode</th><th>Rata-rata upah</th></tr></thead><tbody>${wageRows}</tbody></table>
  ${srcLine(LABOUR.wageSource)}
  <p class="note">${escape(LABOUR.wageNote)}</p>
</section>
<section>
  <h2>Upah minimum provinsi 2025</h2>
  <p>Upah minimum provinsi (UMP) 2025 berkisar <strong>Rp2.169.349</strong> per bulan
  (Jawa Tengah, terendah) hingga <strong>Rp5.396.761</strong> per bulan (DKI Jakarta,
  tertinggi). Rentang ini tidak termasuk upah minimum kabupaten/kota.</p>
  ${srcLine('BPS, Upah Minimum Provinsi 2025; SK Gubernur Jawa Tengah No. 561/38 Tahun 2024.')}
</section>`;
}

export function social() {
  const cards = SOCIAL.map(
    (s) => `<div class="fact big"><strong>${escape(s.value)}</strong><span>${escape(s.label)} · ${escape(s.unit)} · ${escape(s.period)}</span><span class="kpi-src">Sumber: ${escape(s.source)}</span>${s.detail ? `<span>${escape(s.detail)}</span>` : ''}</div>`,
  ).join('');
  const marRows = SERIES.povertyMar.years
    .map(
      (y, i) =>
        `<tr><td>Maret ${y}</td><td>${SERIES.povertyMar.values[i].toFixed(2).replace('.', ',')}%</td></tr>`,
    )
    .join('');
  const sepRows = SERIES.povertySep.years
    .map(
      (y, i) =>
        `<tr><td>September ${y}</td><td>${SERIES.povertySep.values[i].toFixed(2).replace('.', ',')}%</td></tr>`,
    )
    .join('');
  const table = `<table class="mini"><thead><tr><th>Periode</th><th>Tingkat kemiskinan</th></tr></thead><tbody>${marRows}${sepRows}</tbody></table>`;
  return `<p class="crumb"><a href="#/">Beranda</a> / Sosial</p>
<h1>Sosial <span class="en">Society</span></h1>
<p class="lede">Kemiskinan, pembangunan manusia, kesenjangan, dan pendidikan.</p>
${chartBox('poverty', SERIES.povertyMar.title, 'Tingkat kemiskinan turun dari 10,14% (Maret 2021) menjadi 8,47% (Maret 2025).', SERIES.povertyMar.source, SERIES.povertyMar.note, table)}
<section>
  <h2>Indikator sosial</h2>
  <div class="fact-grid">${cards}</div>
  <p class="note">IPM memakai skala BPS 0–100. Rasio Gini mengukur ketimpangan pengeluaran; 0 berarti merata sempurna.</p>
</section>`;
}

export function provinces() {
  const rows = PROVINCES.rows
    .map(
      (r, i) =>
        `<tr data-name="${escape(r.name.toLowerCase())}"><td>${i + 1}</td><td>${escape(r.name)}</td><td data-pop="${r.pop}">${fmtInt(r.pop)}</td><td data-share="${r.grdpShare === null ? '' : r.grdpShare}">${r.grdpShare === null ? '—' : `${r.grdpShare.toFixed(2).replace('.', ',')}%`}</td></tr>`,
    )
    .join('');
  const grdpRows = PROVINCES.grdpTop
    .map(
      (r, i) =>
        `<tr><td>${i + 1}</td><td>${escape(r.name)}</td><td>${r.share.toFixed(2).replace('.', ',')}%</td></tr>`,
    )
    .join('');
  return `<p class="crumb"><a href="#/">Beranda</a> / Provinsi</p>
<h1>Provinsi <span class="en">Provinces</span></h1>
<p class="lede">Bandingkan lima provinsi terpadat Indonesia — jumlah penduduk dan
kontribusi ekonominya. Ketik untuk mencari, klik judul kolom untuk mengurutkan.</p>
<div class="toolbar">
  <label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa Barat" autocomplete="off"></label>
  <span id="prov-count" class="muted">5 provinsi</span>
</div>
<table class="mini sortable" id="prov-table">
  <thead><tr>
    <th>#</th>
    <th><button type="button" data-sort="name">Provinsi ↕</button></th>
    <th><button type="button" data-sort="pop">Penduduk 2025 ↕</button></th>
    <th><button type="button" data-sort="share">Pangsa PDRB ↕</button></th>
  </tr></thead>
  <tbody>${rows}</tbody>
</table>
<p id="prov-empty" class="note" hidden>Tidak ada provinsi yang cocok dengan pencarian.</p>
${srcLine(`Penduduk: ${PROVINCES.popSource}. Pangsa PDRB: ${PROVINCES.grdpSource}.`)}
<p class="note">${escape(PROVINCES.note)}</p>
<section>
  <h2>Lima ekonomi provinsi terbesar, 2025</h2>
  <table class="mini"><thead><tr><th>#</th><th>Provinsi</th><th>Pangsa PDRB</th></tr></thead><tbody>${grdpRows}</tbody></table>
  ${srcLine(PROVINCES.grdpSource)}
</section>`;
}

export function methods() {
  const defs = [
    ['y-on-y', 'Year-on-year: perubahan terhadap periode yang sama tahun sebelumnya.'],
    ['TPT', 'Tingkat Pengangguran Terbuka: penganggur dibagi angkatan kerja, dari Sakernas.'],
    ['Garis kemiskinan', 'Batas pengeluaran per kapita per bulan untuk memenuhi kebutuhan dasar; di bawah garis itu seseorang dihitung miskin (Susenas).'],
    ['IPM', 'Indeks Pembangunan Manusia BPS (0–100): umur harapan hidup, harapan & rata-rata lama sekolah, dan pengeluaran per kapita.'],
    ['Rasio Gini', 'Ukuran ketimpangan pengeluaran dari 0 (merata sempurna) sampai 1.'],
    ['PDB harga berlaku', 'Nilai seluruh barang dan jasa akhir pada harga tahun berjalan; PDB riil memakai harga konstan 2010.'],
    ['IHK', 'Indeks Harga Konsumen: keranjang barang dan jasa yang dipantau BPS di 90 kota.'],
  ]
    .map(([t, d]) => `<dt>${escape(t)}</dt><dd>${escape(d)}</dd>`)
    .join('');
  const srcRows = [
    ['Penduduk', 'BPS, Statistical Yearbook of Indonesia 2025; SUPAS 2025'],
    ['PDB & pertumbuhan', 'BPS, Pendapatan Nasional Indonesia 2020–2024; rilis pertumbuhan ekonomi'],
    ['PDB dolar AS', 'World Bank, World Development Indicators (NY.GDP.MKTP.CD)'],
    ['Inflasi', 'BPS, Perkembangan Indeks Harga Konsumen (rilis bulanan)'],
    ['Ketenagakerjaan & upah', 'BPS, Keadaan Ketenagakerjaan Indonesia (Sakernas)'],
    ['Kemiskinan & Gini', 'BPS, Profil Kemiskinan Indonesia (Susenas)'],
    ['IPM & umur harapan hidup', 'BPS, Indeks Pembangunan Manusia 2024'],
    ['Pendidikan', 'BPS, Statistik Pendidikan 2024 (Susenas Maret)'],
    ['Telekomunikasi', 'BPS, Statistik Telekomunikasi Indonesia 2024 (Susenas)'],
    ['Perdagangan', 'BPS, Perkembangan Ekspor dan Impor Indonesia'],
    ['PDRB provinsi', 'BPS, PDRB Provinsi menurut Lapangan Usaha 2021–2025'],
    ['Upah minimum', 'BPS, Upah Minimum Provinsi 2025'],
  ]
    .map(([a, b]) => `<tr><td>${escape(a)}</td><td>${escape(b)}</td></tr>`)
    .join('');
  return `<p class="crumb"><a href="#/">Beranda</a> / Metodologi</p>
<h1>Metodologi &amp; Sumber <span class="en">Methods &amp; sources</span></h1>
<p class="lede">Bagaimana setiap angka di situs ini dihasilkan — dan di mana memeriksanya.</p>
<section>
  <h2>Survei di balik angka</h2>
  <ul class="methods">
    <li><strong>Susenas</strong> (Survei Sosial Ekonomi Nasional) — kemiskinan, Gini, pendidikan, akses internet.</li>
    <li><strong>Sakernas</strong> (Survei Angkatan Kerja Nasional) — pengangguran terbuka dan upah, tiap Februari dan Agustus.</li>
    <li><strong>SUPAS 2025</strong> (Survei Penduduk Antar Sensus) — jumlah penduduk menurut provinsi.</li>
    <li><strong>IHK</strong> — harga konsumen dipantau BPS setiap bulan di 90 kota; inflasi memakai perubahan year-on-year.</li>
    <li><strong>Neraca nasional</strong> — PDB dihitung BPS dari produksi, pengeluaran, dan pendapatan; seri 2020–2024 memakai harga konstan 2010.</li>
  </ul>
</section>
<section>
  <h2>Sumber tiap indikator</h2>
  <table class="mini"><thead><tr><th>Indikator</th><th>Sumber</th></tr></thead><tbody>${srcRows}</tbody></table>
</section>
<section>
  <h2>Definisi</h2>
  <dl class="defs">${defs}</dl>
</section>
<section>
  <h2>Catatan</h2>
  <ul class="methods">
    <li>Semua angka di situs ini dikutip apa adanya dari sumber primer; tidak ada angka yang diperkirakan atau dibuat-buat.</li>
    <li>Tingkat kemiskinan September 2023 tidak diterbitkan dalam seri nasional BPS, sehingga tabel kemiskinan melompat dari Maret 2023 ke Maret 2024.</li>
    <li>Angka 2021 pada seri pertumbuhan memakai revisi retrospektif BPS (3,70%); rilis pertama saat itu 3,69%.</li>
    <li>NusaData bukan situs resmi BPS. Untuk rilis resmi terbaru, kunjungi bps.go.id.</li>
  </ul>
</section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke Beranda</a>.</p>`;
}

// Chart drawing, keyed by canvas id. Called by main.js after each render.
export const DRAW = {
  'chart-gdp-home': (c) =>
    import('./charts.js').then(({ lineChart }) =>
      lineChart(c, SERIES.gdpGrowth.years, SERIES.gdpGrowth.values, {
        formatValue: (v) => `${String(v).replace('.', ',')}%`,
        formatTick: (v) => `${v}%`,
      }),
    ),
  'chart-inflation': (c) =>
    import('./charts.js').then(({ barChart }) =>
      barChart(c, SERIES.inflationDec.years.map(String), SERIES.inflationDec.values, {
        formatValue: (v) => `${v.toFixed(2).replace('.', ',')}%`,
        formatTick: (v) => `${v}%`,
      }),
    ),
  'chart-trade': (c) =>
    import('./charts.js').then(({ groupedBarChart }) =>
      groupedBarChart(
        c,
        TRADE.periods.map((p) => p.label),
        TRADE.periods.map((p) => p.exports),
        TRADE.periods.map((p) => p.imports),
        {
          formatValue: (v) => v.toFixed(0),
          formatTick: (v) => `${v}`,
          legendA: 'Ekspor',
          legendB: 'Impor',
        },
      ),
    ),
  'chart-exports': (c) =>
    import('./charts.js').then(({ hbarChart }) =>
      hbarChart(
        c,
        TOP_EXPORTS.rows.map((r) => `${r.code} · ${r.name}`),
        TOP_EXPORTS.rows.map((r) => r.value),
        { formatValue: (v) => `US$${v.toFixed(2).replace('.', ',')} mld` },
      ),
    ),
  'chart-provinces-pop': (c) =>
    import('./charts.js').then(({ hbarChart }) =>
      hbarChart(
        c,
        PROVINCES.rows.map((r) => r.name),
        PROVINCES.rows.map((r) => r.pop),
        { formatValue: (v) => fmtPop(v) },
      ),
    ),
  'chart-unemployment': (c) =>
    import('./charts.js').then(({ barChart }) =>
      barChart(c, SERIES.unemploymentAug.years.map(String), SERIES.unemploymentAug.values, {
        formatValue: (v) => `${v.toFixed(2).replace('.', ',')}%`,
        formatTick: (v) => `${v}%`,
      }),
    ),
  'chart-poverty': (c) =>
    import('./charts.js').then(({ lineChart }) =>
      lineChart(c, SERIES.povertyMar.years, SERIES.povertyMar.values, {
        formatValue: (v) => `${v.toFixed(2).replace('.', ',')}%`,
        formatTick: (v) => `${v}%`,
      }),
    ),
};
