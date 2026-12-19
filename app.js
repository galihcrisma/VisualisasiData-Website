"use strict";

const byId = id => document.getElementById(id);
const country = byId("country");
const year = byId("year");
const tableScope = byId("table-scope");
const format = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const asPercent = new Intl.NumberFormat("id-ID", { style: "percent", maximumFractionDigits: 1 });
const total = ([, , fossil, renewable, nuclear]) => fossil + renewable + nuclear;
const charts = {};
let data;

function chart(id, type, labels, datasets, options = {}) {
  if (charts[id]) charts[id].destroy();
  charts[id] = new Chart(byId(id), {
    type,
    data: { labels, datasets },
    options: {
      animation: false,
      responsive: true,
      maintainAspectRatio: false,
      locale: "id-ID",
      ...options,
      plugins: { legend: { display: false }, ...options.plugins }
    }
  });
}

function renderTable() {
  const history = tableScope.value === "trend";
  const rows = data.rows.filter(row => history ? row[0] === country.value : row[1] === Number(year.value));
  byId("table-caption").textContent = history ? `Tren ${data.countries[country.value]} · 2000–2023` : `Perbandingan lima negara · ${year.value}`;
  byId("table-body").replaceChildren(...rows.map(row => {
    const tr = document.createElement("tr");
    const labels = [data.countries[row[0]], row[1], format.format(row[2]), format.format(row[3]), format.format(total(row))];
    labels.forEach((value, index) => {
      const cell = document.createElement(index === 0 ? "th" : "td");
      if (index === 0) cell.scope = "row";
      cell.textContent = value;
      tr.append(cell);
    });
    return tr;
  }));
}

function render() {
  const code = country.value;
  const selectedYear = Number(year.value);
  const name = data.countries[code];
  const timeline = data.rows.filter(row => row[0] === code);
  const ranked = data.rows.filter(row => row[1] === selectedYear).sort((a, b) => total(b) - total(a));
  const current = timeline.find(row => row[1] === selectedYear);
  const sum = total(current);
  const shares = current.slice(2, 4).map(value => value / sum);

  byId("status").textContent = `${name} · ${selectedYear} · 5 negara dalam perbandingan`;
  byId("total").textContent = `${format.format(sum)} TWh`;
  byId("total-label").textContent = `Total ${name}, ${selectedYear}`;
  byId("trend-note").textContent = `Listrik fosil dan terbarukan di ${name}, 2000–2023. Titik menandai ${selectedYear}.`;
  byId("selected-year").textContent = selectedYear;
  byId("mix-country").textContent = name;
  byId("mix-values").replaceChildren(...["Fosil", "Terbarukan"].map((label, i) => {
    const li = document.createElement("li");
    const swatch = document.createElement("i");
    swatch.className = i === 0 ? "fossil" : "renewable";
    const value = document.createElement("strong");
    value.textContent = asPercent.format(shares[i]);
    li.append(swatch, label, value);
    return li;
  }));

  const lineTicks = { color: "#344568", maxTicksLimit: 6 };
  chart("line", "line", timeline.map(row => row[1]), [
    { label: "Fosil", data: timeline.map(row => row[2]), borderColor: "#ad4707", backgroundColor: "#ad4707" },
    { label: "Terbarukan", data: timeline.map(row => row[3]), borderColor: "#174fbd", backgroundColor: "#174fbd" }
  ].map(series => ({
    ...series,
    borderWidth: 2.5,
    pointRadius: context => timeline[context.dataIndex][1] === selectedYear ? 5 : 0,
    pointHoverRadius: 5
  })), {
    interaction: { mode: "index", intersect: false },
    scales: {
      x: { ticks: { ...lineTicks, maxRotation: 0 }, grid: { display: false } },
      y: { beginAtZero: true, ticks: lineTicks, grid: { color: "#cbd9ee" }, title: { display: true, text: "TWh", color: "#344568" } }
    }
  });
  chart("bar", "bar", ranked.map(row => data.countries[row[0]]), [{
    label: "Produksi (TWh)", data: ranked.map(total),
    backgroundColor: ranked.map(row => row[0] === code ? "#174fbd" : "#95a9cb"),
    maxBarThickness: 32, borderRadius: 3
  }], {
    indexAxis: "y",
    scales: {
      x: { beginAtZero: true, ticks: { maxTicksLimit: 6 }, title: { display: true, text: "TWh" } },
      y: { grid: { display: false } }
    }
  });
  chart("pie", "pie", ["Fosil", "Terbarukan"], [{
    data: current.slice(2, 4), backgroundColor: ["#ad4707", "#174fbd"],
    borderColor: "#ffffff", borderWidth: 2
  }], {
    plugins: { tooltip: { callbacks: {
      label: context => `${context.label}: ${format.format(context.parsed)} TWh (${asPercent.format(shares[context.dataIndex])})`
    } } }
  });
  renderTable();
  const url = new URL(location.href);
  url.searchParams.set("country", code);
  url.searchParams.set("year", selectedYear);
  window.history.replaceState(null, "", url);
}

async function load() {
  try {
    const response = await fetch("data/electricity.json");
    if (!response.ok) throw new Error("Data tidak tersedia.");
    data = await response.json();
    if (typeof Chart === "undefined") throw new Error("Chart.js tidak tersedia.");
    const params = new URLSearchParams(location.search);
    const years = [...new Set(data.rows.map(row => row[1]))].sort((a, b) => b - a);
    country.replaceChildren(...Object.entries(data.countries).map(([code, name]) => new Option(name, code)));
    year.replaceChildren(...years.map(value => new Option(value, value)));
    const initial = params.get("country");
    country.value = Object.hasOwn(data.countries, initial) ? initial : "IDN";
    year.value = years.includes(Number(params.get("year"))) ? params.get("year") : years[0];
    if (!year.value) year.value = years[0];
    byId("tren").hidden = false;
    byId("analysis").hidden = false;
    render();
    country.disabled = false;
    year.disabled = false;
  } catch {
    byId("tren").hidden = true;
    byId("analysis").hidden = true;
    byId("status").textContent = "Dashboard gagal dimuat. Buka halaman melalui server web, lalu muat ulang.";
  }
}

country.addEventListener("change", render);
year.addEventListener("change", render);
tableScope.addEventListener("change", renderTable);
load();