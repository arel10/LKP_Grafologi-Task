const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function ArrowRightIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function ArrowLeftIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  )
}

export function CheckIcon({ className = 'h-4 w-4' }) {
  return (
    <svg {...baseProps} strokeWidth={2.25} className={className}>
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  )
}

export function CheckCircleIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8.5 12.2 2.3 2.3 4.8-5" />
    </svg>
  )
}

export function EyeIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.75" />
    </svg>
  )
}

export function HeadphonesIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M3 14v-2a9 9 0 0 1 18 0v2" />
      <path d="M21 15a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
      <path d="M3 15a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z" />
    </svg>
  )
}

export function AudioLinesIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 10v4" />
      <path d="M8 7v10" />
      <path d="M12 4v16" />
      <path d="M16 7v10" />
      <path d="M20 10v4" />
    </svg>
  )
}

export function HandPracticeIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  )
}

export function BoxIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 3 4.5 7.25v9.5L12 21l7.5-4.25v-9.5L12 3Z" />
      <path d="M4.5 7.25 12 11.5l7.5-4.25" />
      <path d="M12 11.5V21" />
    </svg>
  )
}

export function CompassIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  )
}

export function LightbulbIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" />
    </svg>
  )
}

export function TargetIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function BarChartIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M6 20v-5" />
      <path d="M12 20V9" />
      <path d="M18 20V4" />
    </svg>
  )
}

export function StarIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    </svg>
  )
}

export function ZapIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  )
}

export function UserIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  )
}

export function MailIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function AlertCircleIcon({ className = 'h-4 w-4' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4.5" />
      <path d="M12 16h.01" />
    </svg>
  )
}

export function InfoIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  )
}

export function ShieldCheckIcon({ className = 'h-4 w-4' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function ClipboardCheckIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="8" y="3" width="8" height="4" rx="1" />
      <path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </svg>
  )
}

export function RotateCcwIcon({ className = 'h-4 w-4' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 10a8 8 0 1 1 2.2 5.5" />
      <path d="M4 5v5h5" />
    </svg>
  )
}

export function HomeIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5" />
    </svg>
  )
}

export function MenuIcon({ className = 'h-5 w-5' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className = 'h-5 w-5' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export function ChevronDownIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function ClockIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function BookOpenIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 14.5v-9Z" />
      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 0 2.5-2.5v-9Z" />
    </svg>
  )
}

export function UsersIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 19a6 6 0 0 1 12 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.5 14.5a4.5 4.5 0 0 1 4.5 4.5" />
    </svg>
  )
}

export function CopyIcon({ className = 'h-4 w-4' }) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}
