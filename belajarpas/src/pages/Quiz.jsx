import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { questions } from '../data/quiz.js'
import { getResult } from '../utils/score.js'
import Logo from '../components/Logo.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import QuestionCard from '../components/QuestionCard.jsx'
import QuizSlideVisual from '../components/QuizSlideVisual.jsx'
import LeadForm from '../components/LeadForm.jsx'
import Result from '../components/Result.jsx'
import { QuizCornerWave } from '../components/Illustrations.jsx'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HomeIcon,
  RotateCcwIcon,
} from '../components/Icons.jsx'

const TOTAL = questions.length
const emptyAnswers = () => Array(TOTAL).fill(null)
const emptyUser = { name: '', email: '' }

export default function Quiz() {
  const [step, setStep] = useState('quiz') // "quiz" | "form" | "result"
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState(emptyAnswers)
  const [user, setUser] = useState(emptyUser)

  const select = useCallback(
    (code) =>
      setAnswers((prev) => prev.map((a, i) => (i === current ? code : a))),
    [current],
  )

  const next = useCallback(() => {
    if (answers[current] === null) return
    if (current < TOTAL - 1) setCurrent((c) => c + 1)
    else setStep('form')
    if (window.scrollY > 80) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [answers, current])

  const back = () => {
    setCurrent((c) => c - 1)
    if (window.scrollY > 80) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const restart = () => {
    setAnswers(emptyAnswers())
    setUser(emptyUser)
    setCurrent(0)
    setStep('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    if (step !== 'quiz') return
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target
      if (target instanceof HTMLElement && target.closest('input, textarea')) {
        return
      }
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        const option = questions[current]?.options[Number(e.key) - 1]
        if (option) select(option.code)
      } else if (
        e.key === 'Enter' &&
        answers[current] !== null &&
        !(target instanceof HTMLElement && target.closest('button, a'))
      ) {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [step, current, answers, select, next])

  const answeredCount = answers.filter((a) => a !== null).length
  const allAnswered = answeredCount === TOTAL
  const userValid = user.name.trim().length >= 2 && user.email.trim() !== ''
  const maxReachable = answers.indexOf(null) === -1 ? TOTAL - 1 : answers.indexOf(null)

  return (
    <div className="bg-dot-subtle flex min-h-dvh flex-col bg-canvas text-navy overflow-x-clip">
      {/* Clean top bar matching floating pill feel across quiz, form, and result */}
      <header className="sticky top-0 z-30 bg-canvas/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1040px] items-center justify-between gap-3 px-3.5 sm:h-18 sm:gap-4 sm:px-6 lg:h-20 lg:px-8">
          <Link
            to="/"
            aria-label="Beranda BelajarPas"
            className="shrink-0 rounded-lg py-1"
          >
            <Logo />
          </Link>

          {step === 'quiz' && (
            <div className="hidden w-full max-w-[380px] md:block">
              <ProgressBar
                current={current}
                total={TOTAL}
                answeredCount={answeredCount}
              />
            </div>
          )}

          {step === 'form' && (
            <div className="hidden w-full max-w-[420px] md:block">
              <ProgressBar
                current={TOTAL - 1}
                total={TOTAL}
                answeredCount={TOTAL}
                label="Langkah Terakhir"
                align="left"
              />
            </div>
          )}

          {step === 'result' ? (
            <button
              type="button"
              onClick={restart}
              className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-border-strong bg-surface px-3 text-xs font-semibold text-navy shadow-[0_2px_8px_rgb(27_46_107/0.06)] transition-colors duration-150 hover:border-purple/50 hover:bg-purple-option sm:min-h-10 sm:gap-2 sm:px-4 sm:text-sm"
            >
              <span>Ulangi Kuis</span>
              <RotateCcwIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          ) : (
            <Link
              to="/"
              aria-label="Kembali ke Beranda"
              title="Kembali ke Beranda"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-navy shadow-[0_2px_8px_rgb(27_46_107/0.06)] transition-colors duration-150 hover:border-purple/50 hover:bg-purple-option hover:text-purple sm:h-11 sm:w-11"
            >
              <HomeIcon className="h-[18px] w-[18px]" />
            </Link>
          )}
        </div>

        {/* Mobile progress strip below header */}
        {(step === 'quiz' || step === 'form') && (
          <div className="border-b border-border bg-surface/90 px-4 py-2 md:hidden">
            <ProgressBar
              current={step === 'form' ? TOTAL - 1 : current}
              total={TOTAL}
              answeredCount={step === 'form' ? TOTAL : answeredCount}
              label={step === 'form' ? 'Langkah Terakhir' : undefined}
            />
          </div>
        )}
      </header>

      {step === 'quiz' && (
        <div className="relative flex flex-1 flex-col">
          <QuizCornerWave />

          <main className="relative z-10 mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-3.5 py-3.5 sm:px-6 sm:py-8 lg:px-8">
            {/* Single unified white stage card matching Panel 2 reference */}
            <div className="card-surface p-4 sm:p-8 lg:p-10">
              <div className="grid items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
                {/* Unique contextual visual for each slide (Q1..Q8) + quick step dots */}
                <div className="mx-auto flex w-full max-w-[164px] flex-col items-center sm:max-w-[230px] lg:col-span-5 lg:max-w-none">
                  <QuizSlideVisual index={current} />

                  <div
                    aria-label="Navigasi nomor pertanyaan"
                    className="mt-4 hidden items-center justify-center gap-1.5 sm:flex"
                  >
                    {answers.map((ans, idx) => {
                      const isCurrent = idx === current
                      const canJump = idx <= maxReachable && !isCurrent
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!canJump}
                          onClick={() => canJump && setCurrent(idx)}
                          aria-label={`Pertanyaan ${idx + 1}${ans !== null ? ' (sudah dijawab)' : ''}`}
                          aria-current={isCurrent ? 'step' : undefined}
                          className={`h-2 rounded-full transition-[width,background-color,transform] duration-200 ease-smooth ${
                            isCurrent
                              ? 'w-6 bg-purple'
                              : ans !== null
                                ? 'w-2 cursor-pointer bg-primary-blue hover:scale-125'
                                : 'w-2 bg-border-strong'
                          }`}
                        />
                      )
                    })}
                  </div>
                </div>

                {/* Question & rounded radio options */}
                <div className="lg:col-span-7">
                  <QuestionCard
                    key={current}
                    index={current}
                    question={questions[current]}
                    value={answers[current]}
                    onSelect={select}
                  />
                </div>
              </div>

              {/* Clean bottom action row inside card matching Panel 2 (no heavy divider) */}
              <div className="mt-8 hidden items-center justify-between gap-4 sm:flex">
                {current > 0 ? (
                  <button
                    type="button"
                    onClick={back}
                    className="btn-secondary"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                    <span>Sebelumnya</span>
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={next}
                  disabled={answers[current] === null}
                  className="btn-primary min-w-[172px]"
                >
                  <span>
                    {current === TOTAL - 1 ? 'Selesai' : 'Selanjutnya'}
                  </span>
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-4 hidden items-center justify-center gap-1.5 text-xs text-muted sm:flex">
              <span>Pintasan keyboard:</span>
              <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-medium text-navy">
                1
              </kbd>
              <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-medium text-navy">
                2
              </kbd>
              <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-medium text-navy">
                3
              </kbd>
              <span>untuk memilih,</span>
              <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-medium text-navy">
                Enter
              </kbd>
              <span>untuk lanjut</span>
            </p>
          </main>

          {/* Mobile sticky navigation bar */}
          <div className="sticky bottom-0 z-20 flex gap-2.5 border-t border-border bg-surface/95 px-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden">
            {current > 0 && (
              <button
                type="button"
                onClick={back}
                className="btn-secondary whitespace-nowrap px-3.5 text-[13px] min-[380px]:px-4 min-[380px]:text-sm"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                <span>Sebelumnya</span>
              </button>
            )}
            <button
              type="button"
              onClick={next}
              disabled={answers[current] === null}
              className="btn-primary flex-1 whitespace-nowrap px-4 text-[13px] min-[380px]:text-sm"
            >
              <span>{current === TOTAL - 1 ? 'Selesai' : 'Selanjutnya'}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 'form' && allAnswered && (
        <LeadForm
          initial={user}
          onBack={() => setStep('quiz')}
          onSubmit={(u) => {
            setUser(u)
            setStep('result')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      )}

      {step === 'result' && allAnswered && userValid && (
        <Result
          user={user}
          result={getResult(answers)}
          total={TOTAL}
          onRestart={restart}
        />
      )}
    </div>
  )
}
