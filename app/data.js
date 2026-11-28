// NusaData — all figures are real, from the primary sources named beside each
// one. Nothing here is estimated or invented. Sources: BPS (Statistics
// Indonesia) press releases and publications, and the World Bank (WDI).
// Research: Parallel web_research, 28 Nov 2026 (4 calls, $0.60).

export const META = {
  siteName: 'NusaData',
  tagline: 'Portal Statistik Indonesia',
  updated: '28 November 2026',
  country: 'Indonesia',
  disclaimer:
    'NusaData adalah portal independen yang menyajikan angka resmi. Bukan situs resmi BPS.',
};

export const SOURCES = {
  bpsPop: 'BPS, Statistical Yearbook of Indonesia 2025',
  bpsGdp: 'BPS, Pertumbuhan Ekonomi Indonesia 2024 & Triwulan III-2025',
  bpsGdpNom: 'BPS, Pendapatan Nasional Indonesia 2020–2024',
  wbGdp: 'World Bank, World Development Indicators (NY.GDP.MKTP.CD)',
  bpsCpi: 'BPS, Perkembangan Indeks Harga Konsumen (rilis Desember)',
  bpsLabour: 'BPS, Keadaan Ketenagakerjaan (Sakernas)',
  bpsPoverty: 'BPS, Profil Kemiskinan (Susenas)',
  bpsHdi: 'BPS, Indeks Pembangunan Manusia 2024',
  bpsGini: 'BPS, Gini Ratio Maret 2025',
  bpsTrade: 'BPS, Perkembangan Ekspor dan Impor',
  bpsSupas: 'BPS, Survei Penduduk Antar Sensus (SUPAS) 2025',
  bpsGrdp: 'BPS, PDRB Provinsi menurut Lapangan Usaha 2021–2025',
  bpsEdu: 'BPS, Statistik Pendidikan 2024 (Susenas Maret)',
  bpsTel: 'BPS, Statistik Telekomunikasi Indonesia 2024 (Susenas)',
  bpsWage: 'BPS, Upah Minimum Provinsi 2025',
};

// Headline indicators shown on the home page. value is the display string,
// change is the move from the previous comparable period.
export const HEADLINES = [
  {
    id: 'population',
    label: 'Penduduk',
    labelEn: 'Population',
    value: '284,44 jt',
    unit: 'jiwa',
    period: 'Pertengahan 2025',
    change: '+1,01% dari 2024',
    source: SOURCES.bpsPop,
    route: '#/penduduk',
  },
  {
    id: 'gdp',
    label: 'PDB nominal',
    labelEn: 'Nominal GDP',
    value: 'Rp22.139 T',
    unit: 'triliun rupiah',
    period: 'Tahun 2024',
    change: 'US$1.396,3 miliar (World Bank)',
    source: SOURCES.bpsGdpNom,
    route: '#/ekonomi',
  },
  {
    id: 'growth',
    label: 'Pertumbuhan ekonomi',
    labelEn: 'Real GDP growth',
    value: '5,03%',
    unit: 'y-on-y',
    period: 'Tahun 2024',
    change: 'Q3-2025: 5,04% y-on-y',
    source: SOURCES.bpsGdp,
    route: '#/ekonomi',
  },
  {
    id: 'inflation',
    label: 'Inflasi (IHK)',
    labelEn: 'Headline CPI inflation',
    value: '2,86%',
    unit: 'y-on-y',
    period: 'Oktober 2025',
    change: 'Des 2024: 1,57% y-on-y',
    source: SOURCES.bpsCpi,
    route: '#/ekonomi',
  },
  {
    id: 'unemployment',
    label: 'Pengangguran terbuka',
    labelEn: 'Open unemployment rate',
    value: '4,85%',
    unit: 'dari angkatan kerja',
    period: 'Agustus 2025',
    change: 'Feb 2025: 4,76% · Agu 2024: 4,91%',
    source: SOURCES.bpsLabour,
    route: '#/kerja',
  },
  {
    id: 'poverty',
    label: 'Kemiskinan',
    labelEn: 'Poverty rate',
    value: '8,47%',
    unit: 'dari penduduk',
    period: 'Maret 2025',
    change: 'Sep 2024: 8,57% · Mar 2024: 9,03%',
    source: SOURCES.bpsPoverty,
    route: '#/sosial',
  },
];

