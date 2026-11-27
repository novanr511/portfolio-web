# SEO / GEO / AEO Audit Report — novandri.com

**Audit type:** Full Audit (critical review)
**Audit date:** 2026-11-22
**Domain audited:** https://novandri.com (live) + seluruh source di folder `portfolio-novan`
**Pages reviewed:** 8 (homepage, /articles, /about, /projects, /articles/e-e-a-t-in-practice, /llms.txt, /robots.txt, + audit statis 1.004 file MDX)

| Dimension | Score | Status |
|---|---|---|
| SEO | 4/10 | 🔴 Needs Work |
| GEO | 3/10 | 🔴 Needs Work |
| AEO | 4/10 | 🔴 Needs Work |
| **Combined** | **11/30** | **Kritis** |

---

## 1. Executive Summary — jangan dibaca kalau mau tetap percaya diri

Secara teknis, fondasinya bagus: canonical, OG, JSON-LD, sitemap, RSS, llms.txt, semantic HTML, dan 2.327 internal link yang **semua valid**. Itu bagian yang tidak bisa dicela.

Tapi di atas fondasi itu berdiri sebuah pabrik konten. **1.004 artikel, 1.287.042 kata, 944 di antaranya dipublish dalam tiga hari (16–18 Nov 2026)** — sekitar 315 artikel per hari. Hampir semuanya menyalin kerangka yang sama persis: `<Lead>` (1.000), `<KeyPoint>` (1.000), `<Trap>` (990), `<PullQuote>` (1.000), "A decision test" (840), dan "References & Further Reading" (1.004 dari 1.004). Documentation Anda sendiri di `docs/article-emphasis-standard.md` menuliskan urutan template itu sebagai resep produksi. Anda tidak sedang membangun otoritas topikal; Anda sedang membangun **scaled content abuse** — kategori pelanggaran spam Google yang paling jelas definisinya.

Lebih parah: artikel berjudul **"E-E-A-T in Practice"** adalah bukti paling kuat bahwa Anda tidak mempraktikkan E-E-A-T sama sekali. Tidak ada satu pun pengalaman first-hand. Yang ada adalah ratusan referensi sirkular ke artikel Anda sendiri ("as the thin-content article warns", "as the structured-data article warns about treating markup as a command", "as the decision-memo article requires"). Itu bukan sitasi, itu **hall of mirrors**. Dan halaman itu hanya punya dua sumber: homepage Google SEO Starter Guide dan homepage AAPOR. Artikel tentang E-E-A-T yang gagal semua kriteria E-E-A-T — itu tidak bisa dipertahankan dengan argumen apa pun.

Positioning juga bocor di tiga tempat sekaligus. Metadata bilang Anda ahli "AI, RAG, LangChain, LangGraph". Halaman utama bilang "Web developer. SEO specialist. Learning AI in public." Tapi artikel terbaru yang ditampilkan adalah *13-week Cash Flow Costs Explained*, *404 Handling Best Practices*, dan *5xx Errors Best Practices*. homepage "Focus" menampilkan **"Verified"** dan **"Method"** sebagai topik yang Anda "keep returning to" — itu adalah label internal pipeline produksi AI yang bocor ke brand publik. 810 tag unik, 501 di antaranya cuma punya satu artikel. Tidak ada entity yang koheren untuk dipahami Google, apalagi untuk dikutip LLM.

Singkatnya: Anda membangun mesin penerbitan, bukan reputasi. Mesin ini berjalan sangat rapi — dan itulah masalahnya.

---

## 2. Top Priorities

