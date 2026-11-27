# DRAFT — Audit On-Domain: 13 Artikel Pendukung Panel Audit GEO

**Status:** draft untuk ditinjau owner. Read-only. Tidak ada kode yang diubah, tidak ada deploy.
**Tanggal:** 27 November 2026
**Lingkup:** artikel di `src/content/articles/` yang mendukung 10 pertanyaan di `docs/pertanyaan-audit-sederhana.md`.

## Catatan penting soal kata "audit"

Ini **audit kesiapan halaman**, bukan audit kutipan. Saya belum menanyakan pertanyaan itu ke AI engine, jadi saya **belum tahu** apakah website kita benar-benar dikutip. Yang saya periksa adalah: kalau engine itu datang, apakah halaman kita sudah mudah dipahami dan dikutip.

Bagian "tanya ke AI + catat jawaban" menyusul setelah panel di-freeze dan kamu setujui jadwal 3 harinya.

---

## Ringkasan temuan

| # | Temuan | Prioritas | Status |
| --- | --- | --- | --- |
| F1 | Judul ke-13 artikel berupa pernyataan editorial, bukan bahasa pertanyaan audiens | **P1** | Perlu keputusan |
| F2 | Paragraf pembuka sudah BLUF, tapi sebagian memakai istilah teknis lebih dulu sebelum jawaban polos | **P1** | Perlu keputusan |
| F3 | Tidak ada "Last reviewed" / changelog yang terlihat manusia di ke-13 artikel | **P1** | Murah, layak |
| F4 | `site.name` masih `"Novandri"`, byline dan `Person` schema `"Rachmadwipa Novandri"` | **P0** | Sudah diputuskan, belum diterapkan |
| F5 | `KeyFigures` tidak dipakai di artikel unggulan, padahal komponen ada dan angka ada | P2 | Opsional |
| F6 | Satu artikel bertanggal **2026-12-24** (masa depan relative ke hari ini) | Cek | Perlu konfirmasi |
| F7 | Main text tidak bergantung JS; tidak ada konten karton/"hypothetical" di sampel ini | ✅ | Aman |
| F8 | Tabel, blok kode, dan H2 berbentuk pertanyaan sudah umum | ✅ | Aman |

---

## F1 — Judul tidak menyerupai pertanyaan audiens

Ini temuan paling penting. Paper 2610.15033 menyebut **title match +14,1% per SD**, AUC 0,878, dan odds ×11,9 untuk dikutip sama sekali. Itu satu-satunya fitur halaman yang lolos lima uji robustness.

Perbandingan judul kita vs pertanyaan di panel:

| Pertanyaan panel | Judul artikel kita |
| --- | --- |
| How should you evaluate an AI agent beyond checking the final answer? | Agent Evaluation Examples: Score the Trajectory, Not Just the Answer |
| How do you diagnose a slow LCP without guessing? | Core Web Vitals: Diagnose LCP, INP, and CLS |
| What is data leakage in machine learning and how do you detect it? | Data Leakage in Machine Learning: The Information You Were Not Allowed to Have |
| How do you read a prediction interval without overclaiming? | Conformal Prediction: Prediction Intervals That Keep Their Promise |
| Which robots.txt rules matter for AI answer crawlers versus training crawlers? | robots.txt Is a Parsing Specification: The Rules Your Crawler Actually Follows |

Kesemua 13 judul berupa pernyataan. Hanya satu yang diawali "What" (`What a Real 404 Capture Tells You, and What It Does Not`).

**Catatan:** di `src/app/articles/[slug]/page.tsx`, `article.title` dipakai **baik untuk metadata/title tag maupun H1**. Jadi satu perubahan judul kena dua tempat sekaligus — tidak perlu edit dua kali.

**Rekomendasi (belum saya kerjakan):** jangan ganti ke 13 judul sekaligus. Pilih 3 artikel unggulan, uji judul baru yang menyerupai pertanyaan panel, lalu bandingkan di audit day-14/day-30. Sesuai prinsip edit minimal dari paper 2603.09296.

---

## F2 — Paragraf pembuka sudah baik, tapi kadang mulai dari istilah teknis

BLUF sudah ada di hampir semua artikel — ini bagus dan sesuai paper 2603.09296 (`bluf_optimization`).

Contoh yang sudah polos:
- *"Retrieval-augmented generation grounds a language model's answer in documents fetched at query time..."*
- *"A slow page has a layer, and the layer decides the fix."*

Contoh yang mulai dari istilah berat:
- *"Conformal calibration wraps a model's raw interval in a finite-sample coverage guarantee under exchangeability..."* — sementara pertanyaan panelnya adalah *"How do you read a prediction interval without overclaiming?"*
- *"Leakage is not a modelling bug; it is a mismatch between the information a model used and the information that existed when the prediction was made."* — ini sudah oke, tapi istilah "information sets" muncul segera setelahnya.

Paper 2610.15033: **best-paragraph match +15,5% per SD**. Ini bukan soal menambah kata, tapi memastikan paragraf terbaik memakai bahasa yang sama dengan pertanyaan.