// Annual series, each with its unit and source. Years are calendar years
// unless the label says otherwise.
export const SERIES = {
  gdpGrowth: {
    title: 'Pertumbuhan ekonomi (PDB riil, % y-on-y)',
    unit: '%',
    source: SOURCES.bpsGdp,
    note: '2021 memakai seri retrospektif BPS (3,70%; rilis pertama 3,69%).',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [-2.07, 3.7, 5.31, 5.05, 5.03],
  },
  gdpNominal: {
    title: 'PDB atas dasar harga berlaku (Rp triliun)',
    unit: 'Rp T',
    source: SOURCES.bpsGdpNom,
    note: 'Dikonversi dari Rp miliar tanpa pembulatan lebih lanjut.',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [15443.4, 16976.8, 19588.5, 20892.3, 22139.0],
  },
  inflationDec: {
    title: 'Inflasi Desember, year-on-year (%)',
    unit: '%',
    source: SOURCES.bpsCpi,
    note: 'Perubahan Desember-ke-Desember, bukan rata-rata tahunan.',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [1.68, 1.87, 5.51, 2.61, 1.57],
  },
  povertyMar: {
    title: 'Tingkat kemiskinan, Maret (%)',
    unit: '%',
    source: SOURCES.bpsPoverty,
    note: 'Garis kemiskinan nasional; September 2023 tidak diterbitkan BPS.',
    years: [2021, 2022, 2023, 2024, 2025],
    values: [10.14, 9.54, 9.36, 9.03, 8.47],
  },
  povertySep: {
    title: 'Tingkat kemiskinan, September (%)',
    unit: '%',
    source: SOURCES.bpsPoverty,
    note: 'September 2023 tidak diterbitkan dalam seri nasional BPS.',
    years: [2021, 2022, 2024],
    values: [9.71, 9.57, 8.57],
  },
  unemploymentAug: {
    title: 'Tingkat pengangguran terbuka, Agustus (%)',
    unit: '%',
    source: SOURCES.bpsLabour,
    note: 'Survei Angkatan Kerja Nasional (Sakernas).',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [7.07, 6.49, 5.86, 5.32, 4.91],
  },
};

// Trade, in US$ billion.
export const TRADE = {
  title: 'Perdagangan barang (miliar US$)',
  source: SOURCES.bpsTrade,
  periods: [
    { label: 'Jan–Des 2024', exports: 264.7, imports: 233.66, balance: 31.04 },
    { label: 'Jan–Okt 2025', exports: 234.04, imports: 198.16, balance: 35.88 },
  ],
  note: 'Kedua periode surplus. Jan–Okt 2025 belum setahun penuh.',
};

// Top export commodity groups, full-year 2024, US$ billion.
export const TOP_EXPORTS = {
  title: 'Komoditas ekspor terbesar, 2024 (miliar US$)',
  source: SOURCES.bpsTrade,
  note: 'Kelompok HS dua digit; seluruh ekspor barang termasuk migas.',
  rows: [
    { code: 'HS 27', name: 'Bahan bakar mineral', value: 55.53 },
    { code: 'HS 15', name: 'Lemak & minyak nabati/hewani', value: 26.82 },
    { code: 'HS 72', name: 'Besi dan baja', value: 25.8 },
  ],
};

