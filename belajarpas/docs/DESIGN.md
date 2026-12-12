# BelajarPas — Design System

> Dokumen acuan visual dan sistem desain **BelajarPas** dengan gaya **Vibrant Learning** yang bersih, terarah, dan konsisten di mobile, tablet, maupun desktop.

## 1. Arah Desain

BelajarPas adalah kuis refleksi ringan untuk siswa SMA dan mahasiswa guna mengeksplorasi preferensi belajar mereka: **Visual**, **Auditori**, atau **Kinestetik**.

**Karakter visual**
- Ramah, cerah, energik, dan terarah.
- Nuansa **buku catatan pelajar** dengan latar terang, tekstur *dot-grid* super halus (`.bg-dot-subtle`), serta ilustrasi flat bergaris navy.
- Permukaan kartu tetap putih bersih (`#FFFFFF`) dengan hairline halus dan bayangan netral berlapis — tanpa blur blob, tanpa glow warna, dan tanpa tampilan seperti dashboard admin.

**Prinsip utama**
1. Utamakan keterbacaan dan satu tindakan utama yang jelas per layar.
2. Pertahankan skala spasi kelipatan 4px, konsistensi warna, radius, tipografi, dan ikon.
3. Gunakan animasi singkat dan berbasis GPU (`transform`, `opacity`); hormati `prefers-reduced-motion`.
4. Jangan membuat klaim diagnosis ilmiah, statistik palsu, atau label kemampuan permanen.

## 2. Palet Warna

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| Canvas (`--color-canvas`) | `#F3F5FC` | Latar halaman utama |
| Surface (`--color-surface`) | `#FFFFFF` | Kartu utama, panel, dan header |
| Surface Subtle (`--color-surface-subtle`) | `#F8FAFE` | Permukaan dalam kartu, input, tab track |
| Warm Cream (`--color-cream`) | `#FEF5D8` | Kartu tips belajar (`border: #F5E1A8`) |
| Deep Navy (`--color-navy`) | `#1B2E6B` | Heading dan teks utama |
| Brand Blue (`--color-brand-blue`) | `#223D94` | Aksen merek dan ikon |
| Secondary Text (`--color-ink-secondary`) | `#48567A` | Paragraf dan keterangan isi |
| Muted Text (`--color-muted`) | `#687596` | Meta, label kecil, caption |
| Border (`--color-border`) | `rgb(27 46 107 / 0.1)` | Garis batas kartu dan pemisah halus |
| Border Strong (`--color-border-strong`) | `rgb(27 46 107 / 0.18)` | Garis batas input dan tombol sekunder |
| Primary Blue / Visual (`--color-visual`) | `#2563EB` | Aksen biru, link, kategori Visual (`tint: #EFF6FF`, `border: #BFDBFE`, `text: #1D4ED8`) |
| Purple / Auditori (`--color-purple`) | `#6D3BE8` | CTA utama, progress bar, kategori Auditori (`hover: #5A2BD0`, `light: #E8E3FA`, `option: #F4F0FF`, `text: #5B21B6`) |
| Orange / Kinestetik (`--color-orange`) | `#F78C1F` | Sorotan headline, kategori Kinestetik (`strong: #E67512`, `tint: #FFF4E6`, `border: #FED7AA`, `text: #B45309`) |
| Yellow (`--color-yellow`) | `#FACC15` | Aksen garis lengkung, ornamen, ikon (`tint: #FEFCE8`) |
| Success (`--color-success`) | `#16A34A` | Checklist, validasi input positif (`tint: #ECFDF3`) |
| Error (`--color-error`) | `#DC2626` | Pesan dan status error form (`tint: #FEF2F2`) |

**Aturan penggunaan warna**
- Latar utama: `#F3F5FC` dan `#FFFFFF`; teks utama `#1B2E6B`.
- CTA utama: ungu solid `#6D3BE8` dengan teks putih dan *specular top highlight* tipis.
- Oranye dan kuning hanya untuk penekanan visual, bukan blok paragraf panjang.
- Pastikan seluruh pasangan teks dan latar menjaga kontras yang nyaman dibaca.

## 3. Tipografi

