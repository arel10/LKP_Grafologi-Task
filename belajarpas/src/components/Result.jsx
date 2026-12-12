import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { results, tieNote, resultNote } from '../data/quiz.js'
import { STYLE_META } from '../data/styleMeta.js'
import {
  CheckIcon,
  CopyIcon,
  HomeIcon,
  InfoIcon,
  RotateCcwIcon,
} from './Icons.jsx'

const CODES = ['V', 'A', 'K']

const STYLE_HEX = {
  V: '#2563EB',
  A: '#6D3BE8',
  K: '#F78C1F',
}

const HERO_THEME = {
  V: {
    bg: 'bg-[#EEF4FF]',
    border: 'border-[#CFE0FF]',
    wavePrimary: '#DBEAFE',
    waveSecondary: '#BFDBFE',
    ringColor: 'border-[#93C5FD]',
    headlineText: 'text-[#2563EB]',
  },
  A: {
    bg: 'bg-[#F3EEFF]',
    border: 'border-[#DDD6FE]',
    wavePrimary: '#EAE4FF',
    waveSecondary: '#DDD6FE',
    ringColor: 'border-[#C4B5FD]',
    headlineText: 'text-[#6D3BE8]',
  },
  K: {
    bg: 'bg-[#FFF4E8]',
    border: 'border-[#FED7AA]',
    wavePrimary: '#FFEDD5',
    waveSecondary: '#FED7AA',
    ringColor: 'border-[#FDBA74]',
    headlineText: 'text-[#EA7317]',
  },
}

function MiniTrophyIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <path
        d="M9 8H6.5C5 8 4 9.2 4 10.8C4 13.6 6.2 15.6 9.2 15.8"
        stroke="#EAB308"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M23 8H25.5C27 8 28 9.2 28 10.8C28 13.6 25.8 15.6 22.8 15.8"
        stroke="#D97706"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M9 5.5H23V13C23 17.5 19.8 21 16 21C12.2 21 9 17.5 9 13V5.5Z"
        fill="#FACC15"
        stroke="#1B2E6B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 9.5L17.1 11.7L19.5 12.1L17.8 13.7L18.2 16.1L16 14.9L13.8 16.1L14.2 13.7L12.5 12.1L14.9 11.7L16 9.5Z"
        fill="#F78C1F"
      />
      <rect x="14.2" y="21" width="3.6" height="4" fill="#F59E0B" />
      <rect
        x="10.5"
        y="24.5"
        width="11"
        height="3.5"
        rx="1.75"
        fill="#D97706"
        stroke="#1B2E6B"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function ScoreDonut({ scores, total, winner, ready }) {
  const radius = 58
  const circumference = 2 * Math.PI * radius
  const winnerPercent = Math.round((scores[winner] / total) * 100)
  const winnerMeta = STYLE_META[winner]

  const activeCount = CODES.filter((code) => scores[code] > 0).length

  const segments = CODES.reduce((acc, code) => {
    const prevOffset =
      acc.length > 0 ? acc[acc.length - 1].nextOffset : 0
    const fraction = scores[code] / total
    const length = fraction * circumference
    acc.push({
      code,
      length,
      offset: prevOffset,
      nextOffset: prevOffset + length,
    })
    return acc
  }, [])

  return (
    <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
      <svg
        viewBox="0 0 156 156"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="78"
          cy="78"
          r={radius}
          fill="none"
          stroke="#ECEEF8"
          strokeWidth="16"
        />
        {segments.map((seg) => {
          if (seg.length <= 0) return null
          const gap = activeCount > 1 ? 3.5 : 0
          const dashLen = ready ? Math.max(0, seg.length - gap) : 0
          return (
            <circle
              key={seg.code}
              cx="78"
              cy="78"
              r={radius}
              fill="none"
              stroke={STYLE_HEX[seg.code]}
              strokeWidth="16"
              strokeLinecap="butt"
              strokeDasharray={`${dashLen} ${circumference}`}
              strokeDashoffset={-seg.offset}
              className="transition-[stroke-dasharray] duration-500 ease-smooth"
            />
          )
        })}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-3xl font-extrabold leading-none tabular-nums text-navy">
          {winnerPercent}%
        </span>
        <span className="mt-1 text-xs font-semibold text-muted">
          {winnerMeta.name}
        </span>
      </div>
    </div>
  )
}

