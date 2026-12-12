import { Link } from 'react-router'
import Navbar from '../components/Navbar.jsx'
import Logo from '../components/Logo.jsx'
import HeroVisualStage from '../components/HeroVisualStage.jsx'
import HeroPreview from '../components/HeroPreview.jsx'
import QuizTeaser from '../components/QuizTeaser.jsx'
import HowItWorksTimeline from '../components/HowItWorksTimeline.jsx'
import LandingFaq from '../components/LandingFaq.jsx'
import {
  ClosingCtaIllustration,
  HeroCornerWaves,
  QuizCornerWave,
} from '../components/Illustrations.jsx'
import {
  ArrowRightIcon,
  BarChartIcon,
  CheckCircleIcon,
  CompassIcon,
  InfoIcon,
  LightbulbIcon,
  StarIcon,
  TargetIcon,
} from '../components/Icons.jsx'
import { STYLE_META } from '../data/styleMeta.js'

const CURRENT_YEAR = new Date().getFullYear()

const quickBenefits = [
  {
    title: 'Kenali Preferensimu',
    detail: 'Tahu cara belajar yang nyaman',
    icon: TargetIcon,
    iconColor: 'text-brand-blue',
  },
  {
    title: 'Tips Praktis',
    detail: 'Langsung bisa kamu coba',
    icon: LightbulbIcon,
    iconColor: 'text-[#EAB308]',
  },
  {
    title: 'Lebih Terarah',
    detail: 'Jadi bahan refleksi belajar',
    icon: BarChartIcon,
    iconColor: 'text-orange',
  },
  {
    title: 'Cepat & Ringan',
    detail: 'Hanya 8 pertanyaan singkat',
    icon: StarIcon,
    iconColor: 'text-[#F59E0B]',
  },
]

const commonProblems = [
  'Baca berulang-ulang, besoknya tetap lupa',
  'Ikut cara teman, malah terasa nggak cocok',
  'Bingung mulai belajar dari mana',
]

const styleCodes = ['V', 'A', 'K']

const shortStyleCopy = {
  V: {
    desc: 'Terbantu lewat diagram, warna, dan catatan visual.',
    tags: ['Diagram', 'Catatan warna'],
  },
  A: {
    desc: 'Nyaman paham lewat penjelasan dan diskusi.',
    tags: ['Penjelasan', 'Diskusi'],
  },
  K: {
    desc: 'Cepat tangkap saat langsung mencoba dan praktik.',
    tags: ['Latihan soal', 'Simulasi'],
  },
}

const mainBenefits = [
  {
    title: 'Kenali pola belajarmu',
    detail: 'Refleksikan kebiasaan yang selama ini paling nyaman.',
    Icon: CompassIcon,
    badgeClass: 'bg-primary-blue-light text-primary-blue',
  },
  {
    title: 'Tips langsung praktik',
    detail: 'Ide strategi konkret yang bisa dicoba hari ini.',
    Icon: LightbulbIcon,
    badgeClass: 'bg-yellow-light text-[#B45309]',
  },
  {
    title: 'Eksplorasi cara baru',
    detail: 'Bantu padukan visual, audio, dan praktik sesuai materi.',
    Icon: TargetIcon,
    badgeClass: 'bg-purple-light text-purple',
  },
  {
    title: 'Ringkas & mudah dibaca',
    detail: 'Skor ketiganya tampil jelas dalam satu layar.',
    Icon: CheckCircleIcon,
    badgeClass: 'bg-success-light text-success',
  },
]

