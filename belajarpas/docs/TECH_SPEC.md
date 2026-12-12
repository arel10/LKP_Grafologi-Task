# Spesifikasi Teknis

## Kebutuhan
Node.js 20.19+ atau 22.12+, Git, akun GitHub, dan akun Vercel.

## Setup
```bash
npm create vite@latest . -- --template react
# jika folder tidak kosong, pilih "Ignore files and continue"
npm install
npm install tailwindcss @tailwindcss/vite react-router
```

`vite.config.js`
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({ plugins: [react(), tailwindcss()] })
```

`src/index.css`
```css
@import "tailwindcss";

@theme {
  --color-paper: #F7F8FC;
  --color-ink: #1B1F3B;
  --color-pen: #3347E0;
  --color-visual: #FFE45C;
  --color-auditory: #FF9EC1;
  --color-kinesthetic: #72E3A6;
  --font-display: "Bricolage Grotesque", sans-serif;
  --font-body: "Plus Jakarta Sans", sans-serif;
}
```

## Struktur
```
src/
  main.jsx
  App.jsx              # rute "/" dan "/kuis"
  data/quiz.js         # soal, pilihan, hasil, tips
  utils/score.js       # fungsi penilaian
  pages/Landing.jsx
  pages/Quiz.jsx       # pengatur langkah
  components/QuestionCard.jsx
  components/ProgressBar.jsx
  components/LeadForm.jsx
  components/Result.jsx
```

## State di Quiz.jsx
- `step`: `"quiz" | "form" | "result"`
- `current`: indeks soal 0 sampai 7
- `answers`: array 8 elemen berisi `"V"`, `"A"`, `"K"`, atau `null`
- `user`: `{ name, email }`

Hasil hanya tampil jika semua soal terjawab dan formulir valid. Memuat ulang halaman mengulang kuis, dan ini disengaja karena tidak ada penyimpanan.

## Penilaian (`utils/score.js`)
```js
export function getResult(answers) {
  const scores = { V: 0, A: 0, K: 0 }
  answers.forEach((a) => { scores[a] += 1 })
  const max = Math.max(...Object.values(scores))
  const tied = Object.keys(scores).filter((k) => scores[k] === max)
  const winner = [...answers].reverse().find((a) => tied.includes(a))
  return { scores, winner, others: tied.filter((k) => k !== winner) }
}
```

## Deploy ke Vercel
Buat `vercel.json` di root agar `/kuis` tidak 404 saat dibuka langsung:
```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```
1. Pastikan `npm run build` berhasil.
2. Push proyek ke repository GitHub.
3. Di Vercel pilih **Add New → Project**, lalu impor repository.
4. Preset **Vite**, build command `npm run build`, output `dist`.
5. Deploy, lalu buka tautannya di jendela incognito dan di HP.

## Daftar uji
- [ ] Tombol landing page membuka `/kuis`
- [ ] Tidak bisa lanjut sebelum memilih jawaban
- [ ] Tombol kembali mempertahankan jawaban
- [ ] Email tidak valid ditolak
- [ ] Hasil visual, auditori, kinestetik, dan seri sudah dicoba
- [ ] "Ulangi kuis" mengosongkan jawaban
- [ ] `/kuis` bisa dibuka langsung di Vercel
- [ ] Lebar 360 px tanpa gulir ke samping
