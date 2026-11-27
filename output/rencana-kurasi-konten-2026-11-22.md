# Rencana Kurasi Konten — 1.004 → ~40 Artikel

**Tanggal:** 2026-11-22
**Tujuan:** Mengubah pabrik konten menjadi portofolio otoritas yang bisa dikutip (GEO), dipercaya (E-E-A-T), dan benar-benar mendukung pencarian kerja / klien di bidang web + SEO + data/AI.
**Prinsip utama:** Kurang artikel, lebih banyak bukti. Setiap artikel yang tersisa harus bisa dijawab dengan pertanyaan: *"apakah ini hanya bisa ditulis oleh Novandri?"* Kalau tidak, matikan.

---

## 1. Keputusan inti (jangan dinegosiasi)

| Keputusan | Detail |
|---|---|
| **Stop produksi** | Tidak ada artikel baru sampai Phase 3 selesai. Template `<Lead>/<KeyPoint>/<Trap>/<PullQuote>` tidak dipakai lagi sebagai resep. |
| **4 klaster saja** | Technical SEO & Crawlability · AI Search/GEO · RAG & Evaluation · Proof/Build Logs. Career masuk sebagai lapisan E-E-A-T, bukan klaster tersendiri. |
| **Target final** | 8 pillar + 16 supporting + 8 AEO + 6 proof = **38 artikel/halaman**. Boleh 40, jangan lebih. |
| **Sisanya ~966** | `noindex, follow` dulu (reversible), lalu hapus/301 setelah 60 hari kalau tidak ada traffic yang membela mereka. |
| **Taxonomy** | 810 tag → 10 topik kanonik. Buang `Verified`, `Method`, `Explanation`, `Quality`, `Best practices`, dan semua variasi huruf. |

Mengapa 966 dimatikan bukan "diperbaiki": memperbaiki 1.000 artikel butuh waktu yang sama dengan menulis 40 artikel yang benar, tapi hasilnya tetap 1.000 halaman tanpa bukti. Tidak ada alasan bisnis untuk mempertahankan artikel tentang *hospitality at scale* di portofolio web developer Jakarta.

---

## 2. Daftar PILLAR — 8 artikel (tulis ulang dari nol)

Ini aset utama. Tiap pillar: 2.000–3.000 kata, **minimal satu angka/dataset dari project BTC atau WordPress**, sumber eksternal spesifik (bukan homepage), tanggal `updated`, dan `FAQPage` schema.

| # | Slug | Kenapa dipertahankan | Bukti yang harus disisipkan |
|---|---|---|---|
| P1 | `how-crawlers-actually-fetch-pages-protocol-limits-and-caching` | Menjadi fondasi klaster SEO. 2.548 kata sudah ada. | Tambahkan log Googlebot nyata dari server sendiri (ada artikel `server-logs-for-seo-see-what-googlebot-requests` untuk diambil datanya). |
| P2 | `http-status-codes-for-seo-diagnose-200-redirects-404-5xx` | 2.803 kata, paling komprehensif. | Tabel status code dari 1.004 halaman yang baru di-noindex — kasus nyata soft-404. |
| P3 | `measuring-geo-what-you-can-actually-count` | Satu-satunya artikel GEO sejati di situs. | Uji 10 prompt manual di ChatGPT/Perplexity: sebutkanNovandri, tidak disebut, salah atribusi. Publikasikan angkanya. |
| P4 | `llms-txt-robots-txt-and-ietf-drafts-sorting-ai-file-formats-by-evidence` | Menjembatani SEO↔GEO. 2.487 kata. | Tunjukkan secara live: 1.004-entri llms.txt vs 40-entri versi kurasi. Ini eksperimen A/B yang bisa Anda klaim. |
| P5 | `rag-explained` | Sudah paling dalam dan paling sering di-link. | Hubungkan ke RAG research agent di project BTC — komponen yang benar-benar Anda bangun. |
| P6 | `classification-metrics-beyond-accuracy` | Jembatan langsung ke BTC case study. | Pakai angka nyata: 92,5% akurasi model kalah oleh rule `sign(mtd_ret)` 94,0%; Holm p=1,0. |
| P7 | `data-leakage-in-machine-learning` | Juga di-link dari BTC. | Pakai audit pengetahuan: 3 bulan dibuang karena konflik tanda harga, 71 event, release dating CPI +15d. |
| P8 | `conformal-prediction-and-prediction-intervals` | Menutup klaster evaluation dengan eksperimen nyata. | Pakai hasil Anda: conformal quantile regression kalah dari Gaussian baseline yang dikalibrasi. |

**Catatan penting:** P6–P8 adalah satu-satunya artikel di seluruh situs yang bisa diisi dengan data eksperimen asli. Itulah alasan mereka diprioritaskan. Jangan tulis pillar baru sebelum ketiga artikel ini selesai.

