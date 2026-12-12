# BelajarPas — Landing Page Specification

> Spesifikasi konten, struktur, dan perilaku landing page **BelajarPas** berdasarkan implementasi final bergaya **Vibrant Learning** (`docs/DESIGN.md`).

## 1. Tujuan Halaman

Mendorong siswa SMA dan mahasiswa mencoba kuis singkat untuk mengeksplorasi preferensi belajar mereka dengan tampilan yang ringkas, ringan dipindai, dan ramah perangkat mobile.

- **Audiens:** Siswa SMA dan mahasiswa.
- **Konversi utama:** Klik tombol CTA menuju halaman kuis (`/kuis`; rute `/quiz` otomatis diarahkan ke `/kuis`).
- **Pesan produk:** Kuis refleksi singkat yang membantu pengguna mengenali cara belajar yang terasa paling nyaman bagi mereka.
- **Kejujuran produk:** Tidak menampilkan testimoni palsu, klaim jumlah pengguna (`+10k siswa`), jaminan peningkatan nilai, atau klaim diagnosis ilmiah.

## 2. Header / Navigasi (`Navbar.jsx`)

- **Tampilan:** *Floating pill sticky navbar* dengan latar kaca buram saat scroll.
- **Kiri:** Logo `BelajarPas` (emblem topi wisuda dua-tone + wordmark navy-oranye bergaris lengkung kuning) — klik kembali ke bagian paling atas.
- **Tengah (desktop & tablet):** Navigasi pill dengan *scroll-spy* aktif:
  - `Tentang` (`#tentang`)
  - `Cara Kerja` (`#cara-kerja`)
  - `Manfaat` (`#manfaat`)
  - `FAQ` (`#faq`)
- **Kanan:** Tombol pill ungu `Mulai Kuis →` menuju `/kuis`.
- **Mobile (`< 768px`):** Logo ringkas, tombol `Mulai Kuis`, dan tombol menu hamburger yang membuka dropdown floating (dapat ditutup dengan klik link atau tombol `Escape`).

## 3. Hero Section

- **Latar:** Putih bertekstur *dot-grid* super halus (`.bg-dot-subtle`) dengan gelombang bawah penuh (`HeroCornerWaves`) yang menyatu mulus ke warna `#F3F5FC` section berikutnya.
- **Headline (tanpa eyebrow pill di atasnya):**
  - `Temukan Gaya Belajarmu,` (Deep Navy `#1B2E6B`, Poppins ExtraBold)
  - `Belajar Jadi Lebih Pas!` (Orange `#F78C1F`, dilengkapi garis lengkung kuning tipis di bawah `Lebih Pas!`)
- **Deskripsi:**
  > Kenali preferensi belajarmu—visual, auditori, atau kinestetik—plus tips praktis yang bisa langsung dicoba.
- **CTA utama:** `Mulai Kuis Sekarang →` (tombol pill ungu menuju `/kuis`).
- **Microcopy di bawah CTA:** `8 pertanyaan · Gratis · Tanpa login` dengan 3 titik warna kategori (biru, ungu, oranye).
- **Visual kanan (`HeroVisualStage.jsx`):**
  - Potret lingkaran pelajar tersenyum memegang buku di atas bingkai putih murni, dikelilingi awan pastel kuning & biru langit, cincin orbit putus-putus, dan ornamen bintang.
  - Pada tablet/desktop: 4 kartu mengambang ringkas (**Visual**, **Auditori**, **Kinestetik**, dan kartu mikro **8 Soal · ~2 mnt**).
  - Pada mobile (`< 640px`): 3 pill kategori rapi tepat di bawah potret agar ilustrasi tidak tertutup.

## 4. Strip Manfaat Singkat

Ditampilkan dalam satu panel putih mengambang di bagian bawah Hero (grid `2×2` pada mobile, `4` kolom dengan pemisah halus pada desktop):

