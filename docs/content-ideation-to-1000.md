# Content Ideation to 1,000 — 24 November 2026

## Tujuan & batas

Dari **668** artikel live ke **1.000** = **+332 artikel**.

**Tanggal publish:** tidak ada backdate, tidak ada tanggal palsu. Artikel ditulis dan dipublish bertahap dengan ritme nyata **8–12 artikel/minggu** (~34–43 minggu, sekitar 8–10 bulan). Tanggal tersebar karena memang dipublish bertahap — bukan karena diatur agar terlihat alami. Backdate justru berisiko memicu penalti scaled-content yang sedang kita hindari.

**Standing exclusion tetap berlaku:** agriculture, logistics, hospitality, manufacturing, retail, travel, supply-chain, e-commerce operations. 55 artikel kategori Retail dan 20+ slug eksklusi lain **tidak** masuk ideasi ini.

**Aturan baru dari hasil audit manual 24 Nov:** opening claim-first, bukan "I have never run X / I have no data". Studi kasus yang dipakai hanya yang nyata (curation 1,004→curated, BTC 92.5%vs94.0% Holm p=1.0, RAG number_audit 193 checks, TLS www→apex 308). Angka pihak ketiga selalu `source-reported` + tanggal + URL.

---

## Sumber ide

| Sumber | Jumlah layak | Catatan |
|---|---|---|
| `docs/article-title-registry.json` — planned/backlog/title_bank_2 | **248** | Sudah difilter published + exclusion |
| Riset `docs/content-research-2026-11-24.md` (Semrush, Ahrefs, Make) | **14** | 7 ide prioritas + 7 variasi UGC/kreator/mention |
| Ide turunan celah topik (bagian 3–8) | **70** | AI 18, SEO 14, Marketing 14, Finance 11, Career 9, Tech 4 |
| **Total** | **332** | Tersimpan di `docs/article-titles-to-1000.json` |

**Status: rencana judul, bukan artikel terbit.** 332 slug ini belum ada di allowlist dan belum dipublish. Sudah diverifikasi: 0 duplikat, 0 tabrakan dengan 668 artikel live. Publish bertahap ke depan sesuai jadwal bagian 9.

---

## 1. Registry siap pakai — 248 artikel

Distribution: Finance 61 · Technology 49 · Marketing 46 · AI 40 · Career 37 · Uncategorized 15.

Daftar lengkap ada di registry dengan ID `N-xxx`, `B-xxx`, `T-xxx`. Pilih dalam urutan ini:

1. **Planned (N-xxx)** — sudah dirancang sebagai artikel baru, prioritas tertinggi.
2. **High-traffic backlog (B-xxx)** — judul bernilai pencarian tinggi, prioritas kedua.
3. **Title bank 2 (T-xxx)** — pilih yang tidak bertabrakan dengan 668 artikel existing (cek slug overlap sebelum promosi).

Contoh yang sudah masuk: `tool-calling-reliability-when-function-calls-fail-in-agent-systems`, `how-to-reduce-hallucinations-in-llm-applications`, `data-curation-for-llm-pretraining-deduplication-and-quality`, `reward-models-and-their-failure-modes`, `ci-cd-pipelines-metrics-that-matter`.

---

## 2. Dari riset konten — 7 ide (sudah divalidasi)

Lihat `docs/content-research-2026-11-24.md` untuk angka & URL lengkap.

| # | Slug usulan | Desk | Sudut (bukan copy) |
|---|---|---|---|
| R1 | `what-ai-citations-actually-prove` | Tech/Business | Sitasi ≠ sebab ≠ klik. +52% Google/−44% ChatGPT (Semrush), AI referral 0.14% |
| R2 | `why-a-single-citation-check-misleads` | Tech | Stabilitas: 50–83% hilang hari ke-2, ~75% kembali (Ahrefs 37,5k sitasi) |
| R3 | `which-mentions-track-ai-visibility` | Business | Reddit 0.75, webpage 0.70, news 0.67 — korelasi ≠ sebab (Ahrefs 260M prompt) |
| R4 | `ai-overviews-on-commercial-searches-what-changes` | Business | Coverage 45.75%→88%; rank ≠ dideskripsikan benar (Semrush 400 keyword) |
| R5 | `agentic-frameworks-what-the-team-actually-decides` | Tech | Siapa pegang state, siapa boleh panggil aksi, di mana batasnya (Make) |
| R6 | `profit-not-revenue-as-the-optimization-target` | Business | Net profit per order sbg conversion value — hypothetical, bukan tutorial tool |
| R7 | `bluf-as-a-testable-claim` | Ideas | Kalimat pertama harus bisa diuji, bukan sekadar ringkas |

---

## 3. AI & LLM — 18 ide baru

Mengisi celah yang belum ada di 668 artikel. Semua claim-first, angka source-reported/ASSUMED.

