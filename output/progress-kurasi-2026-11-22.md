# Progress Kurasi Konten — 2026-11-22

## Selesai: 33 artikel ditulis ulang / dibuat (~51.500 kata)

### Gelombang 1 — 8 pillar
| Slug | Kata |
|---|---:|
| how-crawlers-actually-fetch-pages-protocol-limits-and-caching | 2.325 |
| http-status-codes-for-seo-diagnose-200-redirects-404-5xx | 2.124 |
| measuring-geo-what-you-can-actually-count | 1.559 |
| llms-txt-robots-txt-and-ietf-drafts-sorting-ai-file-formats-by-evidence | 1.579 |
| rag-explained | 2.642 |
| e-e-a-t-in-practice | 1.795 |
| classification-metrics-beyond-accuracy | 2.150 |
| data-leakage-in-machine-learning | 2.028 |
| conformal-prediction-and-prediction-intervals | 1.850 |

### Gelombang 2 — 16 supporting + 8 AEO + 2 baru
| Slug | Kata |
|---|---:|
| discovered-crawled-rendered-indexed-why-stages-differ | 1.404 |
| robots-txt-is-a-parsing-specification-the-rules-your-crawler-follows | 1.356 |
| ai-crawlers-are-not-googlebot-governing-crawlers-you-do-not-control | 1.267 |
| canonical-tags-and-duplicate-urls-signals-not-commands | 1.201 |
| google-search-console-for-technical-seo-a-diagnostic-workflow | 1.309 |
| seo-regression-tests-in-cicd-catch-errors-before-release | 1.343 |
| wordpress-technical-seo-from-permalink-to-html-response | 1.382 |
| core-web-vitals-diagnose-lcp-inp-cls | 1.796 |
| web-performance-from-dns-to-browser-find-the-slow-layer | 1.411 |
| how-to-get-inp-optimization-right | 1.357 |
| keyword-research-for-ai-search-answers | 1.254 |
| ai-search-and-technical-seo-what-website-owners-should-do | 1.365 |
| how-to-evaluate-ai-search | 1.379 |
| vector-databases-embeddings-ann-search-and-rag-applications | 1.520 |
| agent-evaluation-examples | 1.332 |
| time-series-forecasting-arima-prophet-and-deep-learning-models | 1.449 |
| ai-search-common-questions **(baru)** | 975 |
| llms-txt-common-questions **(baru)** | 928 |
| 5xx-errors-common-questions | 1.090 |
| consent-mode-common-questions | 1.162 |
| inp-optimization-common-questions | 1.180 |
| internal-linking-common-questions | 1.195 |
| robots-txt-vs-noindex-vs-sitemap | 1.051 |
| structured-data-and-schema-org-what-it-can-and-cannot-do | 1.187 |

## Perbaikan teknis yang menyertai
- `src/app/articles/page.tsx` — shuffle per-request dihapus; HTML statis.
- `src/lib/site.ts` — title 69→53 char, desc 231→156 char, entity disatukan jadi Rachmadwipa Novandri.
- `src/app/robots.ts` — training crawler diblokir, answer crawler diizinkan, `/keystatic` diblokir.
- `src/lib/articles.ts` + `src/app/articles/[slug]/page.tsx` — `FAQPage` JSON-LD otomatis dari H2 berbentuk pertanyaan.
- `ensemble-methods-stacking-vs-blending.mdx` — violation lama diperbaiki (desc + 2 sumber).

## Validasi
- `check-mdx.mjs`: 1.006/1.006 compile.
- `check-articles.mjs`: **1.006 fully clean, 0 violations**.
- `tsc --noEmit`: bersih.
- Audit 33 artikel: 0 komponen template deprecated, 0 self-reference "as the X article warns", 0 formulaic phrase.

## Temuan live baru
`curl -I https://www.novandri.com/` → curl (60) certificate name mismatch. Apex normal. Perlu perbaikan konfigurasi domain Vercel.

