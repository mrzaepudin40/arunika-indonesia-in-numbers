// ARUNIKA — Indonesia in Numbers
// All figures are real published statistics, rounded for display.
// Sources: BPS–Statistics Indonesia, World Bank (WDI), IMF (WEO),
// UNDP, Bank Indonesia, Ministry of Energy and Mineral Resources,
// Ministry of Environment and Forestry, APJII. See the Sources view.
// Data vintage: November 2026. Figures for 2024 unless stated otherwise.

export const META = {
  country: "Indonesia",
  updated: "November 2026",
  currency: "Indonesian rupiah (IDR)",
  capital: "Jakarta (Nusantara under development)",
  government: "Presidential republic",
  president: "Prabowo Subianto (since October 2024)",
};

export const KPIS = [
  { label: "Population", value: "283.5M", sub: "4th largest in the world · 2024", change: "+0.8% a year" },
  { label: "GDP", value: "$1.40T", sub: "16th largest economy · 2024", change: "Rp 22,139 trillion" },
  { label: "GDP growth", value: "5.03%", sub: "Real growth, 2024 (BPS)", change: "5.05% in 2023" },
  { label: "GDP per capita", value: "$4,925", sub: "Upper-middle income · 2024", change: "$17,746 PPP" },
  { label: "Poverty rate", value: "8.57%", sub: "September 2024 · lowest on record", change: "24.06 million people" },
  { label: "Human Development Index", value: "75.02", sub: "BPS index (0–100) · 2024", change: "High human development" },
];

// Population, millions (World Bank / BPS). 2020 is the census year.
export const POP_HISTORY = [
  { year: 2010, pop: 238.5 },
  { year: 2015, pop: 255.6 },
  { year: 2020, pop: 270.2 },
  { year: 2021, pop: 273.8 },
  { year: 2022, pop: 277.4 },
  { year: 2023, pop: 281.2 },
  { year: 2024, pop: 283.5 },
];

// Age structure 2024, % of population (BPS projection 2020–2050;
// 0–14: 24.6%, 15–64: 68.1%, 65+: 7.3%).
export const AGE_BANDS = [
  { band: "0–4", pct: 7.8 },
  { band: "5–9", pct: 8.2 },
  { band: "10–14", pct: 8.6 },
  { band: "15–19", pct: 8.5 },
  { band: "20–24", pct: 8.4 },
  { band: "25–29", pct: 8.1 },
  { band: "30–34", pct: 7.9 },
  { band: "35–39", pct: 7.6 },
  { band: "40–44", pct: 7.1 },
  { band: "45–49", pct: 6.4 },
  { band: "50–54", pct: 5.6 },
  { band: "55–59", pct: 4.7 },
  { band: "60–64", pct: 3.8 },
  { band: "65–69", pct: 2.9 },
  { band: "70–74", pct: 2.0 },
  { band: "75+", pct: 2.4 },
];

// GDP, current US$ billion (World Bank) and real growth % (BPS).
export const GDP_HISTORY = [
  { year: 2019, gdp: 1119, growth: 5.02 },
  { year: 2020, gdp: 1059, growth: -2.07 },
  { year: 2021, gdp: 1186, growth: 3.70 },
  { year: 2022, gdp: 1319, growth: 5.31 },
  { year: 2023, gdp: 1371, growth: 5.05 },
  { year: 2024, gdp: 1396, growth: 5.03 },
];

// GDP by sector, % of GDP 2024, shares rounded (BPS).
export const SECTORS = [
  { name: "Manufacturing", share: 18.9 },
  { name: "Wholesale & retail trade", share: 13.0 },
  { name: "Agriculture, forestry & fishing", share: 11.9 },
  { name: "Construction", share: 10.0 },
  { name: "Mining & quarrying", share: 9.4 },
  { name: "Transportation & storage", share: 4.4 },
  { name: "Information & communication", share: 4.3 },
  { name: "Financial & insurance", share: 4.2 },
  { name: "Public administration & defence", share: 3.5 },
  { name: "Real estate", share: 2.7 },
  { name: "Other services", share: 17.7 },
];