| # | Slug usulan | Sudut |
|---|---|---|
| A1 | `tool-calling-reliability-under-retries` | Idempotency & duplicate effect saat function call diulang |
| A2 | `context-window-budget-as-a-decision` | Berapa konteks yang dibutuhkan vs biaya, bukan "semakin panjang semakin baik" |
| A3 | `retrieval-groundedness-checks-that-fail` | Kapan pengecekan groundedness lolos tapi jawaban tetap salah |
| A4 | `why-a-lower-accuracy-model-can-win-a-task` | Akurasi bukan utilitas; baseline & biaya kesalahan |
| A5 | `inference-cost-per-decision-not-per-token` | Satuan biaya yang dipakai untuk memutuskan, bukan untuk menagih |
| A6 | `when-a-cache-hits-but-the-answer-is-stale` | Cache hit ≠ jawaban masih benar |
| A7 | `evaluation-sets-that-drift` | Set evaluasi yang berubah seiring konten produksi |
| A8 | `abstention-as-a-product-decision` | Kapan model sebaiknya menjawab "tidak tahu" |
| A9 | `reasoning-traces-as-evidence-not-explanation` | Jejak reasoning tidakfaithful; jangan dipakai sbg penjelasan |
| A10 | `multi-agent-handoff-loss` | Informasi hilang diSerahkan antar agent |
| A11 | `model-routing-under-uncertainty` | Aturan routing sebelum melihat hasil |
| A12 | `prompt-versioning-as-change-control` | Prompt sebagai artefak yang direvisi, bukan sihir sekali jalan |
| A13 | `what-a-benchmark-leaderboard-cannot-tell-you` | Task/sample/baseline/metric/date — tidak ada "model terbaik" |
| A14 | `synthetic-data-collapse-conditions` | Kapan data sintetis merusun distribusi, bukan sekadar "risiko" |
| A15 | `distillation-what-the-student-loses` | Kompresi yang menghilangkan kemampuan, bukan hanya ukuran |
| A16 | `long-context-retrieval-lost-in-the-middle` | Posisi informasi vs kemampuan menemukannya |
| A17 | `structured-output-validation-boundaries` | Validasi format ≠ validasi fakta |
| A18 | `ai-agent-permissions-least-privilege` | Hak akses agent sebagai keputusan desain |

---

## 4. SEO / GEO / AI search — 14 ide baru

| # | Slug usulan | Sudut |
|---|---|---|
| S1 | `crawl-budget-as-a-decision-not-a-metric` | Anggaran crawl untuk halaman yang penting |
| S2 | `indexation-lag-diagnosis` | Kenapa halaman tidak muncul, bukan "cara mempercepat" |
| S3 | `canonical-as-a-statement-not-a-command` | Sinyal kanonik bisa diabaikan |
| S4 | `schema-markup-that-describes-nothing` | JSON-LD yang benar secara sintaks tapi kosong maknanya |
| S5 | `internal-links-as-a-routing-decision` | Link internal sebagai peta topik, bukan jumlah |
| S6 | `content-freshness-when-it-matters` | Kapan memperbarui benar-benar mengubah hasil |
| S7 | `llms-txt-as-a-decision-log` | llms.txt sebagai keputusan kurasi, bukan trik AI search |
| S8 | `robots-directives-vs-access-control` | robots.txt bukan pengaman |
| S9 | `log-file-analysis-for-small-sites` | Apa yang bisa dibaca dari log tanpa alat mahal |
| S10 | `sitemap-as-an-inventory-not-a-growth-hack` | Sitemap mencerminkan keputusan publish |
| S11 | `redirect-chains-and-what-they-hide` | 308 vs 301, dan jejak yang tertinggal |
| S12 | `ai-crawler-posture-as-a-policy` | Blokir training crawler, izinkan answer crawler — keputusan, bukan takhayul |
| S13 | `ranking-vs-being-described-correctly` | Posisi SERP vs bagaimana AI menyebut produk |
| S14 | `zero-click-does-not-mean-zero-influence` | Sitasi tanpa klik tetap membentuk jawaban |

---

## 5. Marketing / measurement — 14 ide baru

| # | Slug usulan | Sudut |
|---|---|---|
| M1 | `attribution-window-as-a-choice` | Jendela atribusi dipilih sebelum hasil dilihat |
| M2 | `incrementality-test-without-a-platform` | Uji inkrementalitas sederhana tanpa alat berbayar |
| M3 | `ugc-as-evidence-not-as-content` | UGC sebagai sinyal, bukan material kampanye |
| M4 | `creator-partnerships-what-to-measure` | Apa yang bisa diukur dari kerja sama kreator |
| M5 | `review-requests-that-do-not-bias` | Meminta ulasan tanpa memiringkan distribusi |
| M6 | `email-deliverability-as-a-contract` | SPF/DKIM/DMARC sebagai janji, bukan pengaturan sekali jalan |
| M7 | `paid-social-frequency-vs-reach` | Frekuensi dan jangkauan, bukan "lebih banyak lebih baik" |
| M8 | `brand-search-volume-as-a-limited-signal` | Pencarian brand naik bisa berarti banyak hal |
| M9 | `content-repurposing-with-a-denominator` | Repurposing diukur terhadap biaya, bukan jumlah kanal |
| M10 | `waitlist-as-a-stock-not-proof` | Daftar tunggu bukan bukti permintaan |
| M11 | `launch-metrics-that-survive-review` | Metrik peluncuran yang bisa diaudit |
| M12 | `lifecycle-stages-vs-campaign-calendar` | Keputusan tahap vs jadwal kampanye |
| M13 | `referral-credit-vs-referral-cause` | Kredit bukan sebab |
| M14 | `discount-reference-price-effect` | Diskon mengubah harga acuan, bukan hanya penjualan hari ini |