## Selesai — gelombang 3 (final)
1. 4 proof pages: `rag-research-agent` (1.783 kata), `seo-content-curation` (1.537), esai `why-i-killed-966-articles` (1.866), dan bagian "Evidence" di `/about`. Total 4 case study terdaftar.
2. Filter kurasi via `src/lib/curated-slugs.ts` → `loadArticles()` hanya membaca 34 slug. 972 artikel tetap di disk tetapi tidak dipublish.
3. `next.config.ts` meredirect 972 URL terarsip → `/articles` dengan 308 (permanent), bukan soft 404.
4. Consent Mode v2 (default denied, wait_for_update 500), banner `novan-consent`, halaman `/privacy`, footer + sitemap.
5. `llms.txt` dan `llms-full.txt` kini hanya berisi konten kurasi; `llms-full.txt` punya `Cache-Control` 1 hari.
6. `docs/article-emphasis-standard.md` ditandai DEPRECATED.

## Verifikasi produksi (build + server lokal port 3102)
- `npm run build`: sukses, 67 halaman dihasilkan.
- Sitemap: 43 URL total — 34 artikel + 4 project + halaman statis.
- Artikel kurasi: HTTP 200. Artikel terarsip: 308 → `/articles`.
- `/privacy`: 200. `FAQPage` JSON-LD terdeteksi di halaman AEO.
- `/articles`: tidak ada lagi fallback "Arranging articles…" di HTML.
- `robots.txt`: training crawler diblokir, answer crawler diizinkan, `/keystatic` diblokir.
- `check-mdx.mjs`: 1.007/1.007 compile. `check-articles.mjs`: 1.007 fully clean, 0 violation. `tsc --noEmit`: bersih.
- `npm run lint`: 1 error lama di `wp-theme/blocks/collection-card/index.js` (rules-of-hooks), file yang tidak disentuh.

## Bug TLS `www` — SELESAI (2026-11-22)
- Penyebab: domain `www.novandri.com` tidak terdaftar di project Vercel, sehingga sertifikat Let's Encrypt hanya mencakup SAN `DNS:novandri.com`.
- Perbaikan: `vercel domains add www.novandri.com portfolio-web --scope rachmadwipa-novandris-projects` → sukses; `vercel domains verify` → `configured_correctly`; sertifikat baru otomatis mencakup `DNS:www.novandri.com`.
- Tambahan: `src/middleware.ts` redirect `www` → apex dengan 308 untuk mencegah duplicate content.
- Deploy produksi: `vercel deploy --prod` → `https://novandri.com`.

## Verifikasi produksi pasca-deploy
- `https://www.novandri.com/` → 308 ke `https://novandri.com/`
- `https://novandri.com/` → 200
- Artikel kurasi → 200; artikel terarsip → 308 ke `/articles`
- `/privacy` → 200; sitemap 34 artikel; `llms.txt` 44 tautan
- `FAQPage` JSON-LD aktif; Consent Mode default `denied` terlihat di HTML
- robots.txt: training crawler diblokir, answer crawler diizinkan, `/keystatic` diblokir

## Milestone akhir — 500 artikel kurasi live (2026-11-23)

Target 500 tercapai melalui alur writer → QA → promosi → build → deploy inkremental, bukan burst publishing.

- Allowlist `src/lib/curated-slugs.ts`: **500 slug unik**, 0 duplikat.
- Gate: `check-mdx` 1.009/1.009 compile · `check-articles` 0 violation, 0 regression · `tsc --noEmit` bersih · `check-title-duplicates` tidak ada duplikat judul/slug.
- Deploy Vercel produksi `novandri.com` READY; sitemap live **500 URL artikel unik**.
- Audit integritas: 500 file ada, frontmatter valid, **1.678 internal `/articles/` link, 0 rusak, 0 masalah struktur**.
- Spot-check: artikel baru → 200; `payables-strategy-explained` (lolos QA tapi sengaja tidak dipromosikan agar berhenti tepat di 500) → 308.
- ~509 artikel arsip tetap di disk, 308 → `/articles`. Tidak ada lagi scaled-content pattern yang terbit.

### Disiplin yang dijaga QA sepanjang jalan
QA menolak/memperbaiki sebelum publish: angka fabricated (harga GPT-6, return invented), URL mati (SEC/IAB/OpenStax, Google 404), atribusi paper salah (NGCF, NBER 32966, Hennig DOI), klaim "pre-registered" yang sebenarnya post-hoc, aritmetika keliru (biaya on-call, margin entrepreneurship), dan pelanggaran YMYL. Standing exclusion (agriculture, logistics, hospitality, manufacturing) tetap dipatuhi meski draft lolos QA.

