import { useState } from 'react'
import { results } from '../data/quiz.js'
import { STYLE_META } from '../data/styleMeta.js'
import { CheckIcon } from './Icons.jsx'

const SAMPLE_PROFILES = {
  V: { V: 5, A: 1, K: 2 },
  A: { V: 2, A: 5, K: 1 },
  K: { V: 1, A: 2, K: 5 },
}

const CODES = ['V', 'A', 'K']

export default function HeroPreview() {
  const [active, setActive] = useState('V')
  const scores = SAMPLE_PROFILES[active]
  const info = results[active]
  const activeMeta = STYLE_META[active]
  const ActiveIcon = activeMeta.Icon

  return (
    <aside
      aria-label="Pratinjau contoh hasil kuis BelajarPas"
      className="card-surface overflow-hidden"
    >
      <div
        className={`h-1.5 w-full transition-colors duration-200 ${activeMeta.barClass}`}
      />
      <div className="p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-muted">
            Contoh tampilan hasil
          </p>
          <div
            role="tablist"
            aria-label="Pratinjau tiga gaya belajar"
            className="grid w-full grid-cols-3 rounded-full border border-border bg-canvas p-1 sm:inline-flex sm:w-auto"
          >
            {CODES.map((code) => {
              const meta = STYLE_META[code]
              const isSelected = active === code
              return (
                <button
                  key={code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(code)}
                  className={`min-h-9 cursor-pointer rounded-full px-2.5 text-xs font-semibold transition-colors duration-150 sm:min-h-8 sm:px-3 ${
                    isSelected
                      ? `${meta.pillBgClass} text-white shadow-[0_2px_6px_rgb(27_46_107/0.12)]`
                      : 'text-muted hover:text-navy'
                  }`}
                >
                  {meta.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3.5">
          <span
            className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-200 ${activeMeta.tintClass} ${activeMeta.textClass} ${activeMeta.borderClass}`}
          >
            <ActiveIcon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-lg font-bold leading-snug text-navy sm:text-xl">
                {info.title}
              </p>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
              {info.description}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3 border-t border-border pt-5">
          {CODES.map((code) => {
            const meta = STYLE_META[code]
            const value = scores[code]
            const isLead = code === active
            return (
              <div key={code}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span
                    className={`flex items-center gap-2 ${
                      isLead ? 'font-semibold text-navy' : 'text-muted'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${meta.dotClass}`}
                    />
                    {meta.name}
                  </span>
                  <span className="font-semibold tabular-nums text-navy">
                    {value} / 8
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-canvas">
                  <div
                    className={`h-full w-full origin-left rounded-full transition-transform duration-300 ease-smooth ${meta.barClass} ${
                      isLead ? 'opacity-100' : 'opacity-35'
                    }`}
                    style={{ transform: `scaleX(${value / 8})` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-cream-border bg-cream p-4">
          <p className="text-xs font-semibold text-navy">
            Salah satu tips yang didapat
          </p>
          <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-navy">
            <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-success" />
            <span>{info.tips[0]}</span>
          </p>
        </div>
      </div>
    </aside>
  )
}
