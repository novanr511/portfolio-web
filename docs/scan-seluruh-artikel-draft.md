# DRAFT — Scan Seluruh Artikel Terkurasi (Read-Only)

**Status:** laporan hasil scan. Tidak ada artikel yang diubah. Tidak ada deploy.
**Tanggal:** 27 November 2026
**Sumber:** `src/lib/curated-slugs.ts` → `src/content/articles/<slug>.mdx`

## Koreksi angka

File `src/lib/curated-slugs.ts` punya 809 baris, tapi hanya **798 slug** — sisanya komentar dan baris kosong. Jadi yang terkurasi dan saya scan adalah **798 artikel**, bukan 809. Semua 798 file ada (tidak ada yang missing).

---

## Ringkasan hasil

| Pemeriksaan | Hasil | Artinya |
| --- | --- | --- |
| Judul mirip pertanyaan | **150/798 (18,8%)** | **648 artikel (81,2%)** berjudul pernyataan editorial |
| Lead mengandung kata tanya | 603/798 (75,6%) | Proxy lemah; tidak dibuat kesimpulan kuat |
| Kalimat pertama padat/teknis (heuristik) | 54/798 (6,8%) | Kandidat untuk ditambah 1 kalimat polos |
| Punya `KeyFigures` | **2/798 (0,3%)** | Dua itu hasil perbaikan hari ini; sebelumya praktis nol |
| Punya `updated` | **798/798 (100%)** | "Last reviewed" sekarang muncul di semua artikel terkurasi |
| Punya H2 berbentuk pertanyaan | 794/798 (99,5%) | FAQPage hampir universal → **hygiene, bukan lever** |
| Punya tabel | 128/798 (16,0%) | Genre bukti *comparison* masih jarang |
| Punya blok kode | 56/798 (7,0%) | Genre bukti *code* sangat jarang |
| **Tanpa tabel DAN tanpa kode** | **628/798 (78,7%)** | Mayoritas artikel hanya prosa |
| Punya gambar | 2/798 (0,3%) | Hampir tidak ada visual |
| Frasa "hypothetical and illustrative" | **10/798 (1,3%)** | Perlu ditinjau satu per satu |
| Bertanda `Planned` | 1/798 | `consumer-electronics-mistakes-to-avoid` (cek konteks) |
| Tanggal masa depan | **0/798** | Perbaikan hari ini sudah beres |

### Distribusi panjang

| Panjang | Jumlah |
| --- | --- |
| < 800 kata | 0 |
| 800–1.500 kata | 14 |
| 1.500–2.500 kata | **782** |
| > 2.500 kata | 2 |

Hampir semua artikel berada di rentang 1.500–2.500 kata. Ini sangat seragam dan bisa terbaca sebagai pola produksi massal — paper 2606.20065 mengingatkan bahwa pola seperti itu melemahkan kepercayaan. Bukan alasan untuk memotong artikel, tapi alasan untuk memberi tiap artikel sudut yang benar-benar berbeda.

---

## Temuan Prioritas

### P1 — 648 judul bukan pertanyaan

Ini lever terbesar menurut paper 2610.15033 (title match +14,1% per SD, AUC 0,878, odds ×11,9). Tapi **jangan ganti 648 sekaligus**. Prinsip edit minimal dari paper 2603.09296: perubahan kecil yang terukur lebih aman daripada rewrite massal.

Contoh yang paling jelas:

| Judul sekarang | Pertanyaan yang lebih alami |
| --- | --- |
| Classification Metrics Beyond Accuracy: Baselines, ROC-AUC, and Paired Tests | When is accuracy the wrong metric for a classifier? |
| Discovered, Crawled, Rendered, Indexed: Why Stages Differ | Why is a page crawled but still not indexed? |
| Vector Databases: Embeddings, ANN Search, and RAG Applications | When should you use a vector database instead of a relational one? |
| Core Web Vitals: Diagnose LCP, INP, and CLS | How do you diagnose a slow LCP without guessing? |
| Keyword Research for AI Search Answers | How do you find the questions people ask AI search? |

### P1 — 54 lead padat (heuristik)

Heuristiknya: kalimat pertama >32 kata, atau mengandung backtick/tanda kurung. Ini bukan penilaian kualitas, cuma penanda "kalimat pertama mungkin terlalu berat untuk pembaca/engine". Contoh: `measuring-geo-what-you-can-actually-count`, `core-web-vitals-diagnose-lcp-inp-cls`, `server-logs-for-seo-see-what-googlebot-requests`, `raw-html-vs-rendered-dom-what-can-a-crawler-read`.