---

## 3. SUPPORTING — 16 artikel (pertahankan, potong 30–40%, tulis ulang...)

Artikel ini mendukung pillar. Tetap pakai slug yang ada (jangan ubah URL), tapi hapus semua kalimat "as the X article warns/requires/argues".

### Klaster Technical SEO (7)
- `discovered-crawled-rendered-indexed-why-stages-differ`
- `robots-txt-is-a-parsing-specification-the-rules-your-crawler-follows`
- `ai-crawlers-are-not-googlebot-governing-crawlers-you-do-not-control`
- `canonical-tags-and-duplicate-urls-signals-not-commands`
- `google-search-console-for-technical-seo-a-diagnostic-workflow`
- `seo-regression-tests-in-cicd-catch-errors-before-release`
- `wordpress-technical-seo-from-permalink-to-html-response`

### Klaster Web Performance (3)
- `core-web-vitals-diagnose-lcp-inp-cls`
- `web-performance-from-dns-to-browser-find-the-slow-layer`
- `how-to-get-inp-optimization-right`

### Klaster AI Search / GEO (3)
- `keyword-research-for-ai-search-answers`
- `ai-search-and-technical-seo-what-website-owners-should-do`
- `e-e-a-t-in-practice` — **tulis ulang total**. Judul sementara: *"E-E-A-T: Apa yang Saya Pelajari Setelah Menerbitkan 1.004 Artikel Tanpa Bukti"*. Ini akan menjadi artikel paling kuat di situs karena Anda benar-benar melakukannya.

### Klaster RAG & Evaluation (3)
- `vector-databases-embeddings-ann-search-and-rag-applications`
- `agent-evaluation-examples`
- `time-series-forecasting-arima-prophet-and-deep-learning-models`

**Yang sengaja dibuang meski mirip:** `featured-snippets-*` (3 versi → 1 AEO), `internal-linking-*` (3 versi → 1), `lazy-loading-*` (4 versi → 0, tidak ada bukti original), `inp-optimization-*` (4 versi → 2), `5xx-errors-*` (3 versi → 1). Jangan pertahankan variasi format dari topik yang sama.

---

## 4. AEO QUICK ANSWERS — 8 artikel (format Q&A + FAQPage schema)

Ambil yang sudah berformat "Common questions", tulis ulang sebagai Q&A eksplisit (H2 = pertanyaan, jawaban 40–60 kata tepat di bawahnya), lalu tambahkan `FAQPage` JSON-LD.

| Slug | Status |
|---|---|
| `5xx-errors-common-questions` | existing → rewrite |
| `consent-mode-common-questions` | existing → rewrite |
| `inp-optimization-common-questions` | existing → rewrite |
| `internal-linking-common-questions` | existing → rewrite |
| `robots-txt-vs-noindex-vs-sitemap` | existing → rewrite jadi Q&A |
| `structured-data-and-schema-org-what-it-can-and-cannot-do` | existing → rewrite jadi Q&A |
| `/articles/ai-search-common-questions` | **baru** |
| `/articles/llms-txt-common-questions` | **baru** |

---

## 5. PROOF — 6 halaman (E-E-A-T inti)

| # | Halaman | Status | Catatan |
|---|---|---|---|
| B1 | `/projects/btc-monthly-ml` | sudah ada | Perpanjang: tambahkan screenshot 193-check audit & RAG agent. |
| B2 | `/projects/maison-wordpress-theme` | sudah ada | Tambahkan angka WCAG audit, bukan cuma klaim "WCAG 2.2 AA". |
| B3 | `/projects/rag-research-agent` | **baru** | Pisahkan RAG agent dari BTC case study jadi build log mandiri. |
| B4 | `/projects/seo-content-curation` | **baru** | Dokumentasikan kurasi ini: sebelum/sesudah, 1.004 → 38, GSC impressions. Ini case study SEO paling jujur yang bisa Anda punya. |
| B5 | `/about` | ada → perkuat | Sertakan link ke 4 bukti di atas. Satu nama saja: **Rachmadwipa Novandri**. |
| B6 | `/articles/why-i-killed-966-articles` | **baru** | Esai first-hand: kenapa produksi massal gagal, apa yang Anda salah pahami tentang E-E-A-T. Ini yang akan dikutip orang. |

---

## 6. Aturan matikan (untuk 966 sisanya)

