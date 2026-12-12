import heroStudentImg from '../assets/illustrations/hero-student.jpg'
import {
  CheckIcon,
  EyeIcon,
  HandPracticeIcon,
  HeadphonesIcon,
} from './Icons.jsx'

const MOBILE_PILLS = [
  {
    label: 'Visual',
    Icon: EyeIcon,
    badgeClass: 'bg-visual-tint text-visual-text border-visual-border',
  },
  {
    label: 'Auditori',
    Icon: HeadphonesIcon,
    badgeClass: 'bg-auditory-tint text-auditory-text border-auditory-border',
  },
  {
    label: 'Kinestetik',
    Icon: HandPracticeIcon,
    badgeClass:
      'bg-kinesthetic-tint text-kinesthetic-text border-kinesthetic-border',
  },
]

export default function HeroVisualStage() {
  return (
    <div className="mx-auto flex w-full max-w-[500px] flex-col items-center">
      <div className="relative flex w-full items-center justify-center py-4 sm:py-8">
        {/* Outer decorative flat pastel shapes & orbit accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 520 460"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
        >
          <path
            d="M286 38C366 18 456 64 474 148C490 222 444 302 368 318C294 334 224 276 218 198C212 120 224 54 286 38Z"
            fill="#FEF3C7"
          />
          <path
            d="M84 182C146 154 226 196 244 274C260 344 212 414 138 420C68 426 24 368 24 296C24 234 40 202 84 182Z"
            fill="#DBEAFE"
          />
          <circle cx="424" cy="360" r="46" fill="#EDE9FE" />
          <circle
            cx="260"
            cy="232"
            r="204"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="7 9"
          />
          <path
            d="M462 78L466 89L477 93L466 97L462 108L458 97L447 93L458 89L462 78Z"
            fill="#F78C1F"
          />
          <path
            d="M54 110L57 118L65 121L57 124L54 132L51 124L43 121L51 118L54 110Z"
            fill="#FACC15"
          />
          <circle cx="94" cy="48" r="7" fill="#3B82F6" />
          <circle cx="484" cy="248" r="8" fill="#FACC15" />
          <circle cx="38" cy="296" r="6" fill="#6D3BE8" />
          <circle cx="332" cy="432" r="6.5" fill="#F78C1F" />
          <circle cx="188" cy="34" r="7" stroke="#6D3BE8" strokeWidth="3" />
        </svg>

        {/* Center crisp pure-white portrait medallion — completely unobstructed on mobile */}
        <div className="relative z-10 h-[228px] w-[228px] overflow-hidden rounded-full border-4 border-surface bg-surface shadow-[0_18px_44px_rgb(27_46_107/0.11)] sm:h-[312px] sm:w-[312px] lg:h-[340px] lg:w-[340px]">
          <img
            src={heroStudentImg}
            alt="Ilustrasi pelajar tersenyum sambil memegang buku belajar dengan ornamen lampu ide, buku terbuka, dan ikon play"
            width={460}
            height={460}
            className="h-full w-full scale-[1.15] select-none object-cover object-center"
          />
        </div>

        {/* Tablet & Desktop floating chips (hidden on <640px so they never cover portrait on small screens) */}
        <div
          aria-hidden="true"
          className="absolute top-6 left-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-border bg-surface px-3.5 py-2.5 shadow-[0_8px_24px_rgb(27_46_107/0.09)] sm:flex"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-visual-tint text-visual-text">
            <EyeIcon className="h-[18px] w-[18px]" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-[13px] font-bold text-navy">
              Visual
            </p>
            <p className="text-[11px] text-muted">Diagram & warna</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute top-14 right-0 z-20 hidden items-center gap-2.5 rounded-2xl border border-border bg-surface px-3.5 py-2.5 shadow-[0_8px_24px_rgb(27_46_107/0.09)] sm:flex"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-auditory-tint text-auditory-text">
            <HeadphonesIcon className="h-[18px] w-[18px]" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-[13px] font-bold text-navy">
              Auditori
            </p>
            <p className="text-[11px] text-muted">Suara & diskusi</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-8 left-3 z-20 hidden items-center gap-2.5 rounded-2xl border border-border bg-surface px-3.5 py-2.5 shadow-[0_8px_24px_rgb(27_46_107/0.09)] sm:flex"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-kinesthetic-tint text-kinesthetic-text">
            <HandPracticeIcon className="h-[18px] w-[18px]" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-[13px] font-bold text-navy">
              Kinestetik
            </p>
            <p className="text-[11px] text-muted">Coba & praktik</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute right-1 bottom-2 z-20 hidden rounded-2xl border border-border bg-surface px-3.5 py-2.5 shadow-[0_8px_24px_rgb(27_46_107/0.09)] sm:block"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success-light text-success">
              <CheckIcon className="h-3 w-3" />
            </span>
            <span className="font-display text-xs font-bold tabular-nums text-navy">
              8 Soal · ~2 mnt
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="h-1.5 w-10 rounded-full bg-visual" />
            <span className="h-1.5 w-7 rounded-full bg-auditory" />
            <span className="h-1.5 w-5 rounded-full bg-kinesthetic" />
          </div>
        </div>
      </div>

      {/* Mobile clean inline learning-style pills below portrait (zero overlap!) */}
      <div
        aria-hidden="true"
        className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:hidden"
      >
        {MOBILE_PILLS.map((item) => {
          const Icon = item.Icon
          return (
            <span
              key={item.label}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${item.badgeClass}`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}