1. **Kenali Preferensimu** — Tahu cara belajar yang nyaman.
2. **Tips Praktis** — Langsung bisa kamu coba.
3. **Lebih Terarah** — Jadi bahan refleksi belajar.
4. **Cepat & Ringan** — Hanya 8 pertanyaan singkat.

## 5. Section Masalah & Pratinjau (`#tentang`)

Layout 2 kolom di desktop:
- **Kiri:**
  - **Judul:** `Sudah belajar lama, tapi materi cepat lupa?`
  - **Ringkasan:** `Tiap orang punya cara nyaman yang berbeda—lewat gambar, penjelasan, atau mencoba langsung.`
  - **3 poin tantangan harian (`01`–`03`):**
    1. Baca berulang-ulang, besoknya tetap lupa
    2. Ikut cara teman, malah terasa nggak cocok
    3. Bingung mulai belajar dari mana
- **Kanan (`HeroPreview.jsx`):**
  - Kartu pratinjau hasil kuis interaktif dengan tab switcher `Visual · Auditori · Kinestetik` yang menampilkan contoh judul hasil, deskripsi, sebaran bar skor, dan 1 contoh tips.

## 6. Section Tiga Kategori (`Visual`, `Auditori`, `Kinestetik`)

Tiga kartu sejajar di desktop (bertumpuk di mobile), dirancang ringkas dan visual tanpa kotak `Tip:` berulang:
- Setiap kartu memiliki header berwarna pastel lembut bertekstur *dot-grid*, potret lingkaran pelajar sesuai kategori (zoom halus saat hover), ikon kategori di sudut kanan atas, nama kategori, 1 kalimat deskripsi, dan 2 tag kata kunci:
  - **Visual:** `Terbantu lewat diagram, warna, dan catatan visual.` — Tag: `Diagram`, `Catatan warna`.
  - **Auditori:** `Nyaman paham lewat penjelasan dan diskusi.` — Tag: `Penjelasan`, `Diskusi`.
  - **Kinestetik:** `Cepat tangkap saat langsung mencoba dan praktik.` — Tag: `Latihan soal`, `Simulasi`.
- **Catatan kaki:** `Hasil menggambarkan preferensi berdasarkan jawabanmu, bukan batas kemampuan atau label permanen.`

## 7. Section Contoh Soal Interaktif (`QuizTeaser.jsx`)

Memberikan pengalaman mini sebelum masuk ke kuis utama:
- **Kiri:** Badge `Coba 1 contoh soal`, judul `Seperti ini bentuk pertanyaannya`, deskripsi 1 baris, dan pratinjau progress bar mini (`0/8` → `1/8`).
- **Kanan:** 1 contoh pertanyaan dengan 3 pilihan radio seperti halaman kuis sungguhan; saat dipilih, muncul ringkasan arah preferensi beserta tautan lanjut ke `/kuis`.

## 8. Section Cara Kerja — Timeline Vertikal (`#cara-kerja`, `HowItWorksTimeline.jsx`)

Layout 2 kolom pada desktop:
- **Kiri (sticky):** Judul `Tiga langkah, selesai dalam 2 menit`, deskripsi singkat, dan 3 kartu angka faktual (`8 Soal`, `~2 mnt Durasi`, `Gratis Tanpa login`).
- **Kanan (timeline vertikal dari atas ke bawah):** Rel garis vertikal menghubungkan 3 node bernomor:
  1. **Jawab 8 pertanyaan** (`~1,5 menit`) — Pilih kebiasaan belajar yang paling pas denganmu. Jawaban bisa diubah kapan saja.
  2. **Isi nama dan email** (`Sementara di browser`) — Data dummy hanya untuk menampilkan hasil demo—tidak dikirim atau disimpan permanen.
  3. **Lihat hasil dan tips** (`Langsung tampil`) — Dapatkan kecenderungan utama, sebaran skor ketiganya, dan 3 tips siap coba.

## 9. Section Manfaat (`#manfaat`)

