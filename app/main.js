// ARUNIKA — router and interactions. Static only: no network requests.
import { PROVINCES } from "./data.js";
import { viewOverview, viewPopulation, viewEconomy, viewProvinces, viewPeople, viewEnvironment, viewSources } from "./views.js";

const view = document.getElementById("view");
const NATIONAL_POP = 283.5;

const ROUTES = {
  overview: () => viewOverview(),
  population: () => viewPopulation(),
  economy: () => viewEconomy(currentTab),
  provinces: () => viewProvinces(),
  people: () => viewPeople(),
  environment: () => viewEnvironment(),
  sources: () => viewSources(),
};

let currentTab = "growth";

// Province table state (kept in memory only; the table always renders from PROVINCES).
const provState = { query: "", region: "", sortKey: "pop", sortDir: -1 };

function renderProvinces() {
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  if (!body) return;
  const q = provState.query.trim().toLowerCase();
  let rows = PROVINCES.map((p) => ({ ...p, share: (p.pop / NATIONAL_POP) * 100 }));
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(q) || p.region.toLowerCase().includes(q));
  if (provState.region) rows = rows.filter((p) => p.region === provState.region);
  const key = provState.sortKey, dir = provState.sortDir;
  rows.sort((a, b) => {
    const av = a[key], bv = b[key];
    if (typeof av === "number") return (av - bv) * dir;
    return String(av).localeCompare(String(bv)) * dir;
  });
  const maxPop = Math.max(...PROVINCES.map((p) => p.pop));
  body.innerHTML = rows.map((p, i) => {
    const rank = PROVINCES.indexOf(PROVINCES.find((x) => x.name === p.name)) + 1;
    return `<tr><td class="rank">${rank}</td><td><strong>${p.name}</strong></td><td>${p.region}</td>
      <td class="num"><div class="bar-cell"><span style="min-width:52px;text-align:right">${p.pop.toFixed(1)}</span>
      <span class="bar-track"><span class="bar-fill" style="display:block;width:${((p.pop / maxPop) * 100).toFixed(1)}%"></span></span></div></td>
      <td class="num">${p.share.toFixed(1)}%</td></tr>`;
  }).join("") || `<tr><td colspan="5">No province matches that search.</td></tr>`;
  count.textContent = `Showing ${rows.length} of 38 provinces · sorted by ${key === "pop" ? "population" : key}${dir === -1 ? " (largest first)" : " (smallest first)"}.`;
}

function downloadCSV() {
  const head = "Province,Island group,Population (millions),Share of Indonesia (%)\n";
  const lines = [...PROVINCES]
    .sort((a, b) => b.pop - a.pop)
    .map((p) => `"${p.name}",${p.region},${p.pop.toFixed(1)},${((p.pop / NATIONAL_POP) * 100).toFixed(2)}`)
    .join("\n");
  const blob = new Blob([head + lines + "\n"], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "indonesia-provinces-2024.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function bindView(route) {
  // Highlight the active nav link.
  document.querySelectorAll("[data-nav]").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === route));

  if (route === "economy") {
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTab = btn.dataset.tab;
        render();
      });
    });
  }

  if (route === "provinces") {
    const search = document.getElementById("prov-search");
    const region = document.getElementById("prov-region");
    const csv = document.getElementById("prov-csv");
    if (search) {
      search.value = provState.query;
      search.addEventListener("input", () => { provState.query = search.value; renderProvinces(); });
    }
    if (region) {
      region.value = provState.region;
      region.addEventListener("change", () => { provState.region = region.value; renderProvinces(); });
    }
    if (csv) csv.addEventListener("click", downloadCSV);
    document.querySelectorAll("[data-sort]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.sort;
        if (provState.sortKey === key) provState.sortDir *= -1;
        else { provState.sortKey = key; provState.sortDir = key === "name" || key === "region" ? 1 : -1; }
        renderProvinces();
      });
    });
    renderProvinces();
  }
}

function render() {
  const hash = (location.hash || "#/").replace(/^#\/?/, "");
  const route = ROUTES[hash] ? hash : "overview";
  view.innerHTML = ROUTES[route]();
  bindView(route);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