export default function Landing() {
  return (
    <div className="min-h-dvh bg-canvas text-navy overflow-x-clip">
      <Navbar />

      <main>
        {/* Hero Stage — subtle dot-grid notebook craft flowing seamlessly into #F3F5FC */}
        <section className="bg-dot-subtle relative -mt-[64px] overflow-hidden bg-surface pb-20 pt-[88px] sm:-mt-[80px] sm:pb-32 sm:pt-[116px] lg:pb-36 lg:pt-[124px]">
          <HeroCornerWaves />

          <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="animate-enter lg:col-span-6">
                <h1 className="font-display text-[30px] font-extrabold leading-[1.12] tracking-[-0.025em] text-navy min-[390px]:text-[34px] sm:text-[46px] sm:leading-[1.09] sm:tracking-[-0.03em] lg:text-[54px]">
                  Temukan Gaya Belajarmu,
                  <span className="mt-1.5 block text-orange">
                    Belajar Jadi{' '}
                    <span className="relative inline-block">
                      Lebih Pas!
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 210 12"
                        fill="none"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full sm:h-3"
                      >
                        <path
                          d="M3 8.5C58 2 148 2 207 7.5"
                          stroke="#FACC15"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </span>
                </h1>

                <p className="mt-5 max-w-[440px] text-[15px] leading-[1.6] text-ink-secondary sm:text-lg">
                  Kenali preferensi belajarmu—visual, auditori, atau
                  kinestetik—plus tips praktis yang bisa langsung dicoba.
                </p>

                <div className="mt-6 flex flex-col items-start gap-3.5 sm:mt-7 sm:gap-4">
                  <Link
                    to="/kuis"
                    className="btn-primary group w-full sm:w-auto"
                  >
                    <span>Mulai Kuis Sekarang</span>
                    <ArrowRightIcon className="h-[18px] w-[18px] transition-transform duration-150 ease-smooth group-hover:translate-x-0.5" />
                  </Link>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-navy/75 sm:gap-2.5 sm:text-sm">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center -space-x-1"
                    >
                      <span className="h-3.5 w-3.5 rounded-full border-2 border-surface bg-visual" />
                      <span className="h-3.5 w-3.5 rounded-full border-2 border-surface bg-auditory" />
                      <span className="h-3.5 w-3.5 rounded-full border-2 border-surface bg-kinesthetic" />
                    </span>
                    <span>8 pertanyaan · Gratis · Tanpa login</span>
                  </div>
                </div>
              </div>

              {/* Rich layered hero visual stage */}
              <div className="lg:col-span-6">
                <HeroVisualStage />
              </div>
            </div>

            {/* Strip Manfaat Singkat — structured dividers on desktop, crisp 2x2 on mobile */}
            <div className="mt-8 rounded-2xl border border-border bg-surface px-4 py-4 shadow-[0_1px_2px_rgb(27_46_107/0.04),0_12px_32px_rgb(27_46_107/0.07)] sm:mt-12 sm:px-6 sm:py-6">
              <h2 className="sr-only">Keunggulan BelajarPas</h2>
              <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border">
                {quickBenefits.map((item) => {
                  const Icon = item.icon
                  return (
                    <li
                      key={item.title}
                      className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3.5 lg:px-5 lg:first:pl-2 lg:last:pr-2"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center sm:h-9 sm:w-9 ${item.iconColor}`}
                      >
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[13px] font-bold leading-snug text-navy sm:text-[15px]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-snug text-muted sm:text-xs sm:leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Section Masalah dan Pengenalan */}
        <section id="tentang" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <h2 className="font-display text-[26px] font-bold leading-[1.22] tracking-[-0.02em] text-navy sm:text-[32px] lg:text-[34px]">
                  Sudah belajar lama, tapi materi cepat lupa?
                </h2>
                <p className="mt-4 text-base leading-[1.6] text-ink-secondary">
                  Tiap orang punya cara nyaman yang berbeda—lewat gambar,
                  penjelasan, atau mencoba langsung.
                </p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {commonProblems.map((item, i) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3.5 text-sm font-medium text-navy shadow-[0_1px_2px_rgb(27_46_107/0.03)] transition-[border-color,transform] duration-150 hover:border-orange/40 sm:text-[15px]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-light font-display text-xs font-bold tabular-nums text-orange-strong">
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <HeroPreview />
              </div>
            </div>
          </div>
        </section>

        {/* Section Tiga Kategori */}
        <section className="border-y border-border bg-surface py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <div className="max-w-xl">
              <h2 className="font-display text-[26px] font-bold leading-[1.22] tracking-[-0.02em] text-navy sm:text-[32px] lg:text-[34px]">
                Visual, Auditori, atau Kinestetik
              </h2>
              <p className="mt-2.5 text-base leading-[1.6] text-ink-secondary">
                Tiga kecenderungan cara belajar yang bisa kamu eksplorasi.
              </p>
            </div>

            <ul className="mt-8 grid gap-5 sm:mt-9 md:grid-cols-3 lg:gap-6">
              {styleCodes.map((code) => {
                const meta = STYLE_META[code]
                const copy = shortStyleCopy[code]
                const Icon = meta.Icon
                return (
                  <li
                    key={code}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_1px_2px_rgb(27_46_107/0.04),0_10px_28px_rgb(27_46_107/0.05)] transition-[transform,box-shadow,border-color] duration-200 ease-smooth hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_16px_36px_rgb(27_46_107/0.09)]"
                  >
                    {/* Tinted dot-grid showcase header + smooth hover portrait zoom */}
                    <div
                      className={`bg-dot-subtle relative flex justify-center px-5 pt-6 pb-5 sm:px-6 sm:pt-7 ${meta.tintClass}`}
                    >
                      <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-surface bg-surface shadow-[0_10px_24px_rgb(27_46_107/0.1)] lg:h-40 lg:w-40">
                        <img
                          src={meta.illustration}
                          alt={meta.illustrationAlt}
                          width={200}
                          height={200}
                          loading="lazy"
                          className="h-full w-full scale-[1.16] select-none object-cover object-center transition-transform duration-300 ease-smooth group-hover:scale-[1.22]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-surface shadow-[0_4px_12px_rgb(27_46_107/0.08)] sm:right-5 sm:top-5 ${meta.textClass}`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col items-center p-6 text-center">
                      <h3 className="font-display text-xl font-bold text-navy">
                        {meta.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                        {copy.desc}
                      </p>

                      <div className="mt-5 flex flex-wrap justify-center gap-2 pt-1">
                        {copy.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${meta.tintClass} ${meta.textClass} ${meta.borderClass}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <p className="mt-7 flex items-start gap-2 text-xs leading-relaxed text-muted sm:items-center sm:text-sm">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue sm:mt-0" />
              <span>
                Hasil menggambarkan preferensi berdasarkan jawabanmu, bukan
                batas kemampuan atau label permanen.
              </span>
            </p>
          </div>
        </section>

        {/* Interactive Sample Question Teaser */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <QuizTeaser />
          </div>
        </section>

        {/* Section Cara Kerja — Vertical Top-to-Bottom Timeline */}
        <section
          id="cara-kerja"
          className="scroll-mt-24 border-y border-border bg-surface py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <HowItWorksTimeline />
          </div>
        </section>

        {/* Section Manfaat */}
        <section id="manfaat" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="font-display text-[26px] font-bold leading-[1.22] tracking-[-0.02em] text-navy sm:text-[32px] lg:text-[34px]">
                  Bukan satu cara paling benar, temukan yang pas
                </h2>
                <p className="mt-3 text-base leading-[1.6] text-ink-secondary">
                  Gunakan hasil kuis sebagai pemantik untuk memadukan strategi
                  belajar sesuai materimu.
                </p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {mainBenefits.map((benefit) => {
                  const Icon = benefit.Icon
                  return (
                    <li
                      key={benefit.title}
                      className="card-surface flex items-start gap-3.5 p-5 transition-[transform,box-shadow] duration-200 ease-smooth hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(27_46_107/0.08)]"
                    >
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${benefit.badgeClass}`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-navy sm:text-[15px]">
                          {benefit.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {benefit.detail}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="scroll-mt-24 border-y border-border bg-surface py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <LandingFaq />
          </div>
        </section>

        {/* CTA Penutup — subtle notebook dot-grid + journal illustration */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <div className="bg-dot-subtle relative overflow-hidden rounded-3xl border border-[#D8DEFA] bg-[#EEF2FF] p-6 shadow-[0_12px_34px_rgb(27_46_107/0.06)] sm:p-10 lg:p-12">
              <QuizCornerWave />
              <div className="relative z-10 flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
                <div className="max-w-lg">
                  <h2 className="font-display text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-navy sm:text-[34px]">
                    Siap kenali preferensi belajarmu?
                  </h2>
                  <p className="mt-3 text-base leading-[1.6] text-ink-secondary">
                    8 pertanyaan singkat, langsung dapat tips belajarnya.
                  </p>
                  <div className="mt-6">
                    <Link
                      to="/kuis"
                      className="btn-primary group w-full sm:w-auto"
                    >
                      <span>Mulai Kuis Sekarang</span>
                      <ArrowRightIcon className="h-[18px] w-[18px] transition-transform duration-150 ease-smooth group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>

                <ClosingCtaIllustration />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <Logo />
              <p className="mt-2.5 text-sm text-muted">
                Kuis refleksi preferensi belajar untuk pelajar dan mahasiswa.
              </p>
            </div>

            <nav
              aria-label="Navigasi footer"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-navy"
            >
              <a
                href="#tentang"
                className="transition-colors duration-150 hover:text-primary-blue"
              >
                Tentang
              </a>
              <a
                href="#cara-kerja"
                className="transition-colors duration-150 hover:text-primary-blue"
              >
                Cara Kerja
              </a>
              <a
                href="#manfaat"
                className="transition-colors duration-150 hover:text-primary-blue"
              >
                Manfaat
              </a>
              <a
                href="#faq"
                className="transition-colors duration-150 hover:text-primary-blue"
              >
                FAQ
              </a>
            </nav>
          </div>

          <div className="mt-7 flex flex-col gap-2 border-t border-border pt-6 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <p>
              BelajarPas adalah demo/kuis refleksi, bukan alat diagnosis atau
              penilaian akademik.
            </p>
            <p className="shrink-0">© {CURRENT_YEAR} BelajarPas</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