---

## 6. Finance / Markets (non-YMYL-promotional) — 11 ide baru

Semua educational-only, tanpa rekomendasi, tanpa nama sekuritas untuk bertindak.

| # | Slug usulan | Sudut |
|---|---|---|
| F1 | `cash-conversion-cycle-as-a-timing-decision` | Waktu, bukan rasio tunggal |
| F2 | `revenue-quality-vs-revenue-amount` | Kualitas pendapatan sebelum jumlahnya |
| F3 | `working-capital-under-a-shock` | Skenario stres hypotetikal |
| F4 | `duration-risk-when-rates-move-together` | Duration bukan satu angka |
| F5 | `equity-risk-premium-as-an-assumption` | Premium risiko sebagai asumsi, bukan fakta |
| F6 | `valuation-range-not-a-point-estimate` | Rentang, bukan angka tunggal |
| F7 | `what-a-yield-curve-inversion-does-not-say` | Inversi bukan ramalan |
| F8 | `fee-drag-over-a-long-horizon` | Biaya kecil, efek besar — aritmetika transparan |
| F9 | `liquidity-as-an-option-not-a-ratio` | Likuiditas sebagai pilihan, bukan rasio |
| F10 | `scenario-analysis-that-changes-a-decision` | Skenario yang mengubah keputusan |
| F11 | `what-backtests-cannot-tell-you` | Backtest bukan bukti tradability |

---

## 7. Career / Ideas & Practice — 9 ide baru

| # | Slug usulan | Sudut |
|---|---|---|
| C1 | `decision-memos-with-a-reversal-clause` | Memo yang menyatakan kapan keputusan dibatalkan |
| C2 | `first-principles-without-the-theatre` | Penerapan sederhana, bukan ritual |
| C3 | `written-protocols-that-survive-handoff` | Protokol tertulis saat orang berganti |
| C4 | `feedback-that-changes-a-next-action` | Umpan balik yang berujung tindakan |
| C5 | `meeting-as-a-cost-center` | Biaya rapat yang jujur |
| C6 | `skills-as-a-portfolio-not-a-list` | Portofolio bukti, bukan daftar keahlian |
| C7 | `mentoring-questions-that-are-answerable` | Pertanyaan mentor yang bisa dijawab |
| C8 | `remote-work-decision-log` | Keputusan kerja jarak jauh yang dicatat |
| C9 | `postmortem-without-blame-but-with-owners` | Pemilik tindakan, bukan sekadar "lesson learned" |

---

## 8. Technology / engineering — 4 ide baru

| # | Slug usulan | Sudut |
|---|---|---|
| T1 | `tail-latency-as-a-user-experience` | Percentile, bukan rata-rata |
| T2 | `idempotency-keys-as-a-contract` | Kunci idempotensi sebagai janji API |
| T3 | `observability-without-a-dashboard` | Log & check sederhana untuk situs kecil |
| T4 | `rollback-as-a-reversible-decision` | Rollback keputusan, bukan prosedur panik |

**Subtotal ide turunan:** 18 + 14 + 14 + 11 + 9 + 4 = **70**. Bersama 248 registry + 14 riset = **332**. Daftar lengkap dan terverifikasi ada di `docs/article-titles-to-1000.json`.

---

## 9. Jadwal publish bertahap (nyata, bukan backdate)

| Tahap | Minggu | Jumlah/minggu | Kumulatif | Fokus |
|---|---|---:|---:|---|
| 1 | 1–8 | 10 | 80 | Planned (N-xxx) + 7 ide riset |
| 2 | 9–18 | 10 | 180 | Backlog (B-xxx) + AI/LLM |
| 3 | 19–30 | 10 | 300 | Title bank + Marketing/Finance |
| 4 | 31–40 | 10–12 | 400 | Sisa + ide turunan |

Total **332 artikel** dalam ~40 minggu. Ritme ini memang bertahap — tanggal publish tidak perlu diatur-atur.

**Gate yang tetap berlaku setiap artikel:** writer → QA → promosi → build → deploy → verifikasi live. Tidak ada artikel yang dipublish tanpa QA approve. Tidak ada duplikat slug. Tidak ada angka tanpa sumber atau denominator.

---

## 10. Yang tidak dilakukan

- Tidak membuat tanggal mundur / backdate.
- Tidak mempublish 332 artikel sekaligus.
- Tidak memasukkan vertical yang dikecualikan meski ada di title bank.
- Tidak mengubah 668 artikel existing dalam proses ini.
- Tidak memakai klaim vendor tanpa metodologi (mis. "100 most mentioned brands" hanya daftar).
