// ARUNIKA — view renderers and SVG charts (no libraries, no network).
import { KPIS, POP_HISTORY, AGE_BANDS, GDP_HISTORY, SECTORS, TRADE, PROVINCES, PEOPLE, ECONOMY_EXTRA, ENVIRONMENT, SOURCES, META } from "./data.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n) => n.toLocaleString("en-US");

function kpiCards() {
  return `<div class="kpis">` + KPIS.map((k, i) =>
    `<div class="kpi${i === 0 ? " hot" : ""}"><div class="k-label">${esc(k.label)}</div>
     <div class="k-value">${esc(k.value)}</div><p class="k-sub">${esc(k.sub)}</p>
     <p class="k-change">${esc(k.change)}</p></div>`).join("") + `</div>`;
}

// Vertical bar chart with value labels.
function vbarChart(rows, getVal, getLabel, opts = {}) {
  const W = 640, H = 260, padL = 44, padB = 28, padT = 26;
  const max = Math.max(...rows.map(getVal)) * 1.12;
  const bw = (W - padL - 16) / rows.length;
  const y = (v) => padT + (H - padB - padT) * (1 - v / max);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "chart")}">`;
  [0.25, 0.5, 0.75, 1].forEach((f) => {
    const gy = y(max * f / 1.12);
    s += `<line class="grid-line" x1="${padL}" y1="${gy}" x2="${W - 8}" y2="${gy}"/>`;
    s += `<text class="axis" x="${padL - 6}" y="${gy + 4}" text-anchor="end">${(max * f / 1.12).toFixed(opts.decimals ?? 0)}</text>`;
  });
  rows.forEach((r, i) => {
    const x = padL + 8 + i * bw, w = Math.min(46, bw * 0.62);
    const cx = x + (bw - w) / 2, v = getVal(r);
    s += `<rect class="bar${opts.barClass ? " " + opts.barClass(i) : ""}" x="${cx.toFixed(1)}" y="${y(v).toFixed(1)}" width="${w.toFixed(1)}" height="${(H - padB - y(v)).toFixed(1)}" rx="3"/>`;
    s += `<text class="val" x="${(cx + w / 2).toFixed(1)}" y="${(y(v) - 6).toFixed(1)}" text-anchor="middle">${opts.fmtVal ? opts.fmtVal(v) : v}</text>`;
    s += `<text class="axis" x="${(cx + w / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(getLabel(r))}</text>`;
  });
  return s + `</svg>`;
}

// Line chart for GDP growth with dots and labels.
function growthLine(rows) {
  const W = 640, H = 260, padL = 44, padB = 28, padT = 30;
  const min = -3, max = 6;
  const x = (i) => padL + 16 + (i * (W - padL - 32)) / (rows.length - 1);
  const y = (v) => padT + (H - padB - padT) * (1 - (v - min) / (max - min));
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Real GDP growth 2019 to 2024">`;
  [-2, 0, 2, 4, 6].forEach((g) => {
    s += `<line class="grid-line" x1="${padL}" y1="${y(g)}" x2="${W - 8}" y2="${y(g)}"/>`;
    s += `<text class="axis" x="${padL - 6}" y="${y(g) + 4}" text-anchor="end">${g}%</text>`;
  });
  s += `<line x1="${padL}" y1="${y(0)}" x2="${W - 8}" y2="${y(0)}" stroke="#c8102e" stroke-width="1" stroke-dasharray="4 3"/>`;
  const pts = rows.map((r, i) => `${x(i).toFixed(1)},${y(r.growth).toFixed(1)}`).join(" ");
  s += `<polyline class="line" points="${pts}"/>`;
  rows.forEach((r, i) => {
    s += `<circle class="dot" cx="${x(i)}" cy="${y(r.growth)}" r="4.5"/>`;
    s += `<text class="val" x="${x(i)}" y="${(y(r.growth) - 10).toFixed(1)}" text-anchor="middle">${r.growth > 0 ? "+" : ""}${r.growth.toFixed(2)}%</text>`;
    s += `<text class="axis" x="${x(i)}" y="${H - 8}" text-anchor="middle">${r.year}</text>`;
  });
  return s + `</svg>`;
}

