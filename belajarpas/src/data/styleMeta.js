import {
  EyeIcon,
  HandPracticeIcon,
  HeadphonesIcon,
} from '../components/Icons.jsx'
import heroStudentImg from '../assets/illustrations/hero-student.jpg'
import resultAuditoryImg from '../assets/illustrations/result-auditory.jpg'
import resultKinestheticImg from '../assets/illustrations/result-kinesthetic.jpg'

export const STYLE_META = {
  V: {
    code: 'V',
    name: 'Visual',
    shortDesc: 'Gambar, warna, dan diagram',
    landingDesc:
      'Kamu cenderung terbantu oleh diagram, warna, gambar, dan catatan visual.',
    exampleTip: 'Coba rangkum materi dengan mind map atau diagram.',
    dotClass: 'bg-visual',
    barClass: 'bg-visual',
    tintClass: 'bg-visual-tint',
    textClass: 'text-visual-text',
    borderClass: 'border-visual-border',
    pillBgClass: 'bg-[#2563EB]',
    Icon: EyeIcon,
    illustration: heroStudentImg,
    illustrationAlt:
      'Ilustrasi pelajar Visual tersenyum sambil memegang buku catatan berwarna dengan lampu ide dan ikon video',
  },
  A: {
    code: 'A',
    name: 'Auditori',
    shortDesc: 'Penjelasan dan diskusi',
    landingDesc:
      'Kamu cenderung nyaman memahami materi melalui penjelasan dan diskusi.',
    exampleTip:
      'Coba jelaskan ulang materi dengan suara atau diskusikan bersama teman.',
    dotClass: 'bg-auditory',
    barClass: 'bg-auditory',
    tintClass: 'bg-auditory-tint',
    textClass: 'text-auditory-text',
    borderClass: 'border-auditory-border',
    pillBgClass: 'bg-[#6D3BE8]',
    Icon: HeadphonesIcon,
    illustration: resultAuditoryImg,
    illustrationAlt:
      'Ilustrasi pelajar Auditori tersenyum mengenakan headphone ungu sambil mendengarkan penjelasan dengan gelombang suara',
  },
  K: {
    code: 'K',
    name: 'Kinestetik',
    shortDesc: 'Mencoba dan mempraktikkan',
    landingDesc:
      'Kamu cenderung suka belajar dengan mencoba, membuat, dan mempraktikkan.',
    exampleTip: 'Coba latihan soal, eksperimen sederhana, atau simulasi.',
    dotClass: 'bg-kinesthetic',
    barClass: 'bg-kinesthetic',
    tintClass: 'bg-kinesthetic-tint',
    textClass: 'text-kinesthetic-text',
    borderClass: 'border-kinesthetic-border',
    pillBgClass: 'bg-[#EA7317]',
    Icon: HandPracticeIcon,
    illustration: resultKinestheticImg,
    illustrationAlt:
      'Ilustrasi pelajar Kinestetik tersenyum menyusun potongan puzzle 3D di meja belajar bersama buku dan alat tulis',
  },
}