// Five most populous provinces, SUPAS 2025, and their GRDP shares.
export const PROVINCES = {
  title: 'Provinsi terpadat dan ekonominya',
  popSource: SOURCES.bpsSupas,
  grdpSource: SOURCES.bpsGrdp,
  note: 'Pangsa PDRB memakai gabungan PDRB 38 provinsi sebagai penyebut, bukan PDB nasional.',
  rows: [
    { name: 'Jawa Barat', pop: 50942801, grdpShare: 12.86 },
    { name: 'Jawa Timur', pop: 42111119, grdpShare: 14.4 },
    { name: 'Jawa Tengah', pop: 38261423, grdpShare: 8.22 },
    { name: 'Sumatera Utara', pop: 15801821, grdpShare: 5.23 },
    { name: 'Banten', pop: 12582516, grdpShare: null },
  ],
  grdpTop: [
    { name: 'DKI Jakarta', share: 16.61 },
    { name: 'Jawa Timur', share: 14.4 },
    { name: 'Jawa Barat', share: 12.86 },
    { name: 'Jawa Tengah', share: 8.22 },
    { name: 'Sumatera Utara', share: 5.23 },
  ],
};

// Social indicators, each a single verified figure.
export const SOCIAL = [
  {
    label: 'Indeks Pembangunan Manusia',
    labelEn: 'Human Development Index',
    value: '75,02',
    unit: 'skala 0–100',
    period: '2024',
    source: SOURCES.bpsHdi,
  },
  {
    label: 'Rasio Gini (pengeluaran)',
    labelEn: 'Gini ratio',
    value: '0,375',
    unit: 'skala 0–1',
    period: 'Maret 2025',
    source: SOURCES.bpsGini,
  },
  {
    label: 'Umur harapan hidup',
    labelEn: 'Life expectancy at birth',
    value: '74,15 thn',
    unit: 'tahun',
    period: '2024',
    source: SOURCES.bpsHdi,
  },
  {
    label: 'Melek huruf (15 tahun ke atas)',
    labelEn: 'Literacy rate, age 15+',
    value: '96,67%',
    unit: 'penduduk 15+',
    period: '2024',
    source: SOURCES.bpsEdu,
  },
  {
    label: 'Mengakses internet (5 tahun ke atas)',
    labelEn: 'Internet users, age 5+',
    value: '72,78%',
    unit: 'penduduk 5+',
    period: '2024',
    source: SOURCES.bpsTel,
  },
  {
    label: 'Upah minimum provinsi',
    labelEn: 'Provincial minimum wage',
    value: 'Rp2,17–5,40 jt',
    unit: 'per bulan',
    period: '2025',
    source: SOURCES.bpsWage,
    detail: 'Terendah Jawa Tengah Rp2.169.349; tertinggi DKI Jakarta Rp5.396.761.',
  },
];

// Labour extras.
export const LABOUR = {
  wage: [
    { period: 'Agustus 2024', value: 'Rp3,27 jt/bulan' },
    { period: 'Februari 2025', value: 'Rp3,09 jt/bulan' },
    { period: 'Agustus 2025', value: 'Rp3,33 jt/bulan' },
  ],
  wageSource: SOURCES.bpsLabour,
  wageNote: 'Rata-rata upah buruh/karyawan/pegawai (Sakernas).',
};

// Latest releases, newest first — each links to its page on this site.
export const RELEASES = [
  {
    date: '5 Nov 2025',
    title: 'Pertumbuhan ekonomi triwulan III-2025: 5,04% (y-on-y)',
    source: SOURCES.bpsGdp,
    route: '#/ekonomi',
  },
  {
    date: '5 Nov 2025',
    title: 'Pengangguran terbuka Agustus 2025: 4,85%; upah rata-rata Rp3,33 juta',
    source: SOURCES.bpsLabour,
    route: '#/kerja',
  },
  {
    date: '3 Nov 2025',
    title: 'Inflasi Oktober 2025: 2,86% (y-on-y)',
    source: SOURCES.bpsCpi,
    route: '#/ekonomi',
  },
  {
    date: '25 Jul 2025',
    title: 'Kemiskinan Maret 2025: 8,47%; rasio Gini 0,375',
    source: SOURCES.bpsPoverty,
    route: '#/sosial',
  },
  {
    date: '5 Feb 2025',
    title: 'Pertumbuhan ekonomi 2024: 5,03%; PDB Rp22.139 triliun',
    source: SOURCES.bpsGdp,
    route: '#/ekonomi',
  },
];