// Horizontal bars (sectors, age bands, provinces).
function hbarChart(rows, getVal, getLabel, opts = {}) {
  const W = 640, rowH = opts.rowH || 30, padL = opts.labelW || 190, max = Math.max(...rows.map(getVal));
  const H = rows.length * rowH + 14;
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "chart")}">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH, v = getVal(r), w = ((W - padL - 64) * v) / max;
    s += `<text class="axis" x="${padL - 10}" y="${y + 15}" text-anchor="end" style="fill:#33475e;font-size:12px">${esc(getLabel(r))}</text>`;
    s += `<rect class="bar${opts.barClass ? " " + opts.barClass(i) : ""}" x="${padL}" y="${y + 4}" width="${Math.max(2, w).toFixed(1)}" height="16" rx="3"/>`;
    s += `<text class="val" x="${(padL + w + 8).toFixed(1)}" y="${y + 17}">${opts.fmtVal ? opts.fmtVal(v) : v}</text>`;
  });
  return s + `</svg>`;
}

// Grouped bars: exports vs imports.
function groupedBars(rows) {
  const W = 640, H = 280, padL = 44, padB = 28, padT = 28;
  const max = 320;
  const bw = (W - padL - 16) / rows.length;
  const y = (v) => padT + (H - padB - padT) * (1 - v / max);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Exports and imports 2020 to 2024, US dollars billion">`;
  [100, 200, 300].forEach((g) => {
    s += `<line class="grid-line" x1="${padL}" y1="${y(g)}" x2="${W - 8}" y2="${y(g)}"/>`;
    s += `<text class="axis" x="${padL - 6}" y="${y(g) + 4}" text-anchor="end">${g}</text>`;
  });
  rows.forEach((r, i) => {
    const x = padL + 8 + i * bw, w = Math.min(34, bw * 0.3);
    s += `<rect class="bar" x="${(x + bw / 2 - w - 3).toFixed(1)}" y="${y(r.exports).toFixed(1)}" width="${w}" height="${(H - padB - y(r.exports)).toFixed(1)}" rx="3"/>`;
    s += `<rect class="bar alt" x="${(x + bw / 2 + 3).toFixed(1)}" y="${y(r.imports).toFixed(1)}" width="${w}" height="${(H - padB - y(r.imports)).toFixed(1)}" rx="3"/>`;
    s += `<text class="val" x="${(x + bw / 2).toFixed(1)}" y="${(Math.min(y(r.exports), y(r.imports)) - 6).toFixed(1)}" text-anchor="middle">${r.exports} / ${r.imports}</text>`;
    s += `<text class="axis" x="${(x + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${r.year}</text>`;
  });
  return s + `</svg><p class="legend"><span><i style="background:#0e7c7b"></i>Exports</span><span><i style="background:#1f6fb2"></i>Imports</span><span>US$ billion</span></p>`;
}

function statCards(items) {
  return `<div class="stat-list">` + items.map((s) =>
    `<div class="stat"><div class="s-value">${esc(s.value)}</div><div class="s-label">${esc(s.label)}</div>
     <p class="s-note">${esc(s.note)}</p></div>`).join("") + `</div>`;
}