**Rekomendasi:** tambahkan **satu kalimat jawaban polos di paling atas**, lalu biarkan kalimat teknis setelahnya. Edit minimal, tidak mengubah isi.

---

## F3 — Tidak ada "Last reviewed" yang terlihat pembaca

`dateModified` sudah ada di JSON-LD Article — ini sudah lebih baik dari kebanyakan situs (paper 2608.16824: hanya **19,6%** halaman live yang punya `dateModified` parseable).

Tapi tidak ada satu pun dari 13 artikel yang menampilkan "Last reviewed" / changelog secara terlihat. Padahal:
- Paper 2509.10762: **Metadata & Freshness `r=0,68`**, korelasi terkuat dari 16 pillar.
- Paper 2605.25517: timestamp terbaru adalah **gatekeeper** dengan OR >10k di semua model.

**Rekomendasi:** tambahkan satu baris kecil di header artikel — "Last reviewed: <tanggal>" — diambil dari frontmatter `updated`. Murah, dan tidak mengubah konten.

---

## F4 — Inkonsistensi nama (P0, sudah diputuskan)

```
src/lib/site.ts:2   name: "Novandri"
src/lib/site.ts:3   wordmark: "Novandri."
src/lib/site.ts:17  author.name: "Rachmadwipa Novandri"
src/lib/site.ts:18  author.penName: "Rachmadwipa Novandri"
src/lib/site.ts:5   title: "Rachmadwipa Novandri — Web Developer & SEO Specialist"
```

`site.name` dipakai sebagai `openGraph.siteName`, `metadataBase` template `%s — ${site.name}`, dan footer `© {site.year} {site.name}`. Jadi entity yang terlihat engine bisa "Novandri" di satu tempat dan "Rachmadwipa Novandri" di tempat lain.

Keputusan owner sudah bulat: **Rachmadwipa Novandri**. Belum saya terapkan karena diminta draft dulu.

---

## F5 — `KeyFigures` tersedia tapi tidak dipakai di artikel unggulan

Komponen `src/components/article-emphasis.tsx` sudah punya `KeyFigures` yang menempelkan **sumber di sebelah angka** — persis sesuai rekomendasi paper 2608.16824 soal citation hygiene (69,3% sitasi di halaman GEO bersumber LOW).

Tapi tidak satu pun dari 13 artikel memakainya. Padahal angka konkret tersedia:
- LCP 2,5 s / INP 200 ms / CLS 0,1
- studi Bitcoin 133 bulan
- audit 10 prompt
- 27,1× divergensi dua vendor analytics

Paper 2604.25707: angka/statistik menaikkan influence **+61,6%**. Angka sudah ada di prosa; yang bisa ditambahkan adalah **satu blok ringkas angka + sumber** di 3–4 artikel unggulan.

Prioritas P2 karena ini memperkuat kejelasan, bukan menggantikan F1/F2.

---

## F6 — Tanggal masa depan (perlu konfirmasi)

`src/content/articles/ai-crawler-posture-as-a-policy.mdx`
```
date: 2026-12-24
updated: 2026-12-24
```

Hari ini 27 November 2026. Artikel ini sudah masuk curated set dan tampaknya sudah terbit. Kalau ini jadwal publish yang tertunda, tanggalnya perlu disesuaikan; kalau memang disengaja, tidak masalah — tapi misinformasi tanggal adalah risiko trust kecil.

---

## F7 & F8 — Yang sudah aman

- **Main text tidak bergantung JS.** `src/app/articles/[slug]/page.tsx` merender `<Post />` langsung, tidak di dalam `Reveal`. `Reveal` sendiri punya fallback no-JS. Ini penting: paper 2610.15033 menemukan main text bergantung JS **−10,6%** pada Gemini.
- **Tidak ada konten "hypothetical/illustrative"** di 13 artikel ini. Dua kecocokan kata "synthetic" ternyata sah: merujuk ke *synthetic prompts* di SWE-bench dan *synthetic lab run* di Lighthouse.
- **Tabel dan blok kode** hadir di sebagian besar artikel — mendukung genre bukti *comparison* dan *code* dari paper 2604.25707 (+55,3% dan +76,9%).
- **H2 berbentuk pertanyaan** ada 2–10 per artikel, jadi `FAQPage` JSON-LD ter-generate. Pertahankan untuk hygiene, tapi **jangan dihitung sebagai lever lift** (paper 2610.15033: FAQ ×0,93 pada rank retrieval yang sama).

---

## Urutan usulan (semua belum saya kerjakan)

1. **F4** — terapkan nama final `Rachmadwipa Novandri` ke `site.ts` (butuh persetujuan eksplisit kamu untuk menyentuh kode).
2. **F6** — konfirmasi tanggal artikel crawler posture.
3. **F3** — tambah "Last reviewed" di header artikel (perlu edit template + frontmatter sudah ada).
4. **F1 + F2** — uji 3 judul/lead artikel unggulan, bukan 13 sekaligus; ukur di day-14/day-30.
5. **F5** — tambah `KeyFigures` di 3–4 artikel unggulan.

Belum ada upload/deploy. Belum ada file kode yang diubah.
