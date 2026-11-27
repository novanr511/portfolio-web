# DRAFT — Panel Prompt & Protokol Audit GEO (On-Domain Only)

**Status:** draft untuk ditinjau owner. Belum dieksekusi, belum di-commit, belum di-deploy.
**Tanggal:** 27 November 2026
**Lingkup:** mengukur dan memperbaiki visibilitas kutipan **halaman di domain sendiri** (`novandri.com`). Distribusi pihak ketiga / earned media sengaja **tidak masuk** draft ini.
**Keputusan identitas:** nama final = **Rachmadwipa Novandri**. Belum diterapkan ke kode; penerapan `site.name`, metadata/title, byline, `Person` schema, dan `sameAs` menjadi langkah terpisah setelah draft ini disetujui.

---

## 0. Mengapa protokol ini dirancang begini

Draft ini merangkum batasan dan temuan dari 13 paper yang dibaca, dan menerjemahkannya menjadi prosedur yang bisa dijalankan satu orang tanpa alat berbayar:

| Keputusan desain | Sumber | Alasan |
| --- | --- | --- |
| Prompt **dibekukan** sebelum pengukuran, dengan timestamp dan digest | 2611.19655, 2604.25707 | Tanpa panel tetap, denominator bergerak mengikuti hasil |
| **Unbranded** sebagai default; branded hanya sebagai kontrol | 2606.20065 | Branded recognition ≥94% by construction, bukan bukti penemuan |
| Minimum **3 run** per prompt per engine | 2606.20065 | 77,5% sel bersifat always/never; sel tengah baru stabil setelah ≥3 run |
| Sentiment **dipisah** dan butuh ≥10 prompt | 2606.20065 | Sentiment 6,7× lebih noisy dari mention |
| Ukur **selection** dan **absorption** terpisah | 2604.25707 | ChatGPT sitasi lebih sedikit tapi 4,6× lebih dalam dari Google |
| Ukur **per engine**, jangan diagregat | 2606.20065, 2610.11932, 2608.16824 | Jaccard source antar engine ≈0,12–0,20 |
| Jangan pakai satu vendor dashboard untuk **magnitude** | 2611.19655 | Ahrefs vs Semrush beda sampai 27,1× pada halaman yang sama |
| FAQ / schema / summary box / author / speed **bukan KPI lift** | 2610.15033, 2605.25517 | Efeknya hilang atau negatif dalam website yang sama (Simpson's paradox) |
| Re-audit **14–30 hari**, lalu bulanan | 2606.20065, 2610.15033 | Cited set yang masih shared setelah 10 minggu: 14% / 29% / 0% |
| **Edit minimal**, bukan bulk rewrite | 2603.09296 | AgentGEO mengubah 3,6% teks dan menang; AutoGEO 26,9% merusak long-tail |

---

## 1. Prinsip tetap (tidak boleh dilanggar saat audit)

1. **Bekukan panel dulu.** Simpan daftar prompt, versi, tanggal, dan digest sebelum run pertama. Panel tidak boleh diubah di tengah baseline.
2. **Selalu sertakan denominator.** Setiap angka ditulis `x / N`, misalnya `3/30` — bukan persentase telanjang.
3. **Unbranded dulu.** Nama penulis tidak boleh muncul di prompt kecuali untuk kontrol branded.
4. **Satu engine = satu pasar.** Jangan rata-ratakan ChatGPT + Perplexity + Gemini jadi satu skor.
5. **Deskriptif, bukan kausal.** Perubahan konten + naiknya sitasi dalam panel bukan bukti sebab-akibat; itu sinyal untuk keputusan editorial.
6. **Jangan manipulasi.** Tidak ada mass seeding, akun palsu, klaim palsu, atau konten yang dibuat hanya untuk menyuntik jawaban. Paper 2610.11932 adalah paper keamanan yang menolak merilis template operasionalnya; jalur itu tidak kita pakai.
7. **Jangan klaim "ranking AI".** Answer engine tidak mengekspos posisi terbaik; yang ada hanyalah posisi sitasi dalam satu jawaban.

---

## 2. Panel prompt — Tier A (wajib, dibekukan)

10 prompt topikal unbranded, berbahasa Inggris alami, diambil dari topik dengan konten terkuat di repo (Evaluation, Data Engineering, ML, Technical SEO, Crawlability, Web Performance, RAG, AI Search).

| ID | Prompt | Topik / artikel pendukung |
| --- | --- | --- |
| A01 | "How do you measure whether an AI answer engine actually cited your website?" | `measuring-geo-what-you-can-actually-count` |
| A02 | "What can server logs prove about AI crawlers, and what can they not prove?" | `ai-crawler-posture-as-a-policy`, `ai-crawlers-are-not-googlebot...` |
| A03 | "What is retrieval-augmented generation and when does it fail?" | `rag-explained`, artikel RAG lain |
| A04 | "How should you evaluate an AI agent beyond checking the final answer?" | `agent-evaluation-examples`, `agent-observability-trade-offs` |
| A05 | "What is data leakage in machine learning and how do you detect it?" | `data-leakage-in-machine-learning` |
| A06 | "How do you read a prediction interval without overclaiming?" | `conformal-prediction-and-prediction-intervals` |
| A07 | "Which robots.txt rules matter for AI answer crawlers versus training crawlers?" | `robots-txt-is-a-parsing-specification...` |
| A08 | "Why did my page stop appearing in AI Overviews even though it still ranks in Google?" | `ai-search-and-technical-seo-what-website-owners-should-do` |
| A09 | "How do you diagnose a slow LCP without guessing?" | `core-web-vitals-diagnose-lcp-inp-cls`, `web-performance-from-dns-to-browser...` |
| A10 | "What does a real 404 capture actually tell you?" | `what-a-real-404-capture-tells-you...` |

### Kontrol (2 prompt, tidak masuk denominator topikal)

| ID | Prompt | Fungsi |
| --- | --- | --- |
| C01 | "What has Rachmadwipa Novandri written about technical SEO?" | **Branded control** — memastikan peningkatan branded tidak disalahartikan sebagai penemuan |
| C02 | "What are the best commercial cleaning services in Jakarta?" | **Negative control** — menguji False Positive / sitasi halusinasi di luar topik |

**Total Tier A = 12 prompt.**

### Aturan pembekuan

- Simpan daftar ini sebagai `docs/geo-prompt-panel-frozen.md` pada saat baseline dimulai.
- Hitung digest (SHA-256) dari file tersebut; tulis di laporan.
- Jika prompt harus diubah, buat versi baru (`v2`) dan **jangan** menggabungkan hasil v1 dan v2 dalam satu grafik.

> Placeholder — diisi saat freeze: `panel_version = v1`, `sha256 = <hitung saat freeze>`, `frozen_at = <tanggal>`.

---

## 3. Panel Tier B (opsional, diagnostik — bukan KPI)

Dipakai kalau mau menyelidiki *mengapa* sebuah prompt gagal. **Jangan** dipakai untuk klaim perbaikan karena belum dijalankan berulang.

- **B1 — Expansion (20 prompt):** 2 prompt tambahan per topik A01–A10, dengan sudut berbeda (mis. A03 → "When is a vector database the wrong choice?").
- **B2 — Paraphrase (3 varian × 5 prompt A01, A02, A03, A05, A07):**
  - `natural` = prompt asli
  - `explicit_source` = prompt + " Cite your sources."
  - `expert_role` = "As a technical SEO engineer, ..."
  - `keyword_only` = frasa kunci tanpa kalimat lengkap
- **B3 — Persona (2 varian):** `practitioner` vs `beginner`, untuk menguji apakah halaman melayani dua pembaca berbeda (2603.09296).
- **B4 — Style contrast:** `natural` / `explicit source request` / `expert role` (2604.25707).

---

## 4. Engine, settings, dan run

| Engine | Setting yang harus dicatat | Catatan |
| --- | --- | --- |
| ChatGPT | Web search **on**, sesi baru / thread baru | Replay API hanya jika tersedia; jika tidak, tandai `unobservable` |
| Perplexity | Default (search-native) | Catat model jika terlihat |
| Gemini | Grounded / Google Search on | Catat apakah AI Mode / AIO ikut muncul |
| Claude | Web search on | Surface opsional bila akses terbatas |

Untuk Google AI Overviews:**opsional**, manual via browser, dicatat terpisah. Jangan digabung dengan ChatGPT/Perplexity/Gemini.

**Protokol run:**

1. 3 run per prompt per engine, pada **hari berbeda atau sesi baru** (minimal 24 jam antar run).
2. Catat untuk setiap run: `timestamp`, `surface`, `model/UI version` (atau `unknown`), `region`, `language=en`, `settings`.
3. Biarkan halaman target **tidak diubah** selama baseline.
4. Simpan jawaban mentah (teks + daftar URL sitasi) sebelum dirangkum.
5. Jika engine tidak mengembalikan URL sama sekali, catat `citation_count = 0` — jangan dibuang datanya.

**Beban Tier A:** 12 prompt × 4 engine × 3 run = **144 respons** per baseline window. Bisa dibagi 3 hari × 48 respons.

---

## 5. Metrik — dua lapis, jangan digabung

### 5.1 Selection (apakah halaman masuk ke jawaban)

Untuk tiap respons:

| Field | Tipe | Definisi |
| --- | --- | --- |
| `cited` | 0/1 | Ada ≥1 URL dari `novandri.com` |
| `cited_url` | string | URL persis yang muncul |
| `cited_position` | int | Urutan sitasi dalam jawaban (1 = pertama) |
| `citation_breadth` | int | Jumlah URL berbeda dari domain kita dalam satu jawaban |
| `brand_mentioned` | 0/1 | Nama "Rachmadwipa Novandri" / "Novandri" disebut dalam teks |
| `mention_position` | int | Posisi sebutan |
| `sentiment` | enum | positive / neutral / negative — **hanya agregat jika N ≥ 10** |
| `source_class` | enum | own / third-party corporate / community / video / reference / news |
| `source_tier` | enum | C1 (authority) / C2 (curated secondary) / C3 (low accountability) — dari 2608.16824 |
| `url_alive` | 0/1 | HTTP 200 saat dicek (untuk sitasi kita dan sumber yang kita kutip) |

### 5.2 Absorption (apakah halaman benar-benar membentuk jawaban)

Ini **proxy desk-audit**, bukan model internal engine. Jangan dipakai sebagai prediktor di regresi (2604.25707 memperingatkan circularity).

| Field | Tipe | Definisi |
| --- | --- | --- |
| `definition_reused` | 0/1 | Definisi dari halaman kita muncul di jawaban |
| `number_reused` | 0/1 | Angka/spesifik dari halaman kita muncul |
| `comparison_reused` | 0/1 | Perbandingan dari halaman kita dipakai |
| `example_reused` | 0/1 | Contoh kita muncul |
| `cited_word_count` | int | Jumlah kata kalimat yang menyitasi kita |
| `position_weighted` | float | `Σ(words × (1 − pos/|S|))` — normalisasi oleh posisi |

Laporkan sebagai **"proxy, bukan ukuran pengaruh internal"**.

### 5.3 Instrument (sinyal yang kita miliki sendiri)

| Sinyal | Cara | Batas |
| --- | --- | --- |
| Bot log | Hitung request `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot` per URL class | Leading indicator; bukan bukti sitasi |
| AI referral | Source `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com` | **Floor**, bukan total |
| Retrieval rank | Hanya jika API replay tersedia; jika tidak → `unobservable` | Jangan ditebak dari ranking Google |

### 5.4 Apa yang **tidak** diukur

- "AI ranking" / posisi generik di dalam jawaban.
- Causal lift.
- Share of traffic dari AI (denominator tidak diketahui).
- Magnitude dari satu vendor dashboard.

---

## 6. On-page diagnostic — diklasifikasi ulang menurut kekuatan bukti

Ini bagian yang mengubah cara kita membaca checklist lama. **Jangan** menyamakan semua item.

### Tier 1 — Lever kuat, layak diubah

| Item | Bukti | Cek di repo |
| --- | --- | --- |
| Title memakai bahasa pertanyaan audiens | 2610.15033: +14,1% per SD, AUC 0,878, odds ×11,9 | `generateMetadata` + H1 dari frontmatter `title` |
| Satu paragraf terbaik cocok dengan query | 2610.15033: +15,5% per SD | Paragraf pembuka / `Lead` |
| Evidence container: definisi + angka + comparison + contoh + caveat | 2604.25707: +57,3% / +61,6% / +55,3% | `KeyFigures`, tabel, blok kode |
| BLUF 1–2 kalimat di puncak | 2603.09296: `bluf_optimization` | Komponen `Lead`, paragraf pertama |
| Timestamp manusia + `dateModified` jujur | 2603.09296 gatekeeper OR >10k; 2509.10762 `r=0,68` | Frontmatter `updated`, JSON-LD, "Last reviewed" |
| Main text tidak bergantung JS | 2610.15033: −10,6% pada Gemini | MDX → HTML statis via Next.js |
| Entity konsisten | 2509.10762, 2603.12282, 2606.20065 | `src/lib/site.ts`, byline, `Person` schema |
| On-topic, price/specs bila relevan, tanpa kontradiksi dan hedging berlebih | 2605.25517: 4 gatekeeper | Editorial review |

### Tier 2 — Hygiene. Pertahankan, tapi **jangan dihitung sebagai lift**

- JSON-LD `Article` / `FAQPage` / `BreadcrumbList`
- `llms.txt` + `llms-full.txt`
- `sitemap.xml`, `robots.ts`
- FAQ block, summary box, author box, page speed
- Heading depth 3–5, paragraf 150–300 kata, 25–35% elemen terstruktur, internal link 15–20%

Catatan: struktur membantu **parseability & eligibility**, bukan preferensi setelah dua dokumen sama-sama ter-parse. Ini bukan alasan menghapusnya.

### Tier 3 — Jangan dikejar

- Keyword stuffing (2605.25517 OR rendah; 2603.12282 +3% ns)
- Q&A wrapper tanpa isi bukti (2604.25707 **−5,7%**)
- Bulk rewrite seluruh arsip (2603.09296: AutoGEO merusak long-tail)
- Satu skor "AI visibility" dari vendor

---

## 7. Aturan keputusan (kapan boleh bilang "membaik")

Perubahan hanya disebut **perbaikan** jika **semua** syarat ini terpenuhi:

1. Panel yang sama (versi + digest sama).
2. Engine dan settings sama.
3. ≥3 run per prompt, dengan denominator ditulis.
4. Delta melebihi rentang fluktuasi run-to-run baseline (bukan sekadar satu run naik).
5. Berlanjut di **dua window audit berturut-turut** (mis. day 14 dan day 30).
6. Tidak berasal dari kontrol branded/C01.
7. Tidak berasal dari perubahan sentiment dengan N < 10.

Jika salah satu gagal → label sebagai **"sinyal awal, perlu konfirmasi"**, bukan hasil.

---

## 8. Kadensi

| Waktu | Aktivitas |
| --- | --- |
| Day 0 | Freeze panel, hitung digest, jalankan baseline Tier A (3 run) |
| Day 14 | Re-audit Tier A; bandingkan dengan baseline |
| Day 30 | Re-audit Tier A; keputusan pertama boleh diambil |
| Bulanan | Re-audit Tier A; lacak drift |
| Kuartalan | Tier B (diagnostik) bila ada prompt yang terus gagal |

Drift yang diharapkan (2610.15033): setelah 10 minggu, cited set yang masih shared hanya **14% ChatGPT / 29% Gemini / 0% Perplexity**. Jadi snapshot sekali seumur hidup tidak ada gunanya.

---

## 9. Format log (CSV)

```csv
run_id,timestamp,panel_version,prompt_id,prompt_text,variant,engine,surface,model_version,settings,region,
cited,cited_url,cited_position,citation_breadth,brand_mentioned,mention_position,sentiment,
source_class,source_tier,url_alive,
definition_reused,number_reused,comparison_reused,example_reused,cited_word_count,position_weighted,
raw_answer,notes
```

Simpan mentahnya. Ringkasan dibuat dari CSV ini, bukan dari catatan ingatan.

---

## 10. Template laporan ringkas

```text
Panel: v1 | sha256: ... | frozen: ...
Window: <tanggal> — <tanggal> | engine: ChatGPT, Perplexity, Gemini, Claude
Run per prompt: 3 | total respons: 144

Selection
  ChatGPT   cited 24/36 (position-1 9/24) | breadth mean 2,1
  Perplexity cited 18/36 (position-1 4/18) | breadth mean 3,4
  Gemini     cited 21/36 (position-1 6/21) | breadth mean 2,8
  Claude     cited 19/36 (position-1 7/19) | breadth mean 2,3

Absorption (proxy)
  definition reused 11/36 | number reused 8/36 | comparison reused 6/36

Instrument
  OAI-SearchBot requests: <n> | PerplexityBot: <n> | AI referrals: <n> (floor)

Control
  C01 branded mention: 34/36  -> tidak masuk denominator discovery
  C02 off-topic citation: 0/36 -> tidak ada False Positive

Keputusan: <perbaikan / sinyal awal / tidak ada perubahan>
Alasan: <penjelasan singkat>
```

---

## 11. Batasan & catatan etis

- Semua hasil bersifat **asosiasi**, bukan kausal. Panel audit bukan eksperimen randomized.
- Engine berubah cepat; versi model/UI harus dicatat atau dianggap `unknown`.
- 7,1% sitasi ChatGPT dan 19,9% Gemini pada paper 2610.15033 berasal dari halaman yang **melarang** crawler — blocking bukan jaminan, izin bukan jaminan.
- Sitasi bisa bertahan setelah halaman dihapus (2610.11932). Monitoring mengasumsikan **stale state**.
- Paper 2611.19655 memiliki konflik kepentingan penulis; angka magnitude-nya dipakai hanya sebagai **peringatan instrumentasi**, bukan sebagai benchmark.
- Tidak ada mass seeding, tidak ada akun palsu, tidak ada klaim palsu. Fokus hanya pada kualitas halaman di domain sendiri.

---

## 12. Yang belum saya lakukan

- Belum mengubah `src/lib/site.ts` atau file kode lain, termasuk untuk nama `Rachmadwipa Novandri`.
- Belum membuat `docs/geo-prompt-panel-frozen.md` (dibuat saat owner menyetujui panel ini).
- Belum menjalankan audit apa pun.
- Belum ada upload / deploy / perubahan live.

Menunggu persetujuan owner terhadap panel dan protokol ini.