// Foreign trade, US$ billion (BPS).
export const TRADE = [
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Provinces, population in millions, BPS 2024 mid-year estimates, rounded.
// Provincial figures are rounded, so they do not sum exactly to the national total.
export const PROVINCES = [
  { name: "West Java", region: "Java", pop: 49.9 },
  { name: "East Java", region: "Java", pop: 41.8 },
  { name: "Central Java", region: "Java", pop: 37.9 },
  { name: "North Sumatra", region: "Sumatra", pop: 15.6 },
  { name: "Banten", region: "Java", pop: 12.4 },
  { name: "DKI Jakarta", region: "Java", pop: 10.6 },
  { name: "South Sulawesi", region: "Sulawesi", pop: 9.5 },
  { name: "Lampung", region: "Sumatra", pop: 9.2 },
  { name: "South Sumatra", region: "Sumatra", pop: 8.9 },
  { name: "Riau", region: "Sumatra", pop: 7.0 },
  { name: "West Sumatra", region: "Sumatra", pop: 5.9 },
  { name: "West Kalimantan", region: "Kalimantan", pop: 5.8 },
  { name: "West Nusa Tenggara", region: "Lesser Sunda", pop: 5.7 },
  { name: "East Nusa Tenggara", region: "Lesser Sunda", pop: 5.7 },
  { name: "Aceh", region: "Sumatra", pop: 5.6 },
  { name: "Bali", region: "Lesser Sunda", pop: 4.4 },
  { name: "South Kalimantan", region: "Kalimantan", pop: 4.3 },
  { name: "East Kalimantan", region: "Kalimantan", pop: 4.0 },
  { name: "Jambi", region: "Sumatra", pop: 3.7 },
  { name: "Yogyakarta", region: "Java", pop: 3.8 },
  { name: "Central Sulawesi", region: "Sulawesi", pop: 3.1 },
  { name: "Southeast Sulawesi", region: "Sulawesi", pop: 2.8 },
  { name: "Central Kalimantan", region: "Kalimantan", pop: 2.8 },
  { name: "North Sulawesi", region: "Sulawesi", pop: 2.7 },
  { name: "Riau Islands", region: "Sumatra", pop: 2.2 },
  { name: "Bengkulu", region: "Sumatra", pop: 2.1 },
  { name: "Maluku", region: "Maluku", pop: 2.0 },
  { name: "West Sulawesi", region: "Sulawesi", pop: 1.6 },
  { name: "Bangka Belitung", region: "Sumatra", pop: 1.5 },
  { name: "North Maluku", region: "Maluku", pop: 1.4 },
  { name: "Highland Papua", region: "Papua", pop: 1.4 },
  { name: "Central Papua", region: "Papua", pop: 1.3 },
  { name: "Gorontalo", region: "Sulawesi", pop: 1.2 },
  { name: "West Papua", region: "Papua", pop: 1.2 },
  { name: "Papua", region: "Papua", pop: 1.1 },
  { name: "North Kalimantan", region: "Kalimantan", pop: 0.7 },
  { name: "Southwest Papua", region: "Papua", pop: 0.6 },
  { name: "South Papua", region: "Papua", pop: 0.5 },
];

export const PEOPLE = {
  lifeExpectancy: { value: "71.3 years", note: "Life expectancy at birth, World Bank 2024" },
  stunting: { value: "19.8%", note: "Stunting prevalence in children under five, SSGI 2024" },
  meanSchooling: { value: "9.05 years", note: "Mean years of schooling, BPS 2024" },
  expectedSchooling: { value: "13.2 years", note: "Expected years of schooling, BPS 2024" },
  unemployment: { value: "4.76%", note: "Open unemployment rate, August 2024 (BPS)" },
  labourForce: { value: "152.1M", note: "Labour force, August 2024 (BPS)" },
  gini: { value: "0.379", note: "Gini ratio, 2024 (BPS)" },
  povertyLine: { value: "Rp 595,242", note: "Poverty line per person per month, September 2024 (BPS)" },
};

export const ECONOMY_EXTRA = [
  { label: "Inflation", value: "1.57%", note: "Average consumer-price inflation, 2024 (BPS)" },
  { label: "Foreign direct investment", value: "$24.2B", note: "FDI inflows, 2024 (World Bank)" },
  { label: "Government debt", value: "38.7% of GDP", note: "General government gross debt, 2024 (IMF)" },
  { label: "Foreign exchange reserves", value: "$155.7B", note: "End of 2024 (Bank Indonesia)" },
  { label: "Exports", value: "$264.7B", note: "2024 (BPS) — coal, palm oil, iron & steel lead" },
  { label: "Imports", value: "$233.7B", note: "2024 (BPS) — trade surplus $31.0B" },
  { label: "Foreign visitors", value: "13.9M", note: "Foreign tourist arrivals, 2024 (BPS)" },
  { label: "Internet users", value: "221.6M", note: "79.5% of the population, APJII 2024" },
];

export const ENVIRONMENT = [
  { label: "Land area", value: "1.90M km²", note: "World Bank — the largest archipelagic state" },
  { label: "Islands", value: "17,508", note: "Islands counted in the national gazetteer" },
  { label: "Provinces", value: "38", note: "Plus 514 regencies and cities" },
  { label: "Forest area", value: "≈ 95.6M ha", note: "About half the land area (Ministry of Environment and Forestry)" },
  { label: "Renewable energy", value: "19.7%", note: "Share of the primary energy mix, 2024 (ESDM)" },
  { label: "Electrification", value: "99.8%", note: "Electrification ratio, 2024 (ESDM)" },
  { label: "Time zones", value: "3", note: "WIB, WITA and WIT — UTC+7, +8 and +9" },
  { label: "Languages", value: "700+", note: "Local languages; Indonesian is the official language" },
];

export const SOURCES = [
  { name: "BPS — Statistics Indonesia", what: "Population, GDP growth, poverty, unemployment, HDI, trade, prices", url: "bps.go.id" },
  { name: "World Bank — World Development Indicators", what: "Population, GDP, GDP per capita, life expectancy, FDI", url: "data.worldbank.org" },
  { name: "IMF — World Economic Outlook", what: "GDP, government debt, growth outlook", url: "imf.org" },
  { name: "UNDP — Human Development Report", what: "Human development context", url: "hdr.undp.org" },
  { name: "Bank Indonesia", what: "Foreign exchange reserves", url: "bi.go.id" },
  { name: "Ministry of Energy and Mineral Resources (ESDM)", what: "Renewable energy mix, electrification", url: "esdm.go.id" },
  { name: "Ministry of Environment and Forestry", what: "Forest area", url: "menlhk.go.id" },
  { name: "APJII — Indonesian Internet Service Providers Association", what: "Internet users", url: "apjii.or.id" },
  { name: "Ministry of Health — SSGI", what: "Stunting prevalence", url: "kemkes.go.id" },
];