- **Kiri:** Judul `Bukan satu cara paling benar, temukan yang pas` + kalimat pemantik untuk memadukan strategi belajar sesuai materi.
- **Kanan:** 4 kartu manfaat dalam grid `2×2` dengan ikon warna variatif:
  1. **Kenali pola belajarmu** — Refleksikan kebiasaan yang selama ini paling nyaman.
  2. **Tips langsung praktik** — Ide strategi konkret yang bisa dicoba hari ini.
  3. **Eksplorasi cara baru** — Bantu padukan visual, audio, dan praktik sesuai materi.
  4. **Ringkas & mudah dibaca** — Skor ketiganya tampil jelas dalam satu layar.

## 10. Section FAQ (`#faq`, `LandingFaq.jsx`)

Accordion 3 pertanyaan singkat (tertutup secara default agar halaman tetap ringkas):
1. Apakah hasil kuis ini diagnosis ilmiah?
2. Apakah nama dan email saya disimpan?
3. Bagaimana jika skor dua gaya belajar saya seri?

## 11. CTA Penutup

Panel `#EEF2FF` bertekstur *dot-grid* dengan aksen wave sudut oranye-kuning (`QuizCornerWave`) dan ilustrasi jurnal + pesawat kertas (`ClosingCtaIllustration`):
- **Headline:** `Siap kenali preferensi belajarmu?`
- **Deskripsi:** `8 pertanyaan singkat, langsung dapat tips belajarnya.`
- **Button:** `Mulai Kuis Sekarang →` menuju `/kuis`.

## 12. Footer

- Logo `BelajarPas` dan deskripsi singkat: `Kuis refleksi preferensi belajar untuk pelajar dan mahasiswa.`
- Tautan anchor: `Tentang`, `Cara Kerja`, `Manfaat`, `FAQ`.
- Catatan: `BelajarPas adalah demo/kuis refleksi, bukan alat diagnosis atau penilaian akademik.`
- Copyright tahun berjalan (`© {tahun} BelajarPas`).

## 13. Disiplin CTA & Alur Pengunjung

- Tombol CTA utama dibatasi secara sengaja pada **3 titik fokus**: Header sticky (`Mulai Kuis →`), Hero (`Mulai Kuis Sekarang →`), dan CTA Penutup (`Mulai Kuis Sekarang →`), sehingga halaman terasa bersih dan tidak repetitif.
- Alur: Landing page → Klik CTA → `/kuis` (8 pertanyaan berilustrasi kontekstual) → Form nama & email → Halaman hasil (selebrasi 2 kolom, tips interaktif, grafik donut skor) → Kembali ke beranda atau ulangi kuis.

## 14. Catatan Tampilan Mobile

- Mobile-first dan nyaman diuji mulai lebar `320px`, `360px`, `390px`, hingga `768px`.
- Urutan hero di mobile: headline, deskripsi, CTA full-width, microcopy, potret + 3 pill kategori, strip manfaat `2×2`.
- Navbar tetap 1 baris tanpa sempit dan tidak ada *horizontal scrolling* di seluruh section.

## 15. Acceptance Checklist

- [x] Logo dan floating pill navbar tampil konsisten di desktop, tablet, dan mobile.
- [x] Headline hero memiliki penekanan navy + oranye dengan garis aksen kuning.
- [x] CTA hero terlihat tanpa scroll pada desktop umum dan seluruh CTA mengarah ke `/kuis`.
- [x] Jumlah tombol CTA bersih dan terfokus (Header, Hero, CTA Penutup).
- [x] Section masalah + pratinjau interaktif, 3 kategori berilustrasi, contoh soal interaktif, timeline vertikal cara kerja, manfaat, FAQ, CTA penutup, dan footer tersedia.
- [x] Transisi wave hero menyatu mulus ke section berikutnya tanpa garis potong keras.
- [x] Tidak ada statistik/testimoni palsu maupun klaim diagnosis ilmiah.
- [x] Semua gambar/ilustrasi memiliki `alt` / `aria-label` yang sesuai dan bebas *horizontal scroll*.
