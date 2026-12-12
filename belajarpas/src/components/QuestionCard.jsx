export default function QuestionCard({ index, question, value, onSelect }) {
  const name = `soal-${index}`

  return (
    <fieldset className="animate-enter">
      <legend className="font-display text-[19px] font-bold leading-[1.32] tracking-[-0.015em] text-navy min-[390px]:text-[21px] sm:text-[26px]">
        {question.text}
      </legend>

      <div className="mt-4 flex flex-col gap-2.5 sm:mt-6 sm:gap-3.5">
        {question.options.map((opt, i) => {
          const selected = value === opt.code
          return (
            <label
              key={opt.code}
              className={`group flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-2 px-3.5 py-3 text-left transition-[background-color,border-color,transform,box-shadow] duration-150 ease-smooth active:scale-[0.99] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-purple has-[:focus-visible]:ring-offset-2 sm:min-h-16 sm:gap-3.5 sm:rounded-2xl sm:px-5 sm:py-4 ${
                selected
                  ? 'border-purple bg-purple-option text-navy shadow-[0_4px_14px_rgb(109_59_232/0.1)]'
                  : 'border-border bg-surface text-navy hover:-translate-y-0.5 hover:border-purple/40 hover:bg-surface-subtle hover:shadow-[0_4px_12px_rgb(27_46_107/0.05)]'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.code}
                checked={selected}
                onChange={() => onSelect(opt.code)}
                className="sr-only"
              />

              {/* Classic radio indicator matching Panel 2 reference (thick purple ring + inner dot) */}
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150 sm:h-6 sm:w-6 ${
                  selected
                    ? 'border-purple bg-purple'
                    : 'border-border-strong bg-surface group-hover:border-purple/50'
                }`}
              >
                {selected && (
                  <span className="h-2 w-2 rounded-full bg-white sm:h-2.5 sm:w-2.5" />
                )}
              </span>

              <span className="flex-1 text-sm font-medium leading-snug text-navy min-[390px]:text-[15px] sm:text-base">
                {opt.text}
              </span>

              <span
                aria-hidden="true"
                className={`hidden h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[11px] font-medium tabular-nums sm:inline-flex ${
                  selected
                    ? 'border-purple/30 bg-surface text-purple'
                    : 'border-border bg-surface-subtle text-muted'
                }`}
              >
                {i + 1}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