| # | Issue | Dimension | Effort | Impact |
|---|---|---|---|---|
| 1 | **Hentikan produksi massal.** 944 artikel/3 hari + template identik = scaled content abuse. Kurasi 1.004 → 30–50 artikel yang benar-benar Anda tulis ulang dengan pengalaman nyata. Arsipkan sisanya dengan `noindex, follow` atau hapus. | SEO/GEO | Besar | 🔴 Critical |
| 2 | **Perbaiki /articles dan taxonomy.** Halaman induk mengirim fallback "Arranging articles…" di HTML awal (article list di-stream via `connection()`). 810 tag → 788 slug, 21 duplicate slug dari variasi huruf, 501 tag berisi 1 artikel. | SEO | Sedang | 🔴 Critical |
| 3 | **Tulis ulang artikel E-E-A-T & hapus self-reference berlebih.** Referensi sirkular adalah anti-pattern untuk GEO. Ganti dengan bukti first-hand, angka, tanggal, dan sumber eksternal spesifik. | GEO/AEO | Sedang | 🔴 Critical |
| 4 | **Selaraskan entity & positioning.** Tiga nama untuk satu Person (`Novandri R.`, `Rachmadwipa Novandri`, `Novandri`) pada `@id` yang sama. Metadata menjanjikan AI/RAG, isi situs 8 pillar. | GEO | Sedang | 🟠 High |
| 5 | **Terapkan Consent Mode v2 + privacy policy.** GTM-5C6D2KTN dimuat tanpa `gtag('consent','default')`, tanpa banner, tanpa halaman privasi — sementara Anda menulis 3 artikel tentang Consent Mode. | Trust/SEO | Sedang | 🟠 High |
| 6 | **Jadikan llms.txt benar-benar kurasi, dan static-kan llms-full.txt.** 1.004 entri bukan "curated index"; ~7MB plain text tanpa `Cache-Control` adalah bom biaya serverless. | GEO | Kecil | 🟠 High |
| 7 | **Perbaiki title (69 char) & description (231 char) homepage.** Keduanya terpotong di SERP. | SEO | Kecil | 🟢 Quick Win |
| 8 | **Tambahkan FAQPage / HowTo schema + heading berbentuk pertanyaan.** Anda punya format "Common questions" dan "A decision test" tapi tidak ada markup-nya. | AEO | Kecil | 🟢 Quick Win |

---

## 3. Pages Audited

| URL | Page Type | Notes |
|---|---|---|
| `/` | Homepage | Meta lengkap, H1 tunggal, OG bagus. Title 69 char, desc 231 char (terpotong). "Focus" menampilkan tag meta `Verified` & `Method`. |
| `/articles` | Hub | **Initial HTML berisi "Arranging articles…"**, daftar artikel di-stream. ~810 link kategori dalam satu blok. |
| `/about` | E-E-A-T | Satu-satunya aset E-E-A-T kuat: freelance 2020, Niagahoster, Ministry of Health. Tidak dipakai artikel mana pun. |
| `/projects` | Portfolio | 2 case study nyata dengan live demo & repo. Konten bagus. |
| `/articles/e-e-a-t-in-practice` | Article | Referensi sirkular masif, 2 sumber generik, nol pengalaman first-hand. Ironi paling tajam di situs. |
| `/llms.txt` | GEO endpoint | 1.034 baris: dump mentah, bukan kurasi. |
| `/robots.txt` | Crawl directive | Mengizinkan semua crawler training (GPTBot, ClaudeBot, CCBot, Google-Extended). Tidak ada `Disallow: /keystatic`. |
| Seluruh `src/content/articles/*.mdx` | 1.004 artikel | Audit template, tanggal, tag, link internal. |

---

## 4. SEO Analysis

### 4.1 Technical On-Page