Perbaikannya selalu sama: **tambahkan satu kalimat jawaban polos di paling atas**, biarkan isi teknisnya tetap.

### P2 — 628 artikel tanpa tabel maupun kode

Paper 2604.25707: elemen *code* +76,9% influence, *comparison* +55,3%, *numbers* +61,6%. Ini bukan berarti semua artikel harus dipaksa punya tabel — artikel opini tidak perlu. Tapi untuk artikel teknis yang sekarang hanya prosa, satu tabel perbandingan atau satu blok perintah bisa menambah unit bukti yang bisa diekstrak.

### P2 — 10 artikel dengan frasa "hypothetical and illustrative"

```
international-seo-common-questions
mentorship-explained
indexing-diagnostics-best-practices
how-to-measure-brand-lift
ai-in-legal-research-retrieval-summarization-citation-checks
from-chatbots-to-autonomous-systems-the-evolution-of-ai
how-to-build-an-ai-chatbot-that-does-not-fail
cls-diagnosis-pitfalls
langchain-to-langgraph
employer-branding-the-candidate-as-customer
```

Frasa ini bisa jadi sah (contoh hipotetis yang memang diberi label), tapi paper 2509.08919 dan 2606.20065 sama-sama memperingatkan bahwa konten yang terasa "dibuat untuk mengisi template" cenderung diabaikan. Perlu dibaca satu per satu sebelum keputusan apa pun.

### P3 — Schema/FAQ/summary/author

99,5% artikel sudah punya H2 pertanyaan → FAQPage ter-generate. 100% punya `updated` → Last reviewed muncul. `llms.txt`, sitemap, robots sudah ada. Ini **sudah cukup**. Paper 2610.15033 menemukan fitur-fitur ini nol/negatif dalam website yang sama; jangan dijadikan target perbaikan.

---

## Usulan batch 1 (30 artikel, bukan 648)

Kriteria: topik inti (Technical SEO, AI Search, Evaluation, RAG, Web Performance, ML, Data Engineering, Crawlability), panjang >1.200 kata, judul bukan pertanyaan. Diambil yang paling panjang sebagai proxy "paling banyak dibaca".

Contoh 8 teratas:

1. `rag-explained` (2.741 kata)
2. `classification-metrics-beyond-accuracy` (2.343)
3. `http-status-codes-for-seo-diagnose-200-redirects-404-5xx` (2.331)
4. `security-headers-explained` (2.158)
5. `technical-seo-audit-follows-request-path` (2.145)
6. `structured-data-examples` (2.083)
7. `cache-control-headers-costs-explained` (2.080)
8. `ai-for-devops-for-small-teams` (2.066)

Perlakuan per artikel: **ubah judul + tambah 1 kalimat polos di lead**. Tidak menyentuh isi, tidak menambah statistik palsu, tidak mengubah slug. Lalu ukur di panel audit yang sudah dibekukan pada day-14/day-30.

---

## Yang belum bisa disimpulkan dari scan ini

- Scan ini **hanya membaca struktur**, bukan menilai apakah klaim di dalam artikel benar atau apakah artikel itu benar-benar menjawab pertanyaan dengan baik.
- Saya **belum menanyakan panel ke AI engine**. Jadi belum ada bukti bahwa perubahan judul menaikkan kutipan. Itu baru bisa diketahui setelah baseline + re-audit berjalan.
- Heuristik "lead padat" dan "judul mirip pertanyaan" adalah penyaring, bukan penilaian kualitas final. Keputusan editorial tetap manusia.

---

## Ringkasan singkat untuk owner

> Dari 798 artikel terkurasi, **81% judulnya bukan pertanyaan**, **79% tidak punya tabel atau kode**, dan hampir semua panjangnya nyaris sama. Tetapi hampir semua sudah punya FAQ schema, `updated`, dan sitemap — jadi fondasi teknis sudah ada. Yang perlu diuji bukan "tambah lebih banyak fitur", melainkan **apakah 30 judul/lead teratas bisa menaikkan kutipan** di panel yang sudah dibekukan.

Belum ada perubahan dari scan ini. Menunggu keputusan owner untuk batch 1.