- **Heading & Brand:** `Poppins` (`500`, `600`, `700`, `800`), fallback `sans-serif`.
- **Body & UI:** `Inter` (`400`, `500`, `600`), fallback `sans-serif`.
- **H1 Hero:** desktop `46–54px` (`font-extrabold`), mobile `30–34px`.
- **H2 Section:** desktop `32–34px` (`font-bold`), mobile `26px`.
- **Body:** `15–18px` dengan `line-height: 1.6`.
- **Helper / Meta:** `12–14px`; seluruh angka, progres, dan skor memakai `tabular-nums`.
- Hindari label uppercase dengan *tracking* lebar dan hindari italic untuk penekanan.

## 4. Layout & Grid

- **Konten Landing Desktop:** `max-w-[1200px]`, rata tengah, padding horizontal `16px` mobile (`px-4`), `24px` tablet (`sm:px-6`), `40px` desktop (`lg:px-10`).
- **Konten Kuis, Form, & Hasil:** `max-w-[940px]` hingga `max-w-[1040px]`, rata tengah.
- **Jarak antarsection:** `48–64px` mobile (`py-12`/`sm:py-16`), `80px` desktop (`lg:py-20`).
- **Transisi Hero:** Gelombang penuh melengkung (`HeroCornerWaves`) dengan lapisan biru pastel (`#DBEAFE`, `#BFDBFE`) menuju warna `#F3F5FC` section berikutnya tanpa garis batas keras.

## 5. Komponen Utama

### Logo & Header (`Logo.jsx`, `Navbar.jsx`)
- **Logo:** Emblem topi wisuda dua-tone (biru-navy) dengan rumbai kuning-oranye dan lengkungan oranye di dalam badge lembut `#EFF4FF`, dipadukan wordmark **Belajar** (navy) + **Pas** (oranye) bergaris lengkung kuning tipis di bawah `Pas`.
- **Navbar Landing:** *Floating pill sticky navbar* (`h-14` mobile, `h-[68px]` desktop) dengan efek kaca buram saat scroll, navigasi pill tengah (`Tentang`, `Cara Kerja`, `Manfaat`, `FAQ`) ber-*scroll-spy*, tombol `Mulai Kuis →` di kanan, dan dropdown menu mobile yang dapat ditutup dengan tombol `Escape`.
- **Header Kuis:** Ringkas di atas kanvas `#F3F5FC` — menampilkan logo di kiri, progress bar di tengah (`Pertanyaan X dari 8` / `Langkah Terakhir`), serta tombol ikon `Beranda` (atau `Ulangi Kuis` pada halaman hasil) di kanan.

### Tombol (`.btn-primary`, `.btn-secondary`, `.btn-header`)
- Tinggi `48–52px`, radius penuh (`rounded-full`), padding horizontal `24–28px`.
- **Primary:** Ungu solid `#6D3BE8`, teks putih, *top highlight* tipis + bayangan netral berlapis, hover `-translate-y-0.5`, disabled abu-abu terbaca.
- **Secondary:** Putih dengan hairline `border-border-strong`, teks navy, hover `#F4F0FF` dan `-translate-y-0.5`.
- Focus state `:focus-visible` dengan outline ungu `2px` dan offset `2px`.

### Cards & Surfaces (`.card-surface`)
- Radius `24px` (`rounded-3xl`), latar putih `#FFFFFF`, hairline `rgb(27 46 107 / 0.1)`, bayangan netral berlapis `0 1px 2px rgb(27 46 107 / 0.04), 0 12px 32px rgb(27 46 107 / 0.06)`.

### Halaman Kuis (`Quiz.jsx`, `ProgressBar.jsx`, `QuestionCard.jsx`)
- **Progress bar:** Teks `Pertanyaan X dari 8`, track `#E8E3FA`, fill `#6D3BE8`, tinggi `8px`, radius penuh, dianimasikan dengan `transform: scaleX(...)` sesuai jumlah pertanyaan terjawab.
- **Panggung 1 kartu putih:** Sisi kiri menampilkan **8 ilustrasi kontekstual unik** (`QuizSlideVisual.jsx`, satu per pertanyaan) dan titik navigasi untuk melompat kembali ke soal yang sudah dijawab; sisi kanan menampilkan pertanyaan dan 3 kartu pilihan jawaban.
- **Pilihan jawaban:** Kartu lebar penuh (`min-h-14` mobile, `min-h-16` desktop), indikator radio lingkaran kiri (ring ungu + titik putih saat dipilih, latar `#F4F0FF`, border ungu `2px`), pintasan keyboard `1`/`2`/`3` & `Enter`, serta *sticky action bar* di mobile.