| Signal | Finding | Status |
|---|---|---|
| Title tag | Homepage 69 char (recommended 50–60). Article titles umumnya 30–60 char — OK. | ⚠️ |
| Meta description | Homepage **231 char** (recommended 150–160). Article descriptions rata-rata ≤180. | ⚠️ |
| H1 | Tunggal & deskriptif di semua halaman yang dicek. | ✅ |
| Heading hierarchy | H2 → H3 rapi via `rehype-slug`. Namun H2 bersifat deklaratif ("What to build", "A worked audit"), bukan pertanyaan. | ⚠️ |
| Canonical | Self-referencing, benar, `metadataBase` sudah dikonfigurasi. | ✅ |
| Robots meta | `index, follow` + googlebot max-image-preview:large. | ✅ |
| URL structure | `/articles/<slug>` bersih, keyword-bearing. | ✅ |
| Internal links | **2.327 link internal, 0 broken.** Ini prestasi nyata. | ✅ |
| Structured data | WebSite + Person + Blog/ItemList + Article + BreadcrumbList. Syntax valid. | ✅ |
| Image alt | Deskriptif. 1.002 artikel punya inline diagram, tapi hanya 12 yang punya `image` frontmatter. | ⚠️ |
| Open Graph / Twitter | Lengkap, per-article OG image otomatis. | ✅ |
| **Rendering halaman induk** | `/articles` memakai `connection()` + Fisher-Yates shuffle per request. Initial HTML = fallback "Arranging articles…". Tidak di-prerender. README mengklaim "Static prerendering of every page" — **klaim ini palsu**. | ❌ |
| Consent / privacy | GTM tanpa Consent Mode v2, tanpa banner, tanpa privacy policy. | ❌ |

### 4.2 Content Quality

| Signal | Finding | Status |
|---|---|---|
| Volume | 1.004 artikel, 1.287.042 kata, 944 terbit dalam 3 hari. | ❌ |
| Template uniformity | `<Lead>` 1.000, `<KeyPoint>` 1.000, `<Trap>` 990, `<PullQuote>` 1.000, "A decision test" 840, "References" 1.004. | ❌ |
| Word count | Rata-rata ~1.282 kata — cukup secara kuantitas, tapi kedalaman dipalsukan dengan struktur, bukan bukti. | ⚠️ |
| Original value | `docs/publication-wide-editorial-standard.md` melarang "invent experience" — dan artikelnya memang tidak punya experience. Worked example hampir semuanya **"hypothetical and illustrative"**. | ❌ |
| Topical focus | 810 tag, 8 pillar, 501 tag dengan 1 artikel. Tidak ada topik yang menang. | ❌ |
| Freshness | Semua artikel tanggal 2026-11-16/17/18. Tidak ada "updated" yang tersebar. Pola ini terlihat seperti backfill, bukan publikasi berkelanjutan. | ❌ |
| Readability | Pendek, scannable, ada tabel & list. Satu-satunya kualitas konten yang benar-benar bagus. | ✅ |

### 4.3 Taxonomy & Crawl Budget

| Signal | Finding | Status |
|---|---|---|
| Duplicate kategori | **21 slug tabrakan** karena variasi huruf: `best-practices`, `cash-flow`, `structured-data`, `web-performance` (3 variasi), `zero-trust`, `fine-tuning`, dll. Hasilnya: halaman kategori duplikat dengan konten identik & link equity terbagi. | ❌ |
| Thin categories | 501 dari 810 tag hanya punya **satu artikel**. Halaman kategori satu artikel = thin content. | ❌ |
| Meta tags sebagai topik | `Verified` (449 artikel) dan `Method` (200) adalah label workflow, bukan topik pembaca. Keduanya tampil di homepage. | ❌ |
| Sitemap | 1.004 URL artikel + 4 halaman statis. Category pages tidak disubmit (bagus), tapi tetap di-link masif dari /articles. | ⚠️ |

---

## 5. GEO Analysis

### 5.1 E-E-A-T

