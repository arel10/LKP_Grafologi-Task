import { useState } from 'react'
import { Link } from 'react-router'
import { STYLE_META } from '../data/styleMeta.js'
import { ArrowRightIcon } from './Icons.jsx'

const SAMPLE_OPTIONS = [
  {
    code: 'V',
    text: 'Bikin rangkuman berwarna atau mind map',
    note: 'Cenderung Visual—terbantu lewat warna, susunan, dan bentuk catatan.',
  },
  {
    code: 'A',
    text: 'Menjelaskan ulang materi dengan suara keras',
    note: 'Cenderung Auditori—terbantu saat mendengar dan mengucapkan ulang materi.',
  },
  {
    code: 'K',
    text: 'Langsung latihan soal sambil coret-coret',
    note: 'Cenderung Kinestetik—terbantu saat langsung praktik dan mencoba.',
  },
]

export default function QuizTeaser() {
  const [picked, setPicked] = useState(null)
  const selectedOption = SAMPLE_OPTIONS.find((opt) => opt.code === picked)
  const selectedMeta = picked ? STYLE_META[picked] : null

  return (
    <div className="card-surface overflow-hidden p-5 sm:p-8 lg:p-10">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-option px-3 py-1 text-xs font-semibold text-purple">
            <span className="h-1.5 w-1.5 rounded-full bg-purple" />
            <span>Coba 1 contoh soal</span>
          </span>
          <h2 className="mt-3 font-display text-[24px] font-bold leading-[1.22] tracking-[-0.02em] text-navy sm:text-[30px]">
            Seperti ini bentuk pertanyaannya
          </h2>
          <p className="mt-3 text-sm leading-[1.6] text-ink-secondary sm:text-base">
            Biar kebayang, pilih kebiasaan yang paling menggambarkan dirimu.
          </p>

          {/* Subtle mock progress bar preview */}
          <div className="mt-6 max-w-[260px] rounded-2xl border border-border bg-surface-subtle p-3.5">
            <div className="flex items-center justify-between text-xs font-medium text-navy tabular-nums">
              <span>Contoh soal</span>
              <span className="text-purple">{picked ? '1 / 8' : '0 / 8'}</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-purple-light">
              <div
                className="h-full w-full origin-left rounded-full bg-purple transition-transform duration-300 ease-smooth"
                style={{ transform: `scaleX(${picked ? 0.18 : 0.06})` }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <fieldset className="rounded-2xl border border-border bg-surface-subtle p-4 sm:p-6">
            <legend className="font-display text-base font-bold leading-snug text-navy sm:text-lg">
              Besok ada ulangan. Apa yang paling sering kamu lakukan?
            </legend>

            <div className="mt-4 flex flex-col gap-2.5">
              {SAMPLE_OPTIONS.map((opt) => {
                const isSelected = picked === opt.code
                return (
                  <label
                    key={opt.code}
                    className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-[background-color,border-color,transform,box-shadow] duration-150 ease-smooth active:scale-[0.99] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-purple has-[:focus-visible]:ring-offset-2 ${
                      isSelected
                        ? 'border-purple bg-purple-option text-navy shadow-[0_4px_14px_rgb(109_59_232/0.1)]'
                        : 'border-border bg-surface text-navy hover:-translate-y-0.5 hover:border-purple/40 hover:shadow-[0_4px_12px_rgb(27_46_107/0.05)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="teaser-question"
                      value={opt.code}
                      checked={isSelected}
                      onChange={() => setPicked(opt.code)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150 ${
                        isSelected
                          ? 'border-purple bg-purple'
                          : 'border-border-strong bg-surface'
                      }`}
                    >
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="text-sm font-medium leading-snug text-navy sm:text-[15px]">
                      {opt.text}
                    </span>
                  </label>
                )
              })}
            </div>

            {selectedOption && selectedMeta && (
              <div className="animate-enter mt-4 rounded-xl border border-cream-border bg-cream p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold text-white ${selectedMeta.pillBgClass}`}
                  >
                    {selectedMeta.name}
                  </span>
                  <Link
                    to="/kuis"
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-purple transition-colors duration-150 hover:text-purple-hover sm:text-sm"
                  >
                    <span>Lanjut ke 8 soal lengkap</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-navy">
                  {selectedOption.note}
                </p>
              </div>
            )}
          </fieldset>
        </div>
      </div>
    </div>
  )
}
