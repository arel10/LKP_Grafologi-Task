# PRD: BelajarPas

## Masalah
Banyak siswa SMA dan mahasiswa sudah belajar lama, tetapi materinya cepat lupa. Mereka sering hanya membaca ulang dan belum mencoba cara belajar lain.

## Tujuan
Dalam sekitar 2 menit, pengguna mengetahui kecenderungan gaya belajarnya dan mendapat tips yang bisa langsung dicoba.

## Pengguna
Siswa SMA dan mahasiswa, mayoritas membuka lewat HP.

## Fitur
| Kode | Fitur | Kriteria selesai |
|---|---|---|
| F1 | Kuis 8 soal | Satu soal per layar, 3 pilihan, ada progres, bisa kembali dan mengubah jawaban |
| F2 | Formulir nama dan email | Muncul setelah soal ke-8, sebelum hasil. Nama minimal 2 karakter, format email valid, pesan error jelas |
| F3 | Halaman hasil | Gaya dominan, skor tiap gaya, 3 tips, tombol ulangi kuis |
| F4 | Landing page | Sesuai `LANDING_PAGE.md`, tombol menuju `/kuis` |

## Alur
Landing page → Mulai kuis → 8 soal → Nama dan email → Hasil → Ulangi atau kembali ke beranda

## Di luar cakupan
Login, basis data, pengiriman email, pembayaran, panel admin, dan analytics.

## Catatan kejujuran produk
Bukti ilmiah bahwa mengajar sesuai "gaya belajar" meningkatkan hasil belajar masih lemah (Pashler dkk., 2008). Karena itu hasil kuis disebut **kecenderungan atau preferensi**, bukan diagnosis, dan pengguna didorong mencoba berbagai cara belajar.