export default function Result({ user, result, total, onRestart }) {
  const { scores, winner, others } = result
  const info = results[winner]
  const winnerMeta = STYLE_META[winner]
  const WinnerIcon = winnerMeta.Icon
  const theme = HERO_THEME[winner]

  const [barsReady, setBarsReady] = useState(false)
  const [activeTipCode, setActiveTipCode] = useState(winner)
  const [checkedTips, setCheckedTips] = useState([])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setBarsReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const winnerPercent = Math.round((scores[winner] / total) * 100)
  const activeTipInfo = results[activeTipCode]
  const activeTipMeta = STYLE_META[activeTipCode]
  const isViewingWinnerTips = activeTipCode === winner

  const sortedCodes = [...CODES].sort((a, b) => scores[b] - scores[a])

  const toggleTip = (tip) => {
    setCheckedTips((prev) =>
      prev.includes(tip) ? prev.filter((item) => item !== tip) : [...prev, tip],
    )
  }

  const handleCopySummary = async () => {
    const summaryLines = [
      `Hasil BelajarPas untuk ${user.name}`,
      `Kecenderungan: ${info.name} (${scores[winner]}/${total} · ${winnerPercent}%)`,
      `Skor: Visual ${scores.V}/${total} · Auditori ${scores.A}/${total} · Kinestetik ${scores.K}/${total}`,
      '',
      'Tips belajar:',
      ...info.tips.map((t, idx) => `${idx + 1}. ${t}`),
    ].join('\n')

    try {
      await navigator.clipboard.writeText(summaryLines)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1040px] flex-1 px-3.5 pb-14 pt-2 sm:px-6 sm:pb-16 sm:pt-6 lg:px-8">
      <div className="animate-enter flex flex-col gap-5 sm:gap-6">
        {/* 1. Spacious 2-Column Celebratory Hero Banner */}
        <section
          aria-labelledby="hasil-utama"
          className={`bg-dot-subtle relative overflow-hidden rounded-[24px] border shadow-[0_14px_38px_rgb(27_46_107/0.07)] sm:rounded-[28px] ${theme.bg} ${theme.border}`}
        >
          {/* Soft decorative background shapes tucked cleanly behind right portrait */}
          <svg
            aria-hidden="true"
            viewBox="0 0 960 420"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full select-none"
          >
            <circle cx="770" cy="190" r="190" fill={theme.wavePrimary} />
            <circle cx="840" cy="310" r="130" fill={theme.waveSecondary} fillOpacity="0.6" />
            <circle cx="62" cy="364" r="76" fill={theme.wavePrimary} fillOpacity="0.8" />
            {/* Confetti dots & crisp stars */}
            <circle cx="542" cy="64" r="6" fill="#FACC15" />
            <circle cx="892" cy="76" r="7" fill="#F78C1F" />
            <circle cx="592" cy="348" r="5" fill="#2563EB" />
            <path
              d="M880 288L883.5 297.5L893 301L883.5 304.5L880 314L876.5 304.5L867 301L876.5 297.5L880 288Z"
              fill="#6D3BE8"
              fillOpacity="0.65"
            />
            <path
              d="M524 148L526.5 155.5L534 158L526.5 160.5L524 168L521.5 160.5L514 158L521.5 155.5L524 148Z"
              fill="#F78C1F"
            />
          </svg>

          <div className="relative z-10 grid items-center gap-6 p-5 sm:gap-8 sm:p-9 lg:grid-cols-12 lg:gap-10 lg:p-11">
            {/* Left: Editorial headline, description & crisp action controls */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-surface bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-navy shadow-[0_2px_10px_rgb(27_46_107/0.05)] sm:px-4 sm:text-sm">
                <span>
                  Hasil untuk{' '}
                  <strong className="font-semibold">{user.name}</strong>
                </span>
                <span aria-hidden="true" className="text-muted">
                  ·
                </span>
                <span className="font-semibold tabular-nums text-purple">
                  {scores[winner]}/{total} ({winnerPercent}%)
                </span>
              </div>

              <h1
                id="hasil-utama"
                className="mt-4 font-display text-[26px] font-extrabold leading-[1.14] tracking-[-0.025em] text-navy min-[390px]:text-[30px] sm:mt-5 sm:text-[42px] lg:text-[46px]"
              >
                Kamu cenderung
                <span className="mt-2 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[22px] leading-none text-white shadow-[0_8px_22px_rgb(27_46_107/0.14)] min-[390px]:px-6 min-[390px]:text-[26px] sm:gap-2.5 sm:px-7 sm:text-[34px] ${winnerMeta.pillBgClass}`}
                  >
                    <WinnerIcon className="h-5 w-5 shrink-0 min-[390px]:h-6 min-[390px]:w-6 sm:h-7 sm:w-7" />
                    <span>{winnerMeta.name}</span>
                  </span>
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.65] text-navy/80 sm:mt-5 sm:text-[17px] lg:mx-0">
                {info.description}
              </p>

              {others.length > 0 && (
                <div className="mt-3.5 flex flex-wrap justify-center gap-2 sm:mt-4 lg:justify-start">
                  {others.map((o) => (
                    <p
                      key={o}
                      className="inline-flex items-center rounded-full border border-border bg-surface/95 px-3.5 py-1.5 text-xs font-semibold text-navy sm:px-4 sm:text-sm"
                    >
                      {tieNote(results[o].name)}
                    </p>
                  ))}
                </div>
              )}

              {/* Primary + secondary actions — tidy 1 + 2 grid on mobile, inline row on tablet+ */}
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 lg:justify-start">
                <Link to="/" className="btn-primary w-full sm:w-auto">
                  <HomeIcon className="h-[18px] w-[18px]" />
                  <span>Kembali ke Beranda</span>
                </Link>
                <div className="grid grid-cols-2 gap-2.5 sm:contents">
                  <button
                    type="button"
                    onClick={onRestart}
                    className="btn-secondary w-full whitespace-nowrap px-4 sm:w-auto sm:px-7"
                  >
                    <RotateCcwIcon className="h-4 w-4" />
                    <span>Coba Lagi</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-surface bg-surface/85 px-4 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-surface sm:min-h-[52px] sm:w-auto sm:px-5"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-4 w-4 text-success" />
                        <span className="text-success">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4 text-muted" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Showstopper portrait medallion — unobstructed on mobile, floating badges on tablet+ */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="relative flex items-center justify-center py-2 sm:py-3">
                {/* Subtle orbit ring around portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[218px] w-[218px] rounded-full border-2 border-dashed border-surface sm:h-[296px] sm:w-[296px]"
                />

                {/* Crisp pure-white circular student portrait */}
                <div
                  className={`relative z-10 h-[196px] w-[196px] overflow-hidden rounded-full border-[5px] border-surface bg-surface shadow-[0_18px_42px_rgb(27_46_107/0.12)] sm:h-[264px] sm:w-[264px] ${theme.ringColor}`}
                >
                  <img
                    src={winnerMeta.illustration}
                    alt={winnerMeta.illustrationAlt}
                    width={300}
                    height={300}
                    className="h-full w-full scale-[1.15] select-none object-cover object-center"
                  />
                </div>

                {/* Floating Trophy Badge (tablet & desktop only so zero clipping on 360px) */}
                <div
                  aria-hidden="true"
                  className="absolute top-1 -left-4 z-20 hidden items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-2 shadow-[0_8px_24px_rgb(27_46_107/0.1)] sm:flex"
                >
                  <MiniTrophyIcon className="h-7 w-7 shrink-0" />
                  <div className="leading-tight">
                    <p className="font-display text-xs font-bold text-navy">
                      Gaya Utama
                    </p>
                    <p className="text-[11px] font-semibold tabular-nums text-muted">
                      {winnerPercent}% dominan
                    </p>
                  </div>
                </div>

                {/* Floating Trait Badge (tablet & desktop only) */}
                <div
                  aria-hidden="true"
                  className="absolute -right-4 bottom-2 z-20 hidden items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-2 shadow-[0_8px_24px_rgb(27_46_107/0.1)] sm:flex"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${winnerMeta.tintClass} ${winnerMeta.textClass}`}
                  >
                    <WinnerIcon className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-xs font-bold text-navy">
                      {winnerMeta.name}
                    </p>
                    <p className="text-[11px] text-muted">
                      {winnerMeta.shortDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean mobile 2-column summary badges directly below portrait */}
              <div
                aria-hidden="true"
                className="mt-3 grid w-full max-w-[320px] grid-cols-2 gap-2.5 sm:hidden"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-surface bg-surface/95 px-2.5 py-2 shadow-[0_4px_14px_rgb(27_46_107/0.06)]">
                  <MiniTrophyIcon className="h-6 w-6 shrink-0" />
                  <div className="min-w-0 leading-tight">
                    <p className="truncate font-display text-[11px] font-bold text-navy">
                      Gaya Utama
                    </p>
                    <p className="text-[11px] font-semibold tabular-nums text-muted">
                      {winnerPercent}% dominan
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-surface bg-surface/95 px-2.5 py-2 shadow-[0_4px_14px_rgb(27_46_107/0.06)]">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${winnerMeta.tintClass} ${winnerMeta.textClass}`}
                  >
                    <WinnerIcon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate font-display text-[11px] font-bold text-navy">
                      {winnerMeta.name}
                    </p>
                    <p className="truncate text-[10px] text-muted">
                      {winnerMeta.shortDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Balanced Two-Column Row: Spacious Interactive Tips + Donut Score Card */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left (7 cols): Spacious Warm Cream Tips Card with in-place style switcher */}
          <section
            aria-labelledby="tips-belajar"
            className="flex flex-col justify-between rounded-[24px] border border-cream-border bg-cream p-5 shadow-[0_10px_28px_rgb(27_46_107/0.05)] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2
                    id="tips-belajar"
                    className="font-display text-lg font-bold text-navy sm:text-[22px]"
                  >
                    Tips Belajar untukmu
                  </h2>
                  <p className="mt-0.5 text-xs text-navy/70 sm:text-sm">
                    {isViewingWinnerTips
                      ? 'Klik tips untuk menandai yang ingin dicoba hari ini.'
                      : `Tambahan ide dari gaya ${activeTipMeta.name} untuk variasi belajar.`}
                  </p>
                </div>

                {/* Clean compact switcher — full-width 3-col on mobile, inline pill on tablet+ */}
                <div
                  role="tablist"
                  aria-label="Pilih tips gaya belajar"
                  className="grid w-full grid-cols-3 rounded-full border border-cream-border bg-surface/85 p-1 sm:inline-flex sm:w-auto sm:self-start"
                >
                  {CODES.map((code) => {
                    const meta = STYLE_META[code]
                    const selected = activeTipCode === code
                    return (
                      <button
                        key={code}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTipCode(code)}
                        className={`min-h-9 cursor-pointer rounded-full px-2.5 text-xs font-semibold transition-colors duration-150 sm:min-h-8 sm:px-3 ${
                          selected
                            ? `${meta.pillBgClass} text-white`
                            : 'text-navy/70 hover:text-navy'
                        }`}
                      >
                        {meta.name}
                      </button>
                    )
                  })}
                </div>
              </div>

              <ul className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:gap-3">
                {activeTipInfo.tips.map((tip, idx) => {
                  const isChecked = checkedTips.includes(tip)
                  return (
                    <li key={tip}>
                      <button
                        type="button"
                        onClick={() => toggleTip(tip)}
                        aria-pressed={isChecked}
                        className={`group flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-[background-color,border-color,transform,box-shadow] duration-150 ease-smooth hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] sm:gap-4 sm:px-5 sm:py-4 ${
                          isChecked
                            ? 'border-success/45 bg-surface shadow-[0_6px_16px_rgb(27_46_107/0.07)]'
                            : 'border-surface bg-surface/90 hover:border-cream-border hover:bg-surface hover:shadow-[0_4px_12px_rgb(27_46_107/0.05)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold tabular-nums transition-colors duration-150 sm:h-9 sm:w-9 sm:text-sm ${
                            isChecked
                              ? 'bg-success text-white'
                              : 'bg-success-light text-success group-hover:bg-success/15'
                          }`}
                        >
                          {isChecked ? (
                            <CheckIcon className="h-4 w-4" />
                          ) : (
                            `0${idx + 1}`
                          )}
                        </span>
                        <span className="flex-1 text-sm font-medium leading-relaxed text-navy sm:text-[15px]">
                          {tip}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            {checkedTips.length > 0 && (
              <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-success sm:text-sm">
                <CheckIcon className="h-4 w-4 shrink-0" />
                <span className="tabular-nums">
                  {checkedTips.length} tips ditandai untuk dicoba hari ini
                </span>
              </p>
            )}
          </section>

          {/* Right (5 cols): Visual Donut Chart + Clean Ranked Score Breakdown */}
          <section
            aria-labelledby="rincian-skor"
            className="card-surface flex flex-col justify-between p-5 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="rincian-skor"
                  className="font-display text-xl font-bold text-navy sm:text-[22px]"
                >
                  Komposisi Skormu
                </h2>
                <span className="text-xs font-medium tabular-nums text-muted">
                  {total} soal
                </span>
              </div>

              <div className="my-5">
                <ScoreDonut
                  scores={scores}
                  total={total}
                  winner={winner}
                  ready={barsReady}
                />
              </div>

              <ul className="flex flex-col gap-4">
                {sortedCodes.map((code) => {
                  const meta = STYLE_META[code]
                  const isTop = code === winner || others.includes(code)
                  const ratio = scores[code] / total
                  const pct = Math.round(ratio * 100)
                  return (
                    <li key={code}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={`h-2.5 w-2.5 rounded-full ${meta.dotClass}`}
                          />
                          <span
                            className={
                              isTop
                                ? 'font-bold text-navy'
                                : 'font-medium text-ink-secondary'
                            }
                          >
                            {results[code].name}
                          </span>
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-navy sm:text-sm">
                          {scores[code]}/{total}{' '}
                          <span className="font-normal text-muted">
                            ({pct}%)
                          </span>
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-canvas">
                        <div
                          className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-smooth ${meta.barClass} ${
                            isTop ? 'opacity-100' : 'opacity-45'
                          }`}
                          style={{
                            transform: `scaleX(${barsReady ? ratio : 0})`,
                          }}
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        </div>

        {/* 3. Calm Centered Honest Reflection Note */}
        <p className="mx-auto flex max-w-2xl items-start justify-center gap-2 pt-1 text-center text-xs leading-relaxed text-muted sm:items-center sm:text-sm">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue sm:mt-0" />
          <span>{resultNote}</span>
        </p>
      </div>
    </main>
  )
}
