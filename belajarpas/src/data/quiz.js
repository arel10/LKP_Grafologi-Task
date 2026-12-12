// Kode: V = visual, A = auditori, K = kinestetik. Kode tidak ditampilkan ke pengguna.
export const questions = [
  {
    text: 'Besok ada ulangan. Apa yang paling sering kamu lakukan?',
    options: [
      { code: 'V', text: 'Bikin rangkuman berwarna atau mind map' },
      { code: 'A', text: 'Menjelaskan materi dengan suara keras' },
      { code: 'K', text: 'Mengerjakan latihan soal sambil coret-coret' },
    ],
  },
  {
    text: 'Saat guru atau dosen menjelaskan, kamu paling cepat paham kalau...',
    options: [
      { code: 'A', text: 'Penjelasannya runtut dan enak didengar' },
      { code: 'K', text: 'Ada praktik atau simulasi' },
      { code: 'V', text: 'Ada gambar, bagan, atau slide' },
    ],
  },
  {
    text: 'Mau belajar aplikasi baru. Kamu akan...',
    options: [
      { code: 'K', text: 'Langsung klik-klik dan coba sendiri' },
      { code: 'V', text: 'Lihat tangkapan layar atau diagram langkahnya' },
      { code: 'A', text: 'Minta teman menjelaskan' },
    ],
  },
  {
    text: 'Yang paling gampang kamu ingat dari sebuah pelajaran adalah...',
    options: [
      { code: 'V', text: 'Letak tulisan, warna, atau gambarnya' },
      { code: 'K', text: 'Kegiatan yang kamu lakukan waktu itu' },
      { code: 'A', text: 'Ucapan atau cerita pengajarnya' },
    ],
  },
  {
    text: 'Saat menghafal, kamu biasanya...',
    options: [
      { code: 'A', text: 'Mengulang dengan diucapkan atau direkam' },
      { code: 'V', text: 'Menulis di kartu atau tempelan catatan' },
      { code: 'K', text: 'Sambil jalan atau menggerakkan tangan' },
    ],
  },
  {
    text: 'Saat kerja kelompok, kamu paling suka bagian...',
    options: [
      { code: 'K', text: 'Membuat prototipe, alat peraga, atau uji coba' },
      { code: 'A', text: 'Diskusi dan presentasi' },
      { code: 'V', text: 'Mendesain slide atau infografis' },
    ],
  },
  {
    text: 'Hal yang paling mengganggu konsentrasimu adalah...',
    options: [
      { code: 'V', text: 'Meja atau layar yang berantakan' },
      { code: 'A', text: 'Suara obrolan atau musik berlirik' },
      { code: 'K', text: 'Harus duduk diam terlalu lama' },
    ],
  },
  {
    text: 'Kalau lupa jalan ke suatu tempat, kamu akan...',
    options: [
      { code: 'A', text: 'Tanya orang dan dengarkan arahannya' },
      { code: 'K', text: 'Jalan saja sambil mengingat rute yang pernah dilewati' },
      { code: 'V', text: 'Buka peta' },
    ],
  },
]

export const results = {
  V: {
    name: 'Visual',
    title: 'Kamu cenderung Visual',
    description:
      'Kamu lebih nyaman memahami materi lewat gambar, warna, dan susunan.',
    tips: [
      'Ubah satu bab jadi mind map satu halaman.',
      'Pakai maksimal tiga warna stabilo, masing-masing punya arti.',
      'Tutup buku, lalu gambar ulang bagannya dari ingatan.',
    ],
  },
  A: {
    name: 'Auditori',
    title: 'Kamu cenderung Auditori',
    description:
      'Kamu lebih nyaman memahami materi lewat mendengar dan berbicara.',
    tips: [
      'Jelaskan materi ke teman seolah kamu pengajarnya.',
      'Rekam ringkasan 3 menit, lalu dengarkan di perjalanan.',
      'Setelah mendengarkan, ucapkan lagi poinnya tanpa melihat catatan.',
    ],
  },
  K: {
    name: 'Kinestetik',
    title: 'Kamu cenderung Kinestetik',
    description:
      'Kamu lebih nyaman memahami materi lewat mencoba dan bergerak.',
    tips: [
      'Kerjakan latihan soal dulu, baru cek teorinya.',
      'Belajar 25 menit, lalu bergerak 5 menit.',
      'Buat contoh nyata, eksperimen kecil, atau kartu yang bisa disusun ulang.',
    ],
  },
}

// Gunakan {gaya} diganti nama gaya lain, mis. tieNote(results.A.name)
export const tieNote = (styleName) => `Kamu sama kuatnya di gaya ${styleName}.`

export const resultNote =
  'Ini gambaran preferensimu, bukan batas kemampuanmu. Coba juga cara belajar lain dan lihat mana yang membuatmu paling ingat.'