export function viewOverview() {
  const top6 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6);
  return `
  <section class="hero">
    <p class="eyebrow">National Statistics Explorer · ${esc(META.country)}</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">One country, 283.5 million people, 38 provinces and 17,508 islands — every
    headline figure about Indonesia, with its source, in one place. Explore the population,
    the economy, the provinces, and the people behind the numbers.</p>
    ${kpiCards()}
  </section>
  <div class="grid2">
    <div class="card">
      <h2>Real GDP growth, 2019–2024</h2>
      <p class="note">Annual change in real GDP, percent (BPS). The 2020 contraction is the pandemic year;
      growth has held above 5% every year since.</p>
      ${growthLine(GDP_HISTORY)}
    </div>
    <div class="card">
      <h2>Population, 2010–2024</h2>
      <p class="note">Millions of people (World Bank / BPS). Indonesia passed 280 million in 2023 and
      is the world's fourth most populous country.</p>
      ${vbarChart(POP_HISTORY, (r) => r.pop, (r) => String(r.year), { fmtVal: (v) => v.toFixed(1), decimals: 0, label: "Population in millions" })}
    </div>
  </div>
  <div class="grid2">
    <div class="card">
      <h2>Largest provinces</h2>
      <p class="note">Population in millions, 2024 (BPS estimates). Java alone holds about 55% of all Indonesians.</p>
      ${hbarChart(top6, (r) => r.pop, (r) => r.name, { fmtVal: (v) => v.toFixed(1) + "M", labelW: 130 })}
      <p><a href="#/provinces">See all 38 provinces →</a></p>
    </div>
    <div class="card">
      <h2>At a glance</h2>
      <div class="fact-row" style="grid-template-columns:1fr 1fr">
        <div class="fact"><strong>4th</strong>most populous country in the world</div>
        <div class="fact"><strong>16th</strong>largest economy by GDP ($1.40T)</div>
        <div class="fact"><strong>7th</strong>largest economy by PPP ($4.66T)</div>
        <div class="fact"><strong>58.8%</strong>of people live in urban areas</div>
        <div class="fact"><strong>0.8%</strong>population growth a year</div>
        <div class="fact"><strong>30 years</strong>median age — a young country</div>
      </div>
      <hr class="rule">
      <h3>How to use this site</h3>
      <p>Every section is a page of its own: <a href="#/population">Population</a> for the age
      structure, <a href="#/economy">Economy</a> for GDP, sectors and trade,
      <a href="#/provinces">Provinces</a> for a searchable table of all 38 provinces,
      <a href="#/people">People</a> for health, education and work, and
      <a href="#/environment">Environment</a> for land, forests and energy.</p>
    </div>
  </div>
  <div class="callout"><p><strong>Reading the numbers:</strong> figures are shown as published — BPS
  for national accounts and social statistics, the World Bank for international comparisons,
  the IMF for fiscal figures. Where a figure is rounded or an estimate, the note beside it says so.
  Full sources are on the <a href="#/sources">Sources page</a>.</p></div>`;
}

export function viewPopulation() {
  return `
  <section class="section">
    <p class="eyebrow">Population</p>
    <h1>283.5 million people</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed to
    0.8% a year, the median age is about 30, and more than half the population lives on Java —
    the world's most populous island.</p>
    ${statCards([
      { label: "Population growth", value: "0.8%", note: "A year, 2024 (World Bank)" },
      { label: "Population density", value: "149 / km²", note: "People per square kilometre of land, 2023" },
      { label: "Urban population", value: "58.8%", note: "Share living in urban areas, 2024" },
      { label: "Median age", value: "≈ 30 years", note: "Half the population is younger than 30" },
    ])}
  </section>
  <div class="grid2">
    <div class="card">
      <h2>Age structure, 2024</h2>
      <p class="note">Share of the population in each five-year age band (BPS projection).
      Children 0–14 are 24.6%, working ages 15–64 are 68.1%, and 65+ are 7.3%.</p>
      ${hbarChart(AGE_BANDS, (r) => r.pct, (r) => r.band, { fmtVal: (v) => v.toFixed(1) + "%", labelW: 64, rowH: 26 })}
    </div>
    <div class="card">
      <h2>Population growth, 2010–2024</h2>
      <p class="note">Millions of people. The population grew by 45 million in fourteen years —
      roughly one Australia every five years.</p>
      ${vbarChart(POP_HISTORY, (r) => r.pop, (r) => String(r.year), { fmtVal: (v) => v.toFixed(1), label: "Population in millions" })}
      <hr class="rule">
      <h3>Where people live</h3>
      <p>Java holds about 55% of the population on 7% of the land. The six provinces of Java
      include the three largest in the country: West Java (49.9M), East Java (41.8M) and
      Central Java (37.9M). The least populous province is South Papua (0.5M).</p>
      <p><a href="#/provinces">Browse all 38 provinces →</a></p>
    </div>
  </div>`;
}

