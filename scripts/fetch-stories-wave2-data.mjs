#!/usr/bin/env node
// Fetches World Bank and Ember (via Our World in Data) data for the wave-2
// data stories. Outputs:
//   docs/data-stories-wave2-input.json  (story inputs, not note pages)
//   data/ember-electricity-mix.json
// Run: node scripts/fetch-stories-wave2-data.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const retrievedAt = "2026-12-12";
const regionToCode = new Map();
for (const name of readdirSync(path.join(root, "docs"))) {
  if (!/^data-note-batch-.*\.json$/.test(name)) continue;
  const data = JSON.parse(readFileSync(path.join(root, "docs", name), "utf8"));
  for (const e of data.articles || []) {
    const m = String(e.source_url || "").match(/country\/([A-Z]{3})\//);
    if (m && e.region) regionToCode.set(e.region, m[1]);
  }
}
const codeToRegion = new Map([...regionToCode.entries()].map(([r, c]) => [c, r]));
const codes = [...new Set(regionToCode.values())].sort();
console.log("countries:", codes.length);

const INDICATORS = [
  ["SI.POV.GINI", "Gini index", "index points"],
  ["IT.NET.USER.ZS", "Internet users", "% of population"],
  ["EG.ELC.ACCS.RU.ZS", "Electricity access, rural", "% of rural population"],
  ["EG.ELC.ACCS.UR.ZS", "Electricity access, urban", "% of urban population"],
  ["SN.ITK.DEFC.ZS", "Prevalence of undernourishment", "% of population"],
  ["BX.TRF.PWKR.DT.GD.ZS", "Personal remittances received", "% of GDP"],
  ["AG.LND.FRST.ZS", "Forest area", "% of land area"],
  ["HD.HCI.LAYS", "Learning-adjusted years of school", "years"],
  ["SE.SEC.ENRR", "Secondary school enrolment", "% gross"],
];
const GITERS = INDICATORS.map(function (d) { return { code: d[0], metric: d[1], unit: d[2] }; });
const round3 = (v) => Number(v.toFixed(3));
const articles = [];
for (const ind of GITERS) {
  const url = "https://api.worldbank.org/v2/country/" + codes.join(";") + "/indicator/" + ind.code + "?format=json&per_page=20000";
  const res = await fetch(url);
  if (!res.ok) throw new Error("WB fetch failed " + ind.code + " " + res.status);
  const json = await res.json();
  const rows = (json[1] || []).filter(function (r) { return r.value !== null && r.countryiso3code; });
  const byCode = new Map();
  for (const r of rows) {
    if (!byCode.has(r.countryiso3code)) byCode.set(r.countryiso3code, []);
    byCode.get(r.countryiso3code).push({ label: String(r.date), value: round3(r.value) });
  }
  let kept = 0;
  for (const [code, points] of byCode.entries()) {
    points.sort(function (a, b) { return a.label.localeCompare(b.label); });
    if (points.length < 2) continue;
    const region = codeToRegion.get(code) || code;
    articles.push({
      slug: "wb2-" + ind.code.toLowerCase().replaceAll(".", "-") + "-" + code.toLowerCase(),
      title: ind.metric + " in " + region,
      description: "",
      region: region,
      metric: ind.metric,
      unit: ind.unit,
      points: points,
      source_title: "World Bank Open Data",
      source_label: "World Bank Open Data",
      source_url: "https://api.worldbank.org/v2/country/" + code + "/indicator/" + ind.code + "?format=json",
      retrieved_at: retrievedAt
    });
    kept += 1;
  }
  console.log(ind.code, "countries kept:", kept);
}

// Ember electricity mix via Our World in Data stacked generation CSV (TWh).
const mixUrl = "https://ourworldindata.org/grapher/electricity-prod-source-stacked.csv?useColumnShortNames=true";
const mixRes = await fetch(mixUrl);
if (!mixRes.ok) throw new Error("Ember fetch failed " + mixRes.status);
const csvText = await mixRes.text();
const lines = csvText.split("\n").filter(Boolean);
const header = lines[0].split(",");
const col = {};
header.forEach(function (h, i) { col[h] = i; });
const SOURCES = [
  ["hydro_generation__twh", "Hydro"],
  ["wind_generation__twh", "Wind"],
  ["solar_generation__twh", "Solar"],
  ["bioenergy_stacked_generation__twh", "Bioenergy"],
  ["other_renewables_generation__twh", "Other renewables"],
  ["nuclear_generation__twh", "Nuclear"],
  ["gas_generation__twh", "Gas"],
  ["coal_generation__twh", "Coal"],
  ["oil_generation__twh", "Oil"]
];
const MIX = [["Austria", "AUT"], ["Germany", "DEU"], ["France", "FRA"], ["Poland", "POL"], ["United States", "USA"], ["China", "CHN"], ["India", "IND"], ["Indonesia", "IDN"]];
const mixCountries = {};
for (const [name, code] of MIX) {
  const yearly = new Map();
  for (let li = 1; li < lines.length; li += 1) {
    const f = lines[li].split(",");
    if (f[col.code] !== code) continue;
    const year = f[col.year];
    const vals = {};
    let total = 0;
    for (const [key, label] of SOURCES) {
      const raw = f[col[key]];
      const v = raw === "" || raw === undefined ? 0 : Number(raw);
      vals[label] = v;
      total += v;
    }
    if (total > 0) yearly.set(year, { total: total, sources: vals });
  }
  const years = [...yearly.keys()].sort();
  const latest = years[years.length - 1];
  const latestData = yearly.get(latest);
  const shares = {};
  for (const [label, v] of Object.entries(latestData.sources)) shares[label] = round3((v / latestData.total) * 100);
  const renewableLabels = ["Hydro", "Wind", "Solar", "Bioenergy", "Other renewables"];
  const renewableSharePoints = years.map(function (y) {
    const d = yearly.get(y);
    const ren = renewableLabels.reduce(function (acc, l) { return acc + d.sources[l]; }, 0);
    return { label: y, value: round3((ren / d.total) * 100) };
  }).filter(function (p) { return p.value > 0; });
  mixCountries[code] = {
    name: name,
    latestYear: latest,
    sourcesTwh: latestData.sources,
    totalTwh: round3(latestData.total),
    sharesPct: shares,
    renewableSharePoints: renewableSharePoints
  };
  articles.push({
    slug: "wb2-ember-renewable-share-" + code.toLowerCase(),
    title: "Renewable electricity share (Ember) in " + name,
    description: "",
    region: name,
    metric: "Renewable electricity share (Ember)",
    unit: "% of electricity generation",
    points: renewableSharePoints,
    source_title: "Ember via Our World in Data",
    source_label: "Ember via Our World in Data",
    source_url: "https://ourworldindata.org/grapher/electricity-prod-source-stacked",
    retrieved_at: retrievedAt
  });
  console.log("ember", code, "latest", latest, "renewable%", shares.Hydro + shares.Wind + shares.Solar + shares.Bioenergy + shares["Other renewables"]);
}

// CO2 per capita via OWID (Global Carbon Project).
const co2Url = "https://ourworldindata.org/grapher/co-emissions-per-capita.csv?useColumnShortNames=true";
const co2Res = await fetch(co2Url);
if (!co2Res.ok) throw new Error("OWID CO2 fetch failed " + co2Res.status);
const co2Lines = (await co2Res.text()).split("\n").filter(Boolean);
const co2ByCode = new Map();
for (let li = 1; li < co2Lines.length; li += 1) {
  const f = co2Lines[li].split(",");
  const code = f[1];
  if (!codes.includes(code)) continue;
  const year = Number(f[2]);
  const val = Number(f[3]);
  if (!year || year < 1990 || !Number.isFinite(val)) continue;
  if (!co2ByCode.has(code)) co2ByCode.set(code, []);
  co2ByCode.get(code).push({ label: String(year), value: round3(val) });
}
let co2Kept = 0;
for (const [code, pts] of co2ByCode.entries()) {
  pts.sort(function (a, b) { return a.label.localeCompare(b.label); });
  if (pts.length < 2) continue;
  const region = codeToRegion.get(code) || code;
  articles.push({
    slug: "wb2-owid-co2-per-capita-" + code.toLowerCase(),
    title: "CO2 emissions per capita in " + region,
    description: "",
    region: region,
    metric: "CO2 emissions per capita",
    unit: "metric tons per capita",
    points: pts,
    source_title: "Global Carbon Project via Our World in Data",
    source_label: "Global Carbon Project via Our World in Data",
    source_url: "https://ourworldindata.org/grapher/co-emissions-per-capita",
    retrieved_at: retrievedAt
  });
  co2Kept += 1;
}
console.log("owid co2 countries kept:", co2Kept);
writeFileSync(path.join(root, "docs/data-stories-wave2-input.json"), JSON.stringify({ articles: articles }, null, 2) + "\n");
writeFileSync(path.join(root, "data/ember-electricity-mix.json"), JSON.stringify({
  source: "Ember electricity generation by source (TWh), via Our World in Data grapher electricity-prod-source-stacked",
  sourceUrl: mixUrl,
  retrievedAt: retrievedAt,
  renewableDefinition: "Hydro + Wind + Solar + Bioenergy + Other renewables, as a share of the sum of all listed sources.",
  countries: mixCountries
}, null, 2) + "\n");
console.log("wrote wave2 input with", articles.length, "entries");
