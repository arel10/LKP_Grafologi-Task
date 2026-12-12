export default function ProgressBar({
  current,
  total,
  answeredCount,
  label,
  align = 'center',
}) {
  const answered =
    typeof answeredCount === 'number' ? answeredCount : current + 1
  const ratio = Math.min(1, Math.max(0, answered / total))
  const heading = label || `Pertanyaan ${current + 1} dari ${total}`

  return (
    <div className="w-full">
      <p
        className={`mb-2 text-xs font-medium text-navy tabular-nums sm:text-sm ${
          align === 'left' ? 'text-left' : 'text-center'
        }`}
      >
        {heading}
      </p>
      <div
        role="progressbar"
        aria-label={heading}
        aria-valuenow={answered}
        aria-valuemin={0}
        aria-valuemax={total}
        className="h-2 w-full overflow-hidden rounded-full bg-purple-light"
      >
        <div
          className="h-full w-full origin-left rounded-full bg-purple transition-transform duration-200 ease-smooth"
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>
    </div>
  )
}