export function viewEconomy(tab = "growth") {
  const tabs = [
    { id: "growth", label: "Growth & GDP" },
    { id: "sectors", label: "Sectors" },
    { id: "trade", label: "Trade" },
    { id: "money", label: "Prices & money" },
  ];
  let body = "";
  if (tab === "growth") {
    body = `<div class="grid2">
      <div class="card"><h2>GDP, 2019–2024</h2>
      <p class="note">Gross domestic product in current US$ billion (World Bank). Nominal GDP
      reached $1,396 billion in 2024 — Rp 22,139 trillion.</p>
      ${vbarChart(GDP_HISTORY, (r) => r.gdp, (r) => String(r.year), { fmtVal: (v) => "$" + fmt(v) + "B", label: "GDP in US$ billion" })}</div>
      <div class="card"><h2>Real growth, 2019–2024</h2>
      <p class="note">Annual change in real GDP, percent (BPS). Growth ran at 5.11% in 2025,
      slightly faster than 2024, on household consumption and investment.</p>
      ${growthLine(GDP_HISTORY)}
      <p class="note">GDP per capita: $4,925 nominal, $17,746 in PPP terms (2024). Indonesia is an
      upper-middle-income economy and the largest in Southeast Asia — about 35% of the region's GDP.</p></div>
    </div>`;
  } else if (tab === "sectors") {
    body = `<div class="card"><h2>What the economy makes</h2>
      <p class="note">Share of GDP by sector, 2024, percent (BPS, shares rounded). Manufacturing is
      the largest sector at 18.9%; agriculture, forestry and fishing still employ the most people.</p>
      ${hbarChart(SECTORS, (r) => r.share, (r) => r.name, { fmtVal: (v) => v.toFixed(1) + "%", labelW: 240 })}
      <p class="note">Services together account for roughly half of GDP. Coal, palm oil, nickel and
      electronics dominate exports; the digital economy keeps growing with 221.6 million internet users.</p></div>`;
  } else if (tab === "trade") {
    body = `<div class="grid2">
      <div class="card"><h2>Exports vs imports</h2>
      <p class="note">US$ billion (BPS). Indonesia has run a goods trade surplus every year since 2020;
      the 2024 surplus was $31.0 billion.</p>
      ${groupedBars(TRADE)}</div>
      <div class="card"><h2>Trading partners &amp; goods</h2>
      <p><strong>Top export goods:</strong> coal and briquettes, palm oil, iron and steel,
      nickel products, electrical machinery, rubber, copper ore.</p>
      <p><strong>Top partners:</strong> China is the largest trading partner by far, followed by
      the United States, Japan, India and Singapore.</p>
      <p><strong>Foreign direct investment:</strong> $24.2 billion flowed in during 2024
      (World Bank), much of it into metals processing and the electric-vehicle supply chain.</p>
      <p><strong>Foreign visitors:</strong> 13.9 million arrivals in 2024 (BPS), the highest
      in five years and still below the pre-pandemic record of 16.1 million (2019).</p></div>
    </div>`;
  } else {
    body = `<div class="section">${statCards(ECONOMY_EXTRA.map((e) => ({ value: e.value, label: e.label, note: e.note })))}</div>
    <div class="card"><h2>Prices, debt and the rupiah</h2>
    <p>Consumer-price inflation averaged just 1.57% in 2024 (BPS) — the lowest in years —
    while the rupiah averaged about Rp 15,855 per US dollar. Government debt stood at 38.7% of GDP,
    low by international standards, and foreign-exchange reserves ended 2024 at $155.7 billion
    (Bank Indonesia). The 2024 budget deficit was 2.29% of GDP.</p></div>`;
  }
  return `
  <section class="section">
    <p class="eyebrow">Economy</p>
    <h1>A $1.40 trillion economy</h1>
    <p class="lede">The largest economy in Southeast Asia and the 16th largest in the world,
    growing a little over 5% a year. Household consumption drives about half of GDP; exports of
    coal, palm oil and metals pay for the imports.</p>
    <div class="tabs" role="tablist">${tabs.map((t) =>
      `<button role="tab" data-tab="${t.id}" class="${t.id === tab ? "active" : ""}" aria-selected="${t.id === tab}">${t.label}</button>`).join("")}</div>
    ${body}
  </section>`;
}

