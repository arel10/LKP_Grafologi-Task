# Aturan Proyek BelajarPas

## Konteks
BelajarPas adalah kuis gaya belajar (produk fiktif) untuk siswa SMA dan mahasiswa Indonesia. Satu aplikasi berisi landing page (`/`) dan kuis (`/kuis`).

## Dokumen acuan
Baca dokumen yang relevan sebelum mengubah kode:
- Fitur: `docs/PRD.md`
- Teks kuis dan penilaian: `docs/KONTEN_KUIS.md`
- Landing page: `docs/LANDING_PAGE.md`
- Tampilan: `docs/DESIGN.md`
- Teknis: `docs/TECH_SPEC.md`

## Stack
React (JavaScript, `.jsx`), Vite, Tailwind CSS v4 lewat `@tailwindcss/vite`, React Router. Deploy ke Vercel.

## Aturan
- Jangan menambah backend, basis data, login, analytics, atau library UI.
- Nama dan email hanya disimpan di state React. Jangan dikirim atau disimpan ke mana pun.
- Semua teks antarmuka berbahasa Indonesia santai dan sopan, memakai sapaan "kamu".
- Teks soal, hasil, dan tips diambil persis dari `docs/KONTEN_KUIS.md`.
- Jangan membuat testimoni, jumlah pengguna, rating, atau klaim ilmiah palsu.
- Desain mobile-first, diuji pada lebar 360 px.
- Komponen kecil dan mudah dibaca. Data dipisahkan dari tampilan.
- Kerjakan satu tahap per permintaan. Jalankan `npm run build` di akhir tiap tahap dan perbaiki semua error.
- Di akhir tahap, laporkan file yang diubah dan cara mengujinya.