### Halaman Form (`LeadForm.jsx`)
- Layout 2 kolom dalam 1 kartu putih: ilustrasi amplop biru tersenyum (`FormEnvelopeIllustration`) di kiri dan form di kanan.
- Badge status `8/8 pertanyaan selesai`, label terlihat (`Nama Lengkap`, `Email Aktif`), input tinggi `48px` (`rounded-xl`, font `16px` untuk mencegah *auto-zoom* iOS), ikon kiri, validasi error spesifik dengan `role="alert"`, serta ikon centang hijau *real-time* saat input valid.

### Halaman Hasil (`Result.jsx`)
- **Banner Selebrasi 2 Kolom:** Latar pastel bertekstur *dot-grid* mengikuti warna kategori pemenang, kiri berisi sapaan nama pengguna + skor/persentase, pill kategori dominan berikon, deskripsi, catatan seri (bila imbang), serta tombol `Kembali ke Beranda`, `Coba Lagi`, dan `Salin` ringkasan; kanan berisi potret lingkaran pelajar + lencana piala mini & ciri kategori.
- **Dua Kartu Seimbang di Bawahnya:**
  1. **Tips Belajar untukmu** (`#FEF5D8`): checklist interaktif untuk menandai target hari ini + tab `Visual · Auditori · Kinestetik` untuk mengintip variasi tips gaya lain.
  2. **Komposisi Skormu:** grafik donut SVG 3 warna dengan persentase dominan di tengah + daftar urutan skor dan bar animasi.

## 6. Ilustrasi & Ikon

- Ilustrasi pelajar bergaya flat vector penuh warna dalam bingkai lingkaran putih bersih (bebas pergeseran warna).
- 8 ilustrasi flat vektor kontekstual per soal kuis, amplop biru tersenyum di form, piala mini di hasil, serta jurnal & pesawat kertas di CTA penutup memakai ketebalan garis navy (`#1B2E6B`) yang seragam.
- Ikon antarmuka berupa SVG kustom gaya Lucide (`Icons.jsx`) dengan `strokeWidth={1.75}` konsisten, tanpa emoji sebagai pengganti ikon.

## 7. Motion & Interaksi

- Satu kurva easing utama: `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-smooth`).
- Durasi feedback hover/klik `150ms`, perpindahan konten `200–240ms`, animasi bar/donut `300–500ms`.
- Hanya menganimasikan properti ringan (`color`, `background-color`, `border-color`, `opacity`, `transform`); tanpa animasi looping yang mengganggu dan menghormati `prefers-reduced-motion`.

## 8. Responsif

- **Desktop (`>= 1024px`):** Hero 2 kolom dengan kartu kategori mengambang di sekitar potret, strip manfaat 4 kolom berpemisah halus, 3 kartu kategori sejajar, timeline vertikal 2 kolom (intro sticky kiri + rel vertikal kanan), kuis/form/hasil 2 kolom.
- **Tablet (`640–1023px`):** Ukuran heading dan jarak menyusut proporsional, navigasi pill tengah rapi tanpa tumpang tindih.
- **Mobile (`320–639px`):**
  - Navbar ringkas 1 baris bahkan di lebar `320px`.
  - Kartu mengambang di Hero dan Result berpindah otomatis ke baris rapi di bawah potret agar tidak menutupi ilustrasi atau terpotong tepi layar.
  - Strip manfaat menjadi grid `2×2`, tab switcher melebar rata 3 kolom, tombol aksi kuis/form menempel di bawah layar (`sticky bottom-0`) dengan `whitespace-nowrap`, tanpa *horizontal scrolling*.

## 9. Aksesibilitas & Batasan Produk

- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`, `fieldset`, `legend`, `form`, `label`, `button`), `aria-expanded`, `aria-selected`, `aria-pressed`, `role="progressbar"`, dan `role="alert"`.
- Semua ilustrasi informatif memiliki `alt` / `aria-label` deskriptif; elemen dekoratif memakai `aria-hidden="true"`.
- Tidak menggunakan backend, basis data, login, atau penyimpanan data permanen; nama dan email hanya hidup sementara di state React.
- Hasil ditegaskan sebagai gambaran preferensi berdasarkan jawaban, bukan diagnosis atau label permanen.