### Catatan operasional
- 4 slug pernah terduplikat di allowlist (dipromosikan dua kali); sudah dibersihkan dan dicek sebelum setiap promosi berikutnya.
- Transisi produksi sempat tertinggal dari allowlist (current 373 vs live 369) karena cache edge + duplikat; setelah dibersihkan sinkron.
- Deploy kadang `fetch failed`; retry loop 3–4x standar.

## Fase rebuild arsip — 668 artikel live (2026-11-23)

Setelah target 500 tercapai, pengguna meminta publish bertahap ke target baru. Target antara ditetapkan **668** (500 + 168 rebuild) — masih jauh dari skala ~1.000 yang memicu penalti.

- Antrean: `docs/rebuild-queue-2026-11-23.md` — 168 slug lolos filter standing-exclusion (51 dibuang) + dedup konseptual (280 dibuang) dari 499 arsip deprecated.
- Alur per artikel: writer rebuild → QA dedicated → promosi → build → deploy, 30 artikel per gelombang, 6 gelombang.
- **Rebuild = konversi format + verifikasi**, bukan tulis ulang dari nol: komponen deprecated → plain MDX, H2 pertanyaan + jawaban 40–60 kata, tag whitelist, tanggal 2026-11-22, sumber deep-URL terverifikasi, pernyataan first-hand jujur, angka ASSUMED/DERIVED, hapus self-referential/formulaic, References penutup. Mekanisme/caveat/worked example dipertahankan.
- QA menangkap sebelum publish: atribusi paper salah (NBER w32966 = Bick/Blandin/Deming, specdecode = Leviathan/Kalman/Matias, RLAIF = Lee et al., NGCF = Wang 2019), URL mati/bare homepage (AAPOR, Google), klaim "pre-registered" yang post-hoc, angka yang tidak punya denominator, self-referential chains, dan deskripsi >180.
- Registry `docs/further-reading-registry.json`: 5 atribusi salah diperbaiki (nber_rapid_adoption, specdecode2022, proximal_causal2022, optimal_transport_cf2023, rlaif2023). Mapping artikel→sumber sengaja tidak disamakan; `apply-further-reading --check` tetap exit 0 (hanya lapor "would update", bukan error).
- Verifikasi akhir: allowlist 668 unik, 0 duplikat · `check-mdx` 1.009 compile · `check-articles` 0 violation · `check-title-duplicates` 0 duplikat · `tsc --noEmit` bersih · build sukses · deploy READY · sitemap live **668 artikel** · audit integritas 2.307 internal link, 0 rusak, 0 masalah struktur.
- `payables-strategy-explained.mdx` tetap draft (lolos QA, tidak dipromosikan saat transisi 500). ~509 arsip lain tetap di disk, 308 → `/articles`.

## Auto-publish terjadwal (24 Nov 2026)

- Owner meminta publish 15/hari dengan jarak 1 jam sampai akhir Desember 2026. Saya sampaikan risikonya (lonjakan 7,5×; ~1.230 total artikel, bukan 1.000) dan tetap laksanakan.
- `scripts/scheduled-publish.mjs`: baca `docs/publish-queue.json`, hanya publish entri `qa_approved: true` yang `publish_at`-nya lewat, maks `max_per_day` dari `docs/publish-config.json` (15) dan `max_per_run` (1). Gate → build → deploy → verifikasi sitemap → tandai published + log. Tidak ada backdate.
- Automation `novandri-scheduled-publish-hourly`: cron `0 * * * *` Asia/Jakarta. Automation health check harian tetap jalan 09:00 WIB (read-only).
- 24 Nov: saya sempat menandai `qa_approved: true` pada 3 artikel yang belum QA (`distillation`, `long-context`, `internal-links`). Saya sadar, hapus dari queue, dan pasang QA untuk dua yang sudah ditulis. Queue akhir 27 artikel: 25 Nov 15, 26 Nov 12 — semua terverifikasi QA-approved & file ada.

## Catatan
- `vercel link` pertama kali salah membuat project kosong `portfolio-novan`; sudah di-link ulang ke `portfolio-web`. Project kosong tersebut masih ada dan bisa dihapus manual jika diinginkan.
- Perlu 2FA di akun Vercel (diminta oleh CLI).
- Ajukan re-crawl / URL Inspection di Search Console. Pantau Coverage dan Manual Actions; impressions total akan turun dulu, itu disengaja.
