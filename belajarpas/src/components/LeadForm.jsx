import { useState } from 'react'
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  UserIcon,
} from './Icons.jsx'
import {
  FormCornerWave,
  FormEnvelopeIllustration,
} from './Illustrations.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate({ name, email }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Nama minimal 2 karakter ya.'
  if (!email.trim()) errors.email = 'Email wajib diisi.'
  else if (!EMAIL_RE.test(email.trim()))
    errors.email = 'Format email belum benar. Contoh: nama@email.com'
  return errors
}

export default function LeadForm({ initial, onBack, onSubmit }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      onSubmit({ name: values.name.trim(), email: values.email.trim() })
    }
  }

  const isFieldValid = (id) => {
    if (id === 'name') return values.name.trim().length >= 2
    if (id === 'email') return EMAIL_RE.test(values.email.trim())
    return false
  }

  const renderField = (id, label, type, autoComplete, placeholder, Icon) => {
    const hasError = Boolean(errors[id])
    const valid = !hasError && isFieldValid(id)
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-navy"
        >
          {label}
        </label>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted"
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>
          <input
            id={id}
            name={id}
            type={type}
            autoComplete={autoComplete}
            placeholder={placeholder}
            value={values[id]}
            onChange={handleChange}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={hasError ? `${id}-error` : undefined}
            className={`min-h-12 w-full rounded-xl border bg-surface pl-11 pr-10 text-base text-navy placeholder:text-muted/80 transition-[border-color,background-color,box-shadow] duration-150 focus:border-purple focus:outline-none focus:ring-4 focus:ring-purple/12 ${
              hasError
                ? 'border-error bg-error-light/50 focus:border-error focus:ring-error/15'
                : valid
                  ? 'border-success/50'
                  : 'border-border-strong'
            }`}
          />
          {valid && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-success"
            >
              <CheckIcon className="h-4 w-4" />
            </span>
          )}
        </div>
        {hasError && (
          <p
            id={`${id}-error`}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-error"
          >
            <AlertCircleIcon className="h-4 w-4 shrink-0" />
            <span>{errors[id]}</span>
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative flex flex-1 flex-col"
    >
      <FormCornerWave />

      <main className="relative z-10 mx-auto flex w-full max-w-[940px] flex-1 items-center px-3.5 py-4 sm:px-6 sm:py-10 lg:px-8">
        {/* Single unified white stage card matching Panel 3 reference */}
        <div className="card-surface animate-enter w-full p-5 sm:p-8 lg:p-10">
          <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Friendly smiling blue envelope illustration */}
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-[132px] sm:max-w-[200px] lg:max-w-[260px]">
                <FormEnvelopeIllustration />
              </div>
            </div>

            {/* Right column: Lead form fields & purple pill submit */}
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-success-light px-3 py-1 text-xs font-semibold text-success">
                <CheckIcon className="h-3.5 w-3.5" />
                <span>8/8 pertanyaan selesai</span>
              </div>
              <h1 className="font-display text-[21px] font-bold leading-[1.26] tracking-[-0.02em] text-navy min-[390px]:text-[23px] sm:text-[28px]">
                Sebelum melihat hasilnya, isi data berikut, ya
              </h1>
              <p className="mt-1.5 text-xs leading-[1.6] text-ink-secondary sm:mt-2 sm:text-[15px]">
                Data ini hanya untuk menampilkan hasil kuis. Tidak dikirim atau
                disimpan ke mana pun.
              </p>

              <div className="mt-5 flex flex-col gap-3.5 sm:mt-6 sm:gap-4">
                {renderField(
                  'name',
                  'Nama Lengkap',
                  'text',
                  'name',
                  'Nama Lengkap',
                  UserIcon,
                )}
                {renderField(
                  'email',
                  'Email Aktif',
                  'email',
                  'email',
                  'nama@email.com',
                  MailIcon,
                )}
              </div>

              <div className="mt-6 hidden flex-col gap-3 sm:flex">
                <button type="submit" className="btn-primary w-full">
                  <span>Lihat Hasil Kuis</span>
                  <ArrowRightIcon className="h-[18px] w-[18px]" />
                </button>
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted transition-colors duration-150 hover:text-navy"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                    <span>Kembali ke pertanyaan terakhir</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky mobile action bar */}
      <div className="sticky bottom-0 z-20 flex gap-2.5 border-t border-border bg-surface/95 px-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden">
        <button
          type="button"
          onClick={onBack}
          className="btn-secondary whitespace-nowrap px-3.5 text-[13px] min-[380px]:px-4 min-[380px]:text-sm"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Kembali</span>
        </button>
        <button
          type="submit"
          className="btn-primary flex-1 whitespace-nowrap px-4 text-[13px] min-[380px]:text-sm"
        >
          <span>Lihat Hasil Kuis</span>
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}