export function viewProvinces() {
  return `
  <section class="section">
    <p class="eyebrow">Provinces</p>
    <h1>All 38 provinces</h1>
    <p class="lede">Search by name or island group, or click a column heading to sort.
    Populations are BPS 2024 mid-year estimates in millions, rounded — they do not sum exactly
    to the national total. Download the table as a CSV file for your own analysis.</p>
    <div class="controls">
      <input type="search" id="prov-search" placeholder="Search a province or island group…" aria-label="Search provinces">
      <select id="prov-region" aria-label="Filter by island group">
        <option value="">All island groups</option>
        <option>Java</option><option>Sumatra</option><option>Kalimantan</option>
        <option>Sulawesi</option><option>Lesser Sunda</option><option>Maluku</option><option>Papua</option>
      </select>
      <button class="btn" id="prov-csv" type="button">Download CSV</button>
    </div>
    <div class="card" style="padding:8px 22px 16px">
      <table id="prov-table">
        <thead><tr>
          <th class="rank">#</th>
          <th><button data-sort="name" type="button">Province ↕</button></th>
          <th><button data-sort="region" type="button">Island group ↕</button></th>
          <th class="num"><button data-sort="pop" type="button">Population (millions) ↕</button></th>
          <th class="num"><button data-sort="share" type="button">Share of Indonesia ↕</button></th>
        </tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
      <p class="note" id="prov-count"></p>
    </div>
    <p class="note">Source: BPS–Statistics Indonesia, 2024 mid-year population estimates.
    Shares are computed against the national population of 283.5 million.</p>
  </section>`;
}

export function viewPeople() {
  const p = PEOPLE;
  return `
  <section class="section">
    <p class="eyebrow">People</p>
    <h1>Health, education and work</h1>
    <p class="lede">Human development keeps improving: the BPS Human Development Index reached 75.02
    in 2024, poverty fell to its lowest level on record, and unemployment is under 5%. The gaps
    that remain are regional — eastern provinces score far below Java on health and schooling.</p>
    ${statCards([
      { label: "Human Development Index", value: "75.02", note: "BPS index (0–100), 2024 — high human development" },
      { label: "Life expectancy", value: p.lifeExpectancy.value, note: p.lifeExpectancy.note },
      { label: "Stunting in under-fives", value: p.stunting.value, note: p.stunting.note },
      { label: "Poverty rate", value: "8.57%", note: "September 2024 — 24.06 million people (BPS)" },
    ])}
  </section>
  <div class="grid2">
    <div class="card"><h2>Education</h2>
      ${statCards([
        { label: "Mean years of schooling", value: p.meanSchooling.value, note: p.meanSchooling.note },
        { label: "Expected years of schooling", value: p.expectedSchooling.value, note: p.expectedSchooling.note },
      ])}
      <p style="margin-top:14px">Schooling has risen steadily for a generation: mean years of schooling
      were under 8 years in 2010. Net enrolment in primary school is near-universal, and about a
      third of young adults now enter tertiary education.</p>
    </div>
    <div class="card"><h2>Work</h2>
      ${statCards([
        { label: "Open unemployment", value: p.unemployment.value, note: p.unemployment.note },
        { label: "Labour force", value: p.labourForce.value, note: p.labourForce.note },
      ])}
      <p style="margin-top:14px">The Gini ratio is ${p.gini.value} (2024) — inequality has eased from
      0.388 in 2023. The poverty line is ${p.povertyLine.value} per person per month
      (September 2024). Most workers are in informal work: about 58% of the employed.</p>
    </div>
  </div>
  <div class="callout"><p><strong>Two Indonesias:</strong> Jakarta's Human Development Index is above 80,
  while Papua's is below 70. Closing that gap — in stunting, schooling and incomes — is the
  central challenge of Indonesian development policy.</p></div>`;
}