| Signal | Finding | Status |
|---|---|---|
| Named author | Ada, dan `/about` punya karier nyata (2020, Niagahoster, Kemenkes). | ✅ |
| Author consistency | **Tiga nama untuk satu `@id`**: WebSite publisher = "Novandri R.", Person node = "Rachmadwipa Novandri", footer/meta = "Novandri". Entity graph pecah. | ❌ |
| First-hand experience | Hampir nol di 1.004 artikel. Contoh: artikel E-E-A-T justru mengajarkan "show first-hand experience" tanpa menunjukkan apa pun. | ❌ |
| Source quality | E-E-A-T article: 2 sumber = homepage Google + homepage AAPOR. Geo experiments article: Wikipedia + Google research. Tidak ada data, eksperimen, atau angka berdenominasi. | ❌ |
| Trust signals | Tidak ada testimoni, awards, press, atau case result yang diverifikasi. Case study BTC memang jujur ("92% accuracy is descriptive, not a tradable edge") — itu bagus, tapi hanya 2 proyek. | ⚠️ |
| Contact | Tidak ada email, telefon, halaman contact, NAP, atau LocalBusiness schema. | ❌ |

### 5.2 Content for AI Synthesis

| Signal | Finding | Status |
|---|---|---|
| Direct answer | Setiap artikel punya "Direct answer:" + `<KeyPoint>` — ini pola AEO/GEO yang benar. | ✅ |
| Factual density | Rendah. Mayoritas artikel adalah definisi + caveats + "hypothetical worked example". Tidak ada statistik dengan sumber bernama. | ❌ |
| Originality | `<Mark>` disematkan pada kalimat generik ("the result should be checked against user behaviour"). Tidak ada data atau sudut pandang yang hanya bisa dikutip dari situs ini. | ❌ |
| **Self-referential noise** | "as the thin-content article warns", "as the structured-data article warns about treating markup as a command", "as the decision-memo article requires" — puluhan kali per artikel. LLM tidak bisa mengekstrak klaim bersih dari ini. | ❌ |
| Entity clarity | "How to Get Geo Experiments Right" ternyata tentang **geographic ad experiments**, bukan Generative Engine Optimization. Satu-satunya artikel GEO sejati: "Measuring GEO…". Tidak ada artikel yang memakai frasa "generative engine optimization" sama sekali. Tag `GEO` dan `Geo Experiments` terpisah. | ❌ |
| Crawler access | robots.txt mengizinkan GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended. Anda memberi 1,28 juta kata untuk training gratis tanpa atribusi. Google-Extended **tidak** memberi manfaat SEO sama sekali. | ⚠️ |

### 5.3 Technical GEO

| Signal | Finding | Status |
|---|---|---|
| llms.txt | Ada — bagus. Tapi 1.034 baris daftar artikel bukan "curated index". Format llms.txt dirancang untuk ringkasan pendek, bukan dump katalog. | ⚠️ |
| llms-full.txt | Ada, tapi dibuat **per request** dengan membaca 1.004 file MDX dari disk, tanpa `Cache-Control`, payload ~7MB. Tidak ada LLM yang mengonsumsi itu sekaligus; yang ada hanyalah tagihan serverless. | ❌ |
| sameAs | GitHub + LinkedIn di Person schema. Bagus, tapi bisa ditambah profil/organisasi lain. | ✅ |
| HTTPS | Aktif. | ✅ |
| Schema richness | Tidak ada `FAQPage`, `HowTo`, `Dataset`, `ClaimReview`, atau `SpeakableSpecification`. | ⚠️ |

---

## 6. AEO Analysis

### 6.1 Featured Snippet Eligibility

| Signal | Finding | Status |
|---|---|---|
| Direct answer paragraph | Ada, 40–60 kata, tepat di atas diagram — struktur yang sangat baik untuk snippet. | ✅ |
| Question-phrased H2 | Tidak ada. H2 Anda: "What to build", "A worked audit", "What it cannot do", "A decision test". Tidak ada "How does X work?" atau "What is X?". | ❌ |
| Definition pattern | Kadang ada ("A geo experiment estimates…"), tapi tenggelam oleh kalimat tambahan. | ⚠️ |
| Lists & tables | Ada, dan rapi. Ini memang mendukung list/table snippet. | ✅ |

