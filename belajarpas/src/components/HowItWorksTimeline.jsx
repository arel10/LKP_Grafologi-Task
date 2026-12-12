import {
  CheckCircleIcon,
  ClipboardCheckIcon,
  ShieldCheckIcon,
} from './Icons.jsx'

const TIMELINE_STEPS = [
  {
    number: '1',
    tag: '~1,5 menit',
    title: 'Jawab 8 pertanyaan',
    detail:
      'Pilih kebiasaan belajar yang paling pas denganmu. Jawaban bisa diubah kapan saja.',
    nodeClass: 'bg-primary-blue',
    tagClass: 'bg-primary-blue-light text-primary-blue',
    iconClass: 'text-primary-blue',
    Icon: ClipboardCheckIcon,
  },
  {
    number: '2',
    tag: 'Sementara di browser',
    title: 'Isi nama dan email',
    detail:
      'Data dummy hanya untuk menampilkan hasil demo—tidak dikirim atau disimpan permanen.',
    nodeClass: 'bg-purple',
    tagClass: 'bg-purple-light text-purple',
    iconClass: 'text-purple',
    Icon: ShieldCheckIcon,
  },
  {
    number: '3',
    tag: 'Langsung tampil',
    title: 'Lihat hasil dan tips',
    detail:
      'Dapatkan kecenderungan utama, sebaran skor ketiganya, dan 3 tips siap coba.',
    nodeClass: 'bg-orange',
    tagClass: 'bg-orange-light text-orange-strong',
    iconClass: 'text-orange-strong',
    Icon: CheckCircleIcon,
  },
]

const QUICK_SPECS = [
  { value: '8', label: 'Soal' },
  { value: '~2 mnt', label: 'Durasi' },
  { value: 'Gratis', label: 'Tanpa login' },
]

export default function HowItWorksTimeline() {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left sticky intro + compact factual chips */}
      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <h2 className="font-display text-[26px] font-bold leading-[1.22] tracking-[-0.02em] text-navy sm:text-[32px] lg:text-[34px]">
          Tiga langkah, selesai dalam 2 menit
        </h2>
        <p className="mt-3 text-base leading-[1.6] text-ink-secondary">
          Alurnya ringkas supaya kamu langsung dapat gambaran cara belajarmu.
        </p>

        <dl className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
          {QUICK_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="rounded-2xl border border-border bg-surface-subtle px-2 py-3 text-center shadow-[0_1px_2px_rgb(27_46_107/0.03)] sm:px-3 sm:py-3.5"
            >
              <dt className="font-display text-base font-bold tabular-nums text-navy sm:text-lg">
                {spec.value}
              </dt>
              <dd className="mt-0.5 text-[11px] text-muted sm:text-xs">
                {spec.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Vertical top-to-bottom timeline */}
      <div className="lg:col-span-7">
        <ol className="flex flex-col">
          {TIMELINE_STEPS.map((step, idx) => {
            const Icon = step.Icon
            const isLast = idx === TIMELINE_STEPS.length - 1
            return (
              <li
                key={step.number}
                className="group flex items-stretch gap-3 sm:gap-5"
              >
                {/* Continuous vertical timeline rail */}
                <div className="flex flex-col items-center">
                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold tabular-nums text-white shadow-[0_4px_12px_rgb(27_46_107/0.14)] ring-4 ring-surface transition-transform duration-200 ease-smooth group-hover:scale-105 sm:h-11 sm:w-11 sm:text-base ${step.nodeClass}`}
                  >
                    {step.number}
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="my-1.5 w-0.5 flex-1 rounded-full bg-gradient-to-b from-purple/30 via-purple-light to-purple/20"
                    />
                  )}
                </div>

                {/* Tactile timeline step card */}
                <div
                  className={`flex-1 rounded-2xl border border-border bg-surface p-4 shadow-[0_2px_10px_rgb(27_46_107/0.04)] transition-[border-color,box-shadow,transform] duration-200 ease-smooth group-hover:-translate-y-0.5 group-hover:border-purple/30 group-hover:shadow-[0_10px_24px_rgb(27_46_107/0.08)] sm:p-5 ${
                    isLast ? '' : 'mb-4 sm:mb-5'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 shrink-0 ${step.iconClass}`} />
                      <h3 className="font-display text-base font-bold text-navy sm:text-lg">
                        {step.title}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${step.tagClass}`}
                    >
                      {step.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {step.detail}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