export function viewEnvironment() {
  return `
  <section class="section">
    <p class="eyebrow">Environment</p>
    <h1>Land, forests and energy</h1>
    <p class="lede">The world's largest archipelagic state: 17,508 islands across three time zones,
    straddling the equator, holding some of the planet's richest rainforests and marine life —
    and the coal and nickel that power its exports.</p>
    ${statCards(ENVIRONMENT.map((e) => ({ value: e.value, label: e.label, note: e.note })))}
  </section>
  <div class="grid2">
    <div class="card"><h2>Forests and climate</h2>
      <p>About half the land is forest — roughly 95.6 million hectares. Deforestation fell
      sharply from its 2015 peak but rose again to about 175,000 hectares in 2023–24.
      Indonesia is one of the world's largest greenhouse-gas emitters when land-use change
      is counted, and one of the most exposed to its effects: rising seas threaten Jakarta
      and other low-lying coasts.</p>
      <p><strong>Renewables:</strong> 19.7% of the primary energy mix in 2024, against a
      23% target for 2025. Geothermal capacity is the world's second largest; solar is
      growing fast from a small base.</p>
    </div>
    <div class="card"><h2>An archipelago of 17,508 islands</h2>
      <p>Five main islands — Sumatra, Java, Kalimantan (shared with Malaysia and Brunei),
      Sulawesi and Papua (shared with Papua New Guinea) — plus thousands of smaller ones.
      The sea area is larger than the land: Indonesia's waters cover about 6.3 million km²
      including its exclusive economic zone.</p>
      <p><strong>Biodiversity:</strong> the Coral Triangle, centred on eastern Indonesia,
      holds the richest marine life on Earth; the rainforests of Sumatra and Kalimantan are
      home to orangutans, tigers, rhinos and elephants found nowhere else.</p>
    </div>
  </div>`;
}

export function viewSources() {
  return `
  <section class="section">
    <p class="eyebrow">Sources &amp; methods</p>
    <h1>Where the numbers come from</h1>
    <p class="lede">Every figure on this site is a published statistic. This page lists the source
    of each group of figures, so any number can be checked at its origin.</p>
    <div class="card"><ul class="source-list">
      ${SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong><span>${esc(s.what)} — ${esc(s.url)}</span></li>`).join("")}
    </ul></div>
    <div class="card"><h2>Methods and notes</h2>
      <p><strong>Rounding.</strong> Figures are rounded for display (populations to 0.1 million,
      shares to 0.1 point). Rounded provincial populations do not sum exactly to the national total.</p>
      <p><strong>Years.</strong> A figure's year is stated beside it. Most series end in 2024, the
      latest complete year published by BPS and the World Bank at this site's data vintage
      (November 2026).</p>
      <p><strong>Definitions.</strong> The BPS Human Development Index runs 0–100 (75.02 in 2024);
      the UNDP's HDI for Indonesia on its 0–1 scale is 0.728. The poverty rate follows the BPS
      poverty line (Rp 595,242 per person per month, September 2024), not the World Bank's
      international lines. GDP in dollars uses market exchange rates; PPP figures use
      purchasing-power parity.</p>
      <p><strong>Independence.</strong> ARUNIKA is an independent project and is not affiliated
      with BPS–Statistics Indonesia, the World Bank, the IMF or any government body. Figures are
      reproduced as published; any error is ours, not the sources'.</p>
    </div>
  </section>`;
}
