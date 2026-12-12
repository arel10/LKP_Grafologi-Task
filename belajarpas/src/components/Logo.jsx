export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <svg
        aria-hidden="true"
        className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
        viewBox="0 0 44 44"
        fill="none"
      >
        {/* Soft rounded emblem base */}
        <rect
          x="2"
          y="2"
          width="40"
          height="40"
          rx="12"
          fill="#EFF4FF"
          stroke="#DBEAFE"
          strokeWidth="1.5"
        />

        {/* Open-book / warm fit smile arc underneath cap */}
        <path
          d="M11 31.5C15.5 34.5 28.5 34.5 33 31.5"
          stroke="#F78C1F"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Cap crown body (deep navy + right shadow facet) */}
        <path
          d="M13 21.2V26.4C13 28.5 17 30.2 22 30.2C27 30.2 31 28.5 31 26.4V21.2L22 25.2L13 21.2Z"
          fill="#1B2E6B"
        />
        <path
          d="M22 25.2V30.2C27 30.2 31 28.5 31 26.4V21.2L22 25.2Z"
          fill="#253E8F"
        />

        {/* Mortarboard diamond top with two-tone dimensional facet */}
        <path
          d="M22 9.5L7.5 16.5L22 23.5L36.5 16.5L22 9.5Z"
          fill="#2563EB"
          stroke="#1B2E6B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M22 9.5L36.5 16.5L22 23.5V9.5Z"
          fill="#3B82F6"
        />
        {/* Crisp top highlight edge */}
        <path
          d="M22 10.6L34.4 16.5L22 22.4L9.6 16.5L22 10.6Z"
          stroke="#1B2E6B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Center button + golden-orange tassel */}
        <circle cx="22" cy="16.4" r="2" fill="#FACC15" />
        <path
          d="M22 16.4L12.5 19.6V26.8"
          stroke="#FACC15"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 26.2L10.3 30.2H14.7L12.5 26.2Z"
          fill="#F78C1F"
          stroke="#1B2E6B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>

      <span className="inline-flex flex-col leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-navy min-[380px]:text-[19px] sm:text-[22px]">
          Belajar
          <span className="relative inline-block text-orange">
            Pas
            <svg
              aria-hidden="true"
              viewBox="0 0 42 6"
              fill="none"
              className="pointer-events-none absolute -bottom-1 left-0 h-[5px] w-full"
            >
              <path
                d="M2 4.2C12 1.2 30 1.2 40 3.8"
                stroke="#FACC15"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </span>
      </span>
    </span>
  )
}
