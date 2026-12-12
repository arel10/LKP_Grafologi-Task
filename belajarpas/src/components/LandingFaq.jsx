import { useState } from 'react'
import { ChevronDownIcon } from './Icons.jsx'

const FAQ_ITEMS = [
  {
    question: 'Apakah hasil kuis ini diagnosis ilmiah?',
    answer:
      'Bukan. Hasilnya hanya gambaran preferensi dari jawabanmu saat ini, bukan label permanen atau penentu kemampuan.',
  },
  {
    question: 'Apakah nama dan email saya disimpan?',
    answer:
      'Tidak. Data hanya dipakai sementara di browser untuk menampilkan hasil demo dan hilang saat halaman dimuat ulang.',
  },
  {
    question: 'Bagaimana jika skor dua gaya belajar saya seri?',
    answer:
      'Kedua gaya yang sama kuat tetap ditampilkan bersama rincian skor Visual, Auditori, dan Kinestetik.',
  },
]

export default function LandingFaq() {
  const [openIndex, setOpenIndex] = useState(-1)

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <h2 className="font-display text-[26px] font-bold leading-[1.22] tracking-[-0.02em] text-navy sm:text-[32px] lg:text-[34px]">
          Pertanyaan umum
        </h2>
        <p className="mt-3 text-base leading-[1.6] text-ink-secondary">
          Jawaban singkat seputar privasi dan hasil kuis.
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:col-span-7">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx
          const panelId = `faq-panel-${idx}`
          const buttonId = `faq-btn-${idx}`
          return (
            <div
              key={item.question}
              className={`overflow-hidden rounded-2xl border transition-[border-color,box-shadow,background-color] duration-150 ${
                isOpen
                  ? 'border-purple/35 bg-surface shadow-[0_8px_24px_rgb(27_46_107/0.06)]'
                  : 'border-border bg-surface hover:border-border-strong'
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(idx)}
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left sm:px-6"
                >
                  <span
                    className={`font-display text-sm font-semibold leading-snug transition-colors duration-150 sm:text-base ${
                      isOpen ? 'text-purple' : 'text-navy'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-navy transition-[transform,background-color,color] duration-200 ease-smooth ${
                      isOpen ? 'rotate-180 bg-purple-option text-purple' : ''
                    }`}
                  >
                    <ChevronDownIcon className="h-4 w-4" />
                  </span>
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="animate-enter border-t border-border/60 bg-surface-subtle/50 px-5 py-4 text-sm leading-relaxed text-ink-secondary sm:px-6"
                >
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
