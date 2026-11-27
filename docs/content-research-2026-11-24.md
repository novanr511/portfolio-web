# Content Research — 24 November 2026

Ideasi artikel baru dari tiga sumber eksternal. **Tidak ada copy-paste**: sudut pandang, struktur, dan klaim ditulis ulang memakai lensa editorial kita (decision under uncertainty, evidence ledger, angka berlabel, first-hand artifact bila ada). Data di bawah sudah diverifikasi dengan membaca artikel aslinya, bukan dari ringkasan.

## Sumber & batas

| Sumber | URL | Dipakai untuk |
|---|---|---|
| Semrush blog | `https://www.semrush.com/blog/?page=1` | Studi AI citations UGC, AI Overviews komersial |
| Semrush — UGC citations | `https://www.semrush.com/blog/ai-citations-social-media-ugc/` | 18 domain, Jan–Aug 2026, 528.3M/263.6M/125.1M/20.3M sitasi |
| Semrush — commercial modifiers | `https://www.semrush.com/blog/ai-overviews-commercial-modifiers-study/` | 400 keyword, Sep 2025–Aug 2026 |
| Ahrefs archive | `https://ahrefs.com/blog/archive/` | Indeks topik AI search |
| Ahrefs — citation stability | `https://ahrefs.com/blog/how-stable-are-ai-citations/` | 37,500 sitasi, 5 tools, 20 hari |
| Ahrefs — mention types | `https://ahrefs.com/blog/mention-types-ai-visibility/` | 10,000 brand, 260M prompt, Spearman |
| Make blog | `https://www.make.com/blog` | Agentic frameworks, voice agents, AI SDR, shadow AI, profit-based ads |

**Aturan:** data pihak ketiga selalu `source-reported` + tanggal + URL. Jangan klaim hasil ukur sendiri. Jangan pakai angka yang tidak punya penyebut. Hindari vertical eksklusi (agriculture, logistics, hospitality, manufacturing, retail campaign).

---

## Ide 1 — Apa yang dibuktikan sitasi AI, dan apa yang tidak

**Desk:** Technology & AI / Business. **Sudut kita:** sitasi adalah jejak atribusi, bukan bukti sebab-akibat atau kunjungan. Bedakan *cited*, *mentioned*, dan *clicked* — tiga klaim yang sering digabung.

**Data valid (source-reported, 2026-11-23):**
- Semrush: gabungan sitasi ke 18 domain UGC naik 52% di Google AI Overviews/AI Mode/Gemini (75.8M → 115.5M), tapi turun 44% di ChatGPT (18M → 10.1M), Jan–Aug 2026.
- YouTube memimpin AI Overviews (45% dari sitasi UGC terlacak); Reddit memimpin ChatGPT (~52%).
- 12 dari 18 situs kehilangan sitasi ChatGPT bulanan; Medium −93%, Pinterest −92%.
- AI referral hanya **0.14%** sesi di situs UGC terlacak, direct 76.7%, organik 15.8%.
- Caveat sumber: saham di dalam 18 domain yang dilacak, bukan seluruh sitasi.

**Kenapa cocok:** melengkapi `measuring-geo-what-you-can-actually-count` dan `zero-click-content-metrics-that-matter` tanpa duplikat — fokus pada *apa yang tidak dibuktikan sitasi*.

---

## Ide 2 — Stabilitas sitasi: kenapa satu pengecekan harian menyesatkan

**Desk:** Technology & AI. **Sudut kita:** jangan pakai sitasi harian sebagai KPI; pakai jendela tujuh hari dan bedakan mention dari sitasi. Ini juga menjawab pertanyaan auto-check harian Anda.

**Data valid (source-reported, 2026-10-29):**
- Ahrefs: 50–83% sitasi hilang keesokan harinya, tapi ~75% kembali dalam 20 hari; ~50% kembali dalam 3 hari.
- Sitasi yang bertahan 8+ hari hampir selalu kembali (96–99%); sitasi satu hari tidak kembali 34–41%.
- 64% jawaban Gemini dan 53% Copilot **tidak memuat sitasi sama sekali**; Google tools & ChatGPT <1%.
- 54–84% sitasi tidak menyebut nama brand di teks jawaban.
- Ranking Google & traffic organik lebih kuat berkorelasi dengan sitasi awet daripada DR/backlink.

**Kenapa cocok:** artikel kita soal GEO selama ini mengukur *ada/tidak ada*, bukan *stabilitas*. Ini celah nyata.

---

## Ide 3 — Jenis mention mana yang paling dekat dengan visibilitas AI

**Desk:** Business & Marketing. **Sudut kita:** korelasi ≠ sebab; bedakan "siapa menyebut" dari "berapa banyak menyebut".

**Data valid (source-reported, 2026-11-03):**
- Ahrefs: 10,000 brand, 260M prompt non-brand; Spearman Reddit 0.75, domain 0.70, webpage 0.70, news 0.67, YouTube 0.64, TikTok 0.60.
- Brand dengan 10× webpage mention hanya ~3.7× AI mention (diminishing returns); 10× Reddit mention ≈5.5×.
- Traffic halaman penyebut tidak menambah korelasi (0.70 = 0.70).
- Pesan penting: brand size menjelaskan sebagian, tapi dalam tiap band search volume pola tetap ada (0.34–0.54).

