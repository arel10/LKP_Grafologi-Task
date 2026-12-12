# BelajarPas

**BelajarPas** adalah aplikasi web kuis refleksi gaya belajar untuk siswa SMA dan mahasiswa Indonesia. Dalam sekitar 2 menit, pengguna menjawab 8 pertanyaan singkat untuk mengenali kecenderungan preferensi belajarnya (**Visual**, **Auditori**, atau **Kinestetik**) beserta rincian skor dan tips belajar praktis yang bisa langsung dicoba.

## Fitur Utama

- **Landing Page (`/`):**
  - *Floating pill navbar* responsif dengan penanda section aktif (*scroll-spy*).
  - Hero section bergaya **Vibrant Learning** dengan ilustrasi pelajar dan strip manfaat.
  - Pratinjau interaktif contoh hasil 3 gaya belajar (`HeroPreview`), kartu 3 kategori berilustrasi, contoh soal interaktif (`QuizTeaser`), timeline vertikal 3 langkah (`HowItWorksTimeline`), manfaat, serta accordion FAQ (`LandingFaq`).
- **Kuis 8 Pertanyaan (`/kuis`):**
  - Satu pertanyaan per layar dengan **8 ilustrasi flat kontekstual** yang berbeda di setiap slide.
  - Progress bar berdasarkan jumlah soal terjawab, navigasi maju/mundur dengan retensi jawaban, titik lompat cepat ke soal yang sudah diisi, serta pintasan keyboard (`1`/`2`/`3` dan `Enter`).
  - Rute `/quiz` otomatis diarahkan ke `/kuis`.
- **Formulir Data Sementara:**
  - Validasi nama (minimal 2 karakter) dan format email sebelum hasil ditampilkan, dilengkapi indikator validasi *real-time* dan pesan error yang jelas.
- **Halaman Hasil:**
  - Banner selebrasi 2 kolom mengikuti warna kategori pemenang beserta ilustrasi pelajar sesuai gaya belajar.
  - Grafik donut SVG 3 warna + rincian skor tiap gaya (termasuk catatan khusus apabila skor seri).
  - Kartu tips belajar interaktif untuk menandai target harian, tab eksplorasi tips gaya lain, tombol `Salin` ringkasan ke clipboard, serta tombol `Coba Lagi` / `Ulangi Kuis`.
- **Responsif Penuh:**
  - Dirancang *mobile-first* dan nyaman digunakan mulai lebar `320px`, `360px`, `390px`, tablet (`768px`), hingga desktop (`1440px+`).

## Tech Stack

- **Framework:** React 19 (JavaScript / `.jsx`)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router 8
- **Linter:** Oxlint
- **Deployment:** Vercel (konfigurasi SPA rewrite di `belajarpas/vercel.json`)

## Struktur Proyek

```text
.
├── README.md
└── belajarpas/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── vercel.json
    ├── public/
    │   └── favicon.svg
    ├── docs/
    │   ├── DESIGN.md          # Design system Vibrant Learning
    │   ├── LANDING_PAGE.md    # Spesifikasi struktur & konten landing page
    │   ├── PRD.md             # Kebutuhan produk
    │   ├── KONTEN_KUIS.md     # Sumber 8 soal, aturan skor, hasil, dan tips
    │   └── TECH_SPEC.md       # Spesifikasi teknis & deploy
    ├── scripts/
    │   └── test-score.mjs     # Pengujian otomatis algoritma penilaian & seri
    └── src/
        ├── App.jsx            # Routing "/" dan "/kuis"
        ├── index.css          # Design tokens Tailwind v4 & komponen dasar
        ├── assets/            # Ilustrasi pelajar (Visual, Auditori, Kinestetik)
        ├── data/              # Data soal (quiz.js) & metadata gaya (styleMeta.js)
        ├── utils/             # Logika penilaian skor (score.js)
        ├── pages/             # Halaman Landing.jsx & Quiz.jsx
        └── components/        # Navbar, Logo, HeroVisualStage, HeroPreview, QuizTeaser,
                               # HowItWorksTimeline, LandingFaq, QuizSlideVisual,
                               # QuestionCard, ProgressBar, LeadForm, Result, Icons, Illustrations
```

## Menjalankan Secara Lokal

Pastikan **Node.js 20.19+** atau **22.12+** sudah terpasang.

```bash
cd belajarpas
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).

### Perintah Lainnya

```bash
# Build produksi
npm run build

# Pratinjau hasil build produksi
npm run preview

# Jalankan linter pada kode sumber
npx oxlint src

# Jalankan pengujian logika perhitungan skor (termasuk skenario seri)
node scripts/test-score.mjs
```

## Deploy ke Vercel

1. Push repository ke GitHub.
2. Di Vercel, pilih **Add New → Project** lalu impor repository ini.
3. Atur **Root Directory** ke `belajarpas`.
4. Pastikan preset **Vite**, build command `npm run build`, dan output directory `dist`.
5. Deploy — file `belajarpas/vercel.json` sudah mengatur rewrite SPA agar rute `/kuis` dapat dibuka langsung tanpa 404.

## Catatan Privasi & Kejujuran Produk

- **Tanpa backend atau penyimpanan permanen:** Nama dan email yang diisi pada langkah terakhir hanya hidup sementara di state React di browser untuk menampilkan halaman hasil demo, tidak dikirim ke server atau layanan eksternal mana pun.
- **Bukan alat diagnosis:** Hasil BelajarPas merupakan cerminan preferensi belajar berdasarkan jawaban kuis saat ini, bukan diagnosis ilmiah atau batas permanen kemampuan seseorang. Pengguna tetap didorong mencoba dan memadukan berbagai metode belajar.