1. Tambahkan field `status: published | draft | archived` ke `Article` di `src/lib/articles.ts`.
2. `getSortedArticles()` hanya mengembalikan `status === "published"`. Otomatis: sitemap, RSS, llms.txt, llms-full.txt, homepage, dan /articles ikut bersih — tidak ada edit manual per endpoint.
3. Untuk artikel yang masih relevan tapi lemah → `status: archived` + `noindex, follow` (lewat meta di `[slug]/page.tsx`).
4. Untuk artikel di luar klaster (finance, retail, HR, agriculture, hospitality, crypto, dll.) → `status: archived` lalu 301 ke pillar terdekat. Kalau tidak ada pillar yang relevan → 410.
5. **Jangan** membiarkan 966 halaman tetap `index` sambil "diperbaiki vertikal". Itu mempertahankan risiko scaled content abuse selama berbulan-bulan.

### Daftar klaster yang dimatikan massal (contoh, bukan semua)
- Keuangan & investasi: ~155 artikel bertag Finance + Investing → semua.
- Retail, hospitality, agriculture, logistics, manufacturing, healthcare: ~200 → semua.
- HR, career generik, management, consulting: ~120 → pertahankan 3 saja untuk B5/B6.
- AI vertical "X for [industry]": ~90 → semua, kecuali RAG agent.
- Variasi format (costs/metrics/hype/checklist/pitfalls) dari topik yang sudah dipilih → ~60 → gabung ke pillar.

---

## 7. Perbaikan teknis yang harus menyertai kurasi

Ini bukan opsional — kalau tidak dilakukan, 38 artikel bagus tetap berada di situs yang cacat.

| # | Perbaikan | File |
|---|---|---|
| T1 | Hapus `connection()` + Fisher-Yates shuffle. Render daftar artikel statis; filter klien hanya enhancement. | `src/app/articles/page.tsx` |
| T2 | Collapse 21 duplicate slug kategori & buang tag meta dari public taxonomy. | `src/lib/articles.ts`, `src/app/page.tsx`, `src/app/articles/page.tsx` |
| T3 | Ubah judul homepage jadi ≤60 char; description ≤160 char. Contoh: `Novandri R. — Web Developer & SEO Specialist, Jakarta`. | `src/lib/site.ts` |
| T4 | Satukan nama entity: `Rachmadwipa Novandri` di Person, publisher, author, byline, dan `@id`. | `src/lib/site.ts`, `src/app/layout.tsx`, `src/app/articles/[slug]/page.tsx` |
| T5 | Tambah `FAQPage` + `HowTo` schema di artikel yang sesuai. | `src/app/articles/[slug]/page.tsx` |
| T6 | Consent Mode v2 + halaman `/privacy`. | `src/app/layout.tsx`, halaman baru |
| T7 | `llms.txt` jadi 40 entri kurasi; `llms-full.txt` di-generate saat build + `Cache-Control`. | `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts`, `next.config.ts` |
| T8 | Robots: izinkan `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`; **blokir** `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Applebot-Extended` untuk training, dan `Disallow: /keystatic`. | `src/app/robots.ts` |
| T9 | Hapus resep emphasis dari `docs/article-emphasis-standard.md` atau tandai `DEPRECATED`. | docs |

---

## 8. Urutan eksekusi (6 minggu)

| Minggu | Fokus | Keluarannya |
|---|---|---|
| **0** (2 hari) | Freeze produksi. Tambah `status` field. Set semua ke `archived`, lalu aktifkan 38 ke `published`. | Situs hanya menampilkan 38 artikel. Risiko langsung turun. |
| **1** | T1–T4, taxonomy collapse, redirect 21 slug duplikat. | /articles statis, title/desc/entity bersih. |
| **2** | Tulis ulang P6, P7, P8 (BTC evidence). | 3 pillar dengan data asli. |
| **3** | P1–P5 + B6 (esai kurasi). | 6 konten inti selesai. |
| **4** | 16 supporting + 8 AEO + FAQPage/HowTo. | ~38 artikel aktif. |
| **5** | B3, B4, B5; T5–T9; redirect final; ajukan re-crawl di GSC. | Situs final. |
| **6** | Monitor: Coverage, Manual Actions, impressions per klaster, uji 10 prompt AI search. | Laporan sebelum/sesudah untuk B4. |

---

## 9. Indikator berhasil

- Halaman terindeks: ~1.010 → ~45 (target, ini **bukan** penurunan performa).
- GSC: impressions per klaster naik, bukan total impressions. Total akan turun dulu — itu wajar dan disengaja.
- Nol manual action.
- ≥3 dari 10 prompt uji AI search menyebut "Novandri" atau mengutip `/projects/btc-monthly-ml`.
- Tidak ada lagi kalimat "as the [nama] article warns" di mana pun.

---

## 10. Kalimat terakhir

Konten yang Anda hapus bukan kerugian. Itu biaya sekolah. Artikel P6–P8 plus B6 adalah bukti bahwa Anda sudah belajar — tinggal berani menekan tombol `archived` pada sisanya.