**Kenapa cocok:** melengkapi `customer-advocacy-and-user-generated-content` dengan sisi pengukuran, bukan program.

---

## Ide 4 — AI Overview di pencarian komersial: apa yang berubah bagi halaman perbandingan

**Desk:** Business & Marketing. **Sudut kita:** halaman perbandingan tidak lagi hanya bersaing untuk klik, tapi untuk menjadi passage yang dikutip. Bedakan *rank* dari *dideskripsikan dengan benar*.

**Data valid (source-reported, 2026-10-21):**
- Semrush: 400 keyword, 5 modifier, Sep 2025–Aug 2026. Coverage keyword-weighted 45.75% → 88%; volume-weighted 97.08%.
- "Review" 30.14% → 90%; "best X for Y" 96.12%; "brand vs brand" +23.18 poin; "alternatives" +34 poin.
- Ecommerce 32.62% → 85.11%; Agustus 2026 semua industri 85–91%.
- 3 dari 15 kombinasi industri×modifier mencapai 100% coverage.

**Kenapa cocok:** belum ada artikel kita soal komersial modifier; yang ada hanya `how-to-get-geo-experiments-right`.

---

## Ide 5 — Agentic framework: apa yang sebenarnya diputuskan tim

**Desk:** Technology & AI. **Sudut kita:** ini bukan daftar tools; ini keputusan tentang siapa yang memegang state, siapa yang bisa memanggil aksi, dan di mana batasnya. Pakai analogi RAG agent + writer→QA→orchestrator kita.

**Topik dari Make blog (2026):** `agentic-frameworks`, `ai-voice-agents`, `ai-sdr`, `shadow-ai-without-a-governance-strategy`, `the-execution-layer-for-agents`, `make-endpoints-vs-composio`.

**Data valid yang bisa dipakai:** deskripsi sumber — "Most voice agents can hold a conversation; fewer can update your CRM mid-call" dan "Most AI SDR tools hide how they score leads... with human approval before anything is sent." Ini adalah klaim sumber, bukan pengukuran kita.

**Kenapa cocok:** belum ada artikel kita soal agentic framework / voice agent / SDR; kandidate kuat untuk desk Technology.

---

## Ide 6 — Profit-based ad optimization:Optimasi pencilan vs revenue

**Desk:** Business & Marketing. **Sudut kita:** revenue yang dioptimasi bisa merugi; pengambilan keputusan butuh net profit per order sebagai conversion value. Ini decision framework, bukan tutorial tool.

**Topik Make blog:** `profit-based-ad-optimization-how-to-send-net-profit-to-meta-conversions-api-with-make` — "Calculate net profit per order in Make, send it to Meta as the conversion value."

**Kenapa cocok:** melengkapi `customer-acquisition-cost-costs-explained` dan `understanding-unit-economics` tanpa duplikat. **Catatan:** jangan promosikan produk Make; pakai sebagai studi kasus sumber.

---

## Ide 7 — BLUF sebagai keputusan, bukan gaya penulisan

**Desk:** Ideas & Practice. **Sudut kita:** bottom-line-up-front berguna hanya jika pembaca bisa menguji kalimat pertama itu; kalimat pertama yang salah justru lebih berbahaya daripada paragraf panjang.

**Topik Ahrefs blog:** `bluf` — "What Is BLUF? How to Write Bottom Line Up Front". Data deskripsi sumber saja; jangan klaim efek terukur.

**Kenapa cocok:** beririsan dengan `decision-memos-that-survive-review` tapi beda fokus (urutan informasi vs struktur keputusan).

---

## Prioritas & urutan

| # | Ide | Desk | Prioritas | Alasan |
|---|---|---|---|---|
| 1 | Sitasi AI: apa yang dibuktikan | Tech/Business | Tinggi | Data segar, celah jelas, banyak artikel pendukung |
| 2 | Stabilitas sitasi | Tech | Tinggi | Menjawab kebutuhan auto-check harian |
| 3 | Jenis mention | Business | Tinggi | Angka korelasi kuat, mudah dibingkai hati-hati |
| 4 | AI Overview komersial | Business | Sedang | Butuh hati-hati jangan jadi "prediksi tren" |
| 5 | Agentic framework | Tech | Sedang | Sumber Make lebih konseptual, butuh referensi tambahan |
| 6 | Profit-based ads | Business | Sedang | YMYL ringan, harus jelas hypotetikal |
| 7 | BLUF | Ideas | Rendah | Mirip artikel existing |

## Yang TIDAK sayaambil

-概论 "topical authority 2027", "AI-influenced traffic metric", "AI rank tracking tools", "100 most mentioned brands" — terlalu dekat dengan produk/klaim vendor, atau hanya daftar.
- "Barnacle SEO", "shadow AI" — menarik tapi butuh riset terpisah dan berisiko masuk vertical yang tidak kita punya.
- Semua angka yang tidak punya penyebut atau hanya headline tanpa metodologi.

## Langkah berikutnya

Pilih 2–3 ide prioritas → writer draft → QA → promosi. Target 668 tetap; artikel baru menambah, bukan mengganti.
