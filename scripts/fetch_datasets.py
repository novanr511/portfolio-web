#!/usr/bin/env python3
"""Fetch five primary datasets, normalize them, and write provenance registry files."""
import csv, hashlib, json, urllib.request
from datetime import datetime
from pathlib import Path
import io
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
REG = ROOT / "data" / "registry"
DSETS = ROOT / "data" / "datasets"
UA = {"User-Agent": "research contact@example.com"}
RETRIEVED = "2026-11-30"
MONTHS = {"Januari":"January","Februari":"February","Maret":"March","April":"April","Mei":"May","Juni":"June","Juli":"July","Agustus":"August","September":"September","Oktober":"October","November":"November","Desember":"December"}

def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=45).read()

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def write_dataset(id, rows, source_url):
    DSETS.mkdir(parents=True, exist_ok=True)
    p = DSETS / (id + ".csv")
    with p.open("w", newline="", encoding="utf8") as f:
        w = csv.writer(f)
        w.writerow(["period", "value"])
        for period, value in rows:
            w.writerow([period, value])
    return p, sha(p)

def bi_rate():
    u = "https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx"
    t = pd.read_html(io.BytesIO(get(u)), flavor="lxml")[0]
    rows = []
    for _, r in t.iterrows():
        parts = str(r["Tanggal"]).split()
        if len(parts) < 3: continue
        parts[1] = MONTHS.get(parts[1], parts[1])
        iso = datetime.strptime(" ".join(parts), "%d %B %Y").date().isoformat()
        v = float(str(r["BI-Rate"]).replace(",", ".").replace("%", "").strip())
        rows.append((iso, v))
    rows.sort()
    return rows, u

def poverty_idn():
    u = "https://api.worldbank.org/v2/country/IDN/indicator/SI.POV.DDAY?format=json"
    d = json.loads(get(u))[1]
    rows = [(r["date"], float(r["value"])) for r in d if r.get("value") is not None]
    rows.sort()
    return rows, u

def gdp_deu():
    u = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp?lang=en&geo=DE&unit=CP_MEUR&na_item=B1GQ"
    d = json.loads(get(u))
    idx = {int(v): k for k, v in d["dimension"]["time"]["category"]["index"].items()}
    rows = [(idx[int(k)], float(v)) for k, v in d["value"].items()]
    rows.sort()
    return rows, u

def bls_cpi():
    u = "https://api.bls.gov/publicAPI/v1/timeseries/data/CUUR0000SA0"
    d = json.loads(get(u))
    out = []
    for r in d["Results"]["series"][0]["data"]:
        p = r.get("period", "")
        if not p.startswith("M") or p == "M13" or r.get("value") in (None, "-"): continue
        out.append((r["year"] + "-" + p, float(r["value"])))
    out.sort()
    return out, u

def eia_brent():
    u = "https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=RBRTE&f=D"
    t = pd.read_html(io.BytesIO(get(u)), flavor="lxml")[5]
    out = []
    for _, r in t.iterrows():
        vals = []
        for c in ["Mon", "Tue", "Wed", "Thu", "Fri"]:
            try:
                v = float(r[c])
                vals.append(None if pd.isna(v) else v)
            except Exception:
                vals.append(None)
        if all(v is not None for v in vals):
            out.append((str(r["Week Of"]), round(sum(vals) / len(vals), 3)))
    return out, u

SPECS = [
    dict(id="bi-rate", title="Bank Indonesia BI-Rate", domain="Macroeconomics", source_title="Bank Indonesia BI-Rate indicator", fetcher=bi_rate, unit="percent", frequency="policy meeting", geography="Indonesia", story="bi-rate-latest-cycles", license_note="Official public indicator. Cite Bank Indonesia and the retrieval date.", method_note="Policy rate at each announced decision date."),
    dict(id="world-bank-poverty-idn", title="Indonesia Extreme Poverty Headcount", domain="Demography", source_title="World Bank Open Data", fetcher=poverty_idn, unit="percent of population", frequency="annual survey year", geography="Indonesia", story="indonesia-extreme-poverty-world-bank", license_note="World Bank Open Data. Cite the indicator, country, year and retrieval date.", method_note="Poverty headcount ratio at 3.00 dollars a day, 2021 PPP."),
    dict(id="eurostat-gdp-deu", title="Germany GDP at Current Prices", domain="Macroeconomics", source_title="Eurostat", fetcher=gdp_deu, unit="million EUR", frequency="annual", geography="Germany", story="germany-gdp-eurostat", license_note="Eurostat open data. Cite the dataset and retrieval date.", method_note=" nama_10_gdp, geo DE, unit CP_MEUR, na_item B1GQ."),
    dict(id="bls-us-cpi", title="US Consumer Price Index, All Items", domain="Macroeconomics", source_title="US Bureau of Labor Statistics", fetcher=bls_cpi, unit="index", frequency="monthly", geography="United States", story="bls-us-cpi-series", license_note="BLS public API. Cite series ID CUUR0000SA0 and retrieval date.", method_note="Not seasonally adjusted all-items CPI, series CUUR0000SA0."),
    dict(id="eia-brent-weekly", title="Brent Spot Price, Weekly Average", domain="Energy", source_title="US Energy Information Administration", fetcher=eia_brent, unit="US dollars per barrel", frequency="weekly", geography="Global", story="eia-brent-weekly", license_note="EIA public data. Cite the series and retrieval date.", method_note="Average of complete Monday to Friday daily observations."),
]

REG.mkdir(parents=True, exist_ok=True)
checksums = {}
for spec in SPECS:
    rows, source_url = spec["fetcher"]()
    if len(rows) < 4: raise SystemExit("too few rows for " + spec["id"])
    path, digest = write_dataset(spec["id"], rows, source_url)
    checksums[spec["id"]] = digest
    entry = {
        "id": spec["id"],
        "title": spec["title"],
        "domain": spec["domain"],
        "source_title": spec["source_title"],
        "source_url": source_url,
        "retrieved_at": RETRIEVED,
        "license_note": spec["license_note"],
        "unit": spec["unit"],
        "frequency": spec["frequency"],
        "geography": spec["geography"],
        "period_start": rows[0][0],
        "period_end": rows[-1][0],
        "columns": [
            {"name": "period", "type": "string", "unit": "", "definition": "Source period label or ISO date"},
            {"name": "value", "type": "number", "unit": spec["unit"], "definition": spec["title"]},
        ],
        "file": "data/datasets/" + spec["id"] + ".csv",
        "checksum": digest,
        "stories": [spec["story"]],
        "method_note": spec["method_note"],
        "revision_note": "Revision history not checked beyond the retrieved source.",
    }
    (REG / (spec["id"] + ".json")).write_text(json.dumps(entry, indent=2) + "\n", encoding="utf8")
    print(spec["id"], len(rows), rows[0][0], rows[-1][0], digest[:12])
(ROOT / "data" / "checksums.json").write_text(json.dumps(checksums, indent=2) + "\n", encoding="utf8")
print("wrote", len(SPECS), "datasets")