### 6.2 Structured Answer Formats

| Signal | Finding | Status |
|---|---|---|
| FAQPage schema | **Tidak ada**, padahal ada puluhan artikel format "Common questions". | ❌ |
| HowTo schema | **Tidak ada**, padahal ada 840 artikel dengan "A decision test" 7 langkah. | ❌ |
| SpeakableSpecification | Tidak ada. | ❌ |

### 6.3 Voice Search Readiness

| Signal | Finding | Status |
|---|---|---|
| Conversational language | Campur. "The practical consequence is that…" repetitif; kalimat panjang dengan 3 klausa self-reference sulit dibacakan. | ⚠️ |
| Long-tail question coverage | Artikel "Common questions" ada, tapi isinya tidak diformat sebagai Q&A eksplisit yang bisa diekstrak. | ⚠️ |

---

## 7. What's Working Well (ini bukan pujian kosong)

- **Internal linking bersih:** 2.327 link artikel, nol yang rusak. Ini lebih disiplin dari kebanyakan situs 10x lebih kecil.
- **Structured data konsisten:** WebSite / Person / Blog / ItemList / Article / BreadcrumbList hadir di halaman yang tepat dengan `@id` yang dapat di-resolve.
- **`/about` punya kredibilitas asli:** 2020, freelance WordPress, Niagahoster, Kemenkes. Ini modal E-E-A-T yang sebenarnya — sayang tidak dipakai.
- **Dua case study nyata** dengan live demo, repo publik, dan kesimpulan yang jujur (model 92% diakui bukan edge tradable).
- **1.002 inline diagram** — upaya visualisasi yang konsisten, meski generated.
- **AEO "Direct answer" block** adalah pola yang tepat dan sudah konsisten di hampir semua artikel.
- **Performa teknis & aksesibilitas**: skip link, semantic HTML, dark mode tanpa flash, mobile-safe, noscript fallback.

---

## 8. Glossary

- **SEO** — Optimasi agar halaman muncul dan menang di hasil pencarian tradisional.
- **GEO** — Generative Engine Optimization: membuat konten mudah dipahami, dipercaya, dan **dikutip** oleh mesin jawaban AI (ChatGPT, Perplexity, AI Overviews).
- **AEO** — Answer Engine Optimization: memformat jawaban agar bisa diambil langsung untuk featured snippet, People Also Ask, dan voice search.
- **Scaled content abuse** — Memproduksi banyak halaman dengan nilai tambah minimal untuk memanipulasi peringkat. Pelanggaran ini bisa kena site-wide demotion atau manual action.
- **Entity consistency** — Satu orang/organisasi harus bernama identik di seluruh schema dan halaman agar mesin pencari mengenalinya sebagai satu entitas.

---

## 9. Catatan batas audit

Skor ini berbasis HTML live, source code, dan seluruh file MDX. **Tidak** mencakup backlink profile, domain authority, Core Web Vitals lapangan, dan data Search Console/GSC. Untuk itu, jalankan PageSpeed Insights, GSC Coverage + Manual Actions, dan Ahrefs/Semrush sebelum mengambil keputusan final. Namun temuan scaled content abuse dan template uniformity cukup gamblang untuk dikoreksi lebih dulu.

---

## 10. Kalimat terakhir

Anda menulis artikel tentang bagaimana E-E-A-T bukan sekadar badge. Lalu Anda membangun 1.004 badge.

Yang perlu Anda bangun bukan 1.000 artikel lagi. Yang perlu Anda bangun adalah **satu artikel yang hanya bisa ditulis oleh Anda** — dengan angka dari project BTC Anda, pengalaman Niagahoster Anda, dan kegagalan nyata yang Anda alami. Itu yang tidak bisa ditiru mesin, dan itu satu-satunya hal yang akan dikutip mesin.
