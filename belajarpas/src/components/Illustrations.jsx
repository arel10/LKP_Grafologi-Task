export function HeroCornerWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden select-none"
    >
      {/* Seamless full-width layered wave flowing directly into #F3F5FC (next section canvas) */}
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        className="block h-20 w-full sm:h-28 lg:h-36"
      >
        {/* Soft pastel blue wave ribbon behind left & right edges */}
        <path
          d="M0 32C210 112 430 132 720 106C1010 80 1230 104 1440 28V160H0V32Z"
          fill="#DBEAFE"
          fillOpacity="0.65"
        />
        {/* Mid-soft sky wave */}
        <path
          d="M0 68C250 124 490 138 740 118C990 98 1220 116 1440 62V160H0V68Z"
          fill="#BFDBFE"
          fillOpacity="0.5"
        />
        {/* Foreground wave matching the exact next-section canvas (#F3F5FC) — zero harsh cutoff! */}
        <path
          d="M0 102C260 144 520 148 760 130C1020 110 1240 126 1440 96V160H0V102Z"
          fill="#F3F5FC"
        />
      </svg>
    </div>
  )
}

export function HeroVisualBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 460 440"
      fill="none"
      className="pointer-events-none absolute inset-0 mx-auto h-full w-full max-w-[460px] select-none"
    >
      {/* Crisp subtle orbit ring & clean brand accents outside portrait (no color shift on image) */}
      <circle
        cx="230"
        cy="220"
        r="196"
        stroke="#DBEAFE"
        strokeWidth="2"
        strokeDasharray="8 10"
      />
      <circle cx="408" cy="108" r="10" fill="#FACC15" />
      <circle cx="46" cy="126" r="7" fill="#3B82F6" />
      <circle cx="64" cy="340" r="9" fill="#F78C1F" />
      <path
        d="M396 312L399.5 321.5L409 325L399.5 328.5L396 338L392.5 328.5L383 325L392.5 321.5L396 312Z"
        fill="#6D3BE8"
      />
      <path
        d="M78 66L80.5 73.5L88 76L80.5 78.5L78 86L75.5 78.5L68 76L75.5 73.5L78 66Z"
        fill="#FACC15"
      />
    </svg>
  )
}

export function QuizCornerWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 140"
      fill="none"
      className="pointer-events-none absolute right-0 bottom-0 h-20 w-24 select-none sm:h-28 sm:w-36"
    >
      <path
        d="M180 16C148 34 128 74 96 104C68 130 34 134 8 140H180V16Z"
        fill="#FACC15"
      />
      <path
        d="M180 54C152 72 134 106 102 140H180V54Z"
        fill="#F78C1F"
      />
    </svg>
  )
}

export function FormCornerWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 120"
      fill="none"
      className="pointer-events-none absolute bottom-0 left-0 h-16 w-48 select-none sm:h-24 sm:w-72"
    >
      <path
        d="M0 14C44 10 80 42 132 62C186 82 246 80 310 120H0V14Z"
        fill="#FACC15"
      />
      <path
        d="M0 44C48 44 88 74 148 92C196 106 236 106 274 120H0V44Z"
        fill="#F78C1F"
      />
      <path
        d="M0 78C38 82 68 98 112 120H0V78Z"
        fill="#2563EB"
      />
    </svg>
  )
}

export function ResultCornerWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 110"
      fill="none"
      className="pointer-events-none absolute bottom-0 left-0 h-16 w-44 select-none sm:h-24 sm:w-64"
    >
      <path
        d="M0 12C54 24 98 62 162 78C208 90 242 94 276 110H0V12Z"
        fill="#FACC15"
      />
      <path
        d="M0 36C48 48 92 80 158 110H0V36Z"
        fill="#F78C1F"
      />
    </svg>
  )
}

export function FormEnvelopeIllustration() {
  return (
    <svg
      viewBox="0 0 320 268"
      fill="none"
      role="img"
      aria-label="Ilustrasi amplop biru tersenyum dengan kartu hasil di dalamnya"
      className="mx-auto h-auto w-full max-w-[270px] select-none"
    >
      {/* Soft pastel circular halo behind envelope */}
      <circle cx="152" cy="144" r="102" fill="#EFF6FF" />
      <circle cx="222" cy="86" r="32" fill="#FEF3C7" />

      {/* Ground shadow */}
      <ellipse cx="152" cy="240" rx="94" ry="12" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Crisp orange burst rays at top-right */}
      <path d="M240 46L247 28" stroke="#F78C1F" strokeWidth="6" strokeLinecap="round" />
      <path d="M256 60L274 48" stroke="#F78C1F" strokeWidth="6" strokeLinecap="round" />
      <path d="M264 80L282 78" stroke="#FACC15" strokeWidth="5.5" strokeLinecap="round" />

      {/* Friendly tilted blue envelope with two-tone shading */}
      <g transform="rotate(5 150 146)">
        {/* Back wall */}
        <rect
          x="50"
          y="82"
          width="200"
          height="134"
          rx="20"
          fill="#1D4ED8"
          stroke="#1B2E6B"
          strokeWidth="3.2"
        />

        {/* Emerging sky-blue letter card with specular top sheen */}
        <rect
          x="72"
          y="54"
          width="156"
          height="118"
          rx="16"
          fill="#93C5FD"
          stroke="#1B2E6B"
          strokeWidth="3.2"
        />
        <rect x="82" y="62" width="136" height="10" rx="5" fill="#DBEAFE" fillOpacity="0.7" />

        {/* Expressive cute smiling face */}
        <circle cx="126" cy="116" r="5.5" fill="#1B2E6B" />
        <circle cx="124" cy="114" r="1.8" fill="#FFFFFF" />
        <circle cx="174" cy="116" r="5.5" fill="#1B2E6B" />
        <circle cx="172" cy="114" r="1.8" fill="#FFFFFF" />
        <path
          d="M139 124C144 133 156 133 161 124"
          stroke="#1B2E6B"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <ellipse cx="112" cy="126" rx="7" ry="4" fill="#60A5FA" />
        <ellipse cx="188" cy="126" rx="7" ry="4" fill="#60A5FA" />

        {/* Front envelope pocket with two-tone bottom facet */}
        <path
          d="M52 94L150 160L248 94V196C248 207 239 216 228 216H72C61 216 52 207 52 196V94Z"
          fill="#3B82F6"
          stroke="#1B2E6B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M64 214L130 156L150 170L170 156L236 214C233 215 230 216 226 216H74C70 216 67 215 64 214Z"
          fill="#2563EB"
          stroke="#1B2E6B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Crisp light reflection on left fold */}
        <path d="M62 114V184" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.6" />
      </g>

      {/* Small check seal badge bottom-right */}
      <g transform="translate(230 176)">
        <circle cx="22" cy="22" r="20" fill="#16A34A" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M14 22.5L19.5 28L30.5 17" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <circle cx="48" cy="74" r="5.5" fill="#FACC15" />
      <path d="M36 164L39 172L47 175L39 178L36 186L33 178L25 175L33 172L36 164Z" fill="#6D3BE8" />
    </svg>
  )
}

export function TrophyCrest() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 120"
      fill="none"
      className="mx-auto h-22 w-44 select-none sm:h-24 sm:w-48"
    >
      {/* Festive geometric confetti */}
      <circle cx="42" cy="24" r="4.5" fill="#2563EB" />
      <circle cx="198" cy="28" r="4.5" fill="#F78C1F" />
      <rect x="68" y="12" width="9" height="9" rx="2.5" transform="rotate(24 68 12)" fill="#FACC15" />
      <rect x="164" y="14" width="9" height="9" rx="2.5" transform="rotate(-18 164 14)" fill="#6D3BE8" />
      <circle cx="206" cy="76" r="3.5" fill="#FACC15" />
      <circle cx="32" cy="74" r="3.5" fill="#16A34A" />

      {/* Left two-tone laurel branch */}
      <path d="M62 96C48 82 46 62 56 44" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
      <g>
        <ellipse cx="46" cy="64" rx="11" ry="5.2" transform="rotate(-38 46 64)" fill="#22C55E" />
        <ellipse cx="52" cy="82" rx="11" ry="5.2" transform="rotate(-16 52 82)" fill="#16A34A" />
        <ellipse cx="66" cy="96" rx="10" ry="5" transform="rotate(14 66 96)" fill="#22C55E" />
        <ellipse cx="56" cy="48" rx="9" ry="4.5" transform="rotate(-54 56 48)" fill="#4ADE80" />
      </g>

      {/* Right two-tone laurel branch */}
      <path d="M178 96C192 82 194 62 184 44" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
      <g>
        <ellipse cx="194" cy="64" rx="11" ry="5.2" transform="rotate(38 194 64)" fill="#22C55E" />
        <ellipse cx="188" cy="82" rx="11" ry="5.2" transform="rotate(16 188 82)" fill="#16A34A" />
        <ellipse cx="174" cy="96" rx="10" ry="5" transform="rotate(-14 174 96)" fill="#22C55E" />
        <ellipse cx="184" cy="48" rx="9" ry="4.5" transform="rotate(54 184 48)" fill="#4ADE80" />
      </g>

      {/* Trophy handles */}
      <path
        d="M90 36H78C71 36 66 41 66 48C66 59 75 66 88 66"
        stroke="#EAB308"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M150 36H162C169 36 174 41 174 48C174 59 165 66 152 66"
        stroke="#D97706"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Two-tone golden cup */}
      <path
        d="M88 22H152V52C152 70 138 84 120 84C102 84 88 70 88 52V22Z"
        fill="#FACC15"
        stroke="#1B2E6B"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Right shaded gold facet */}
      <path
        d="M120 23H150.5V52C150.5 69 137 82.5 120 82.5V23Z"
        fill="#F59E0B"
        fillOpacity="0.45"
      />
      {/* Rim bar */}
      <rect x="84" y="18" width="72" height="9" rx="4.5" fill="#FDE047" stroke="#1B2E6B" strokeWidth="2.4" />
      {/* Cup specular highlight */}
      <path d="M98 34V50C98 58 103 65 109 69" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.85" />
      {/* Center emblem star */}
      <path
        d="M120 39L123.5 46L131.2 47.1L125.6 52.5L127 60.2L120 56.5L113 60.2L114.4 52.5L108.8 47.1L116.5 46L120 39Z"
        fill="#F78C1F"
        stroke="#1B2E6B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Stem & pedestal base */}
      <rect x="113" y="84" width="14" height="14" fill="#F59E0B" stroke="#1B2E6B" strokeWidth="2.4" />
      <rect x="96" y="96" width="48" height="12" rx="6" fill="#D97706" stroke="#1B2E6B" strokeWidth="2.4" />
      <rect x="108" y="100" width="24" height="4" rx="2" fill="#FEF08A" />
    </svg>
  )
}

export function ClosingCtaIllustration() {
  return (
    <svg
      viewBox="0 0 240 190"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-40 w-52 shrink-0 select-none sm:h-44 sm:w-56"
    >
      {/* Crisp white stage circle + subtle shadow */}
      <circle cx="122" cy="98" r="72" fill="#FFFFFF" />
      <ellipse cx="122" cy="158" rx="62" ry="9" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Dotted flight path of paper plane */}
      <path
        d="M34 60C54 34 102 22 150 34"
        stroke="#6D3BE8"
        strokeWidth="2.4"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />

      {/* Open study journal with two-tone spine */}
      <rect x="52" y="76" width="136" height="76" rx="14" fill="#2563EB" stroke="#1B2E6B" strokeWidth="2.6" />
      <rect x="60" y="68" width="58" height="74" rx="9" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.4" />
      <rect x="122" y="68" width="58" height="74" rx="9" fill="#FFFDF5" stroke="#1B2E6B" strokeWidth="2.4" />
      {/* Bookmark ribbon */}
      <path d="M164 68V94L158 89L152 94V68H164Z" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Left page mini chart */}
      <rect x="70" y="82" width="38" height="24" rx="5" fill="#EFF6FF" />
      <rect x="76" y="94" width="6" height="8" rx="2" fill="#2563EB" />
      <rect x="86" y="88" width="6" height="14" rx="2" fill="#6D3BE8" />
      <rect x="96" y="85" width="6" height="17" rx="2" fill="#F78C1F" />
      <rect x="70" y="114" width="36" height="6" rx="3" fill="#CBD5E1" />
      <rect x="70" y="125" width="26" height="6" rx="3" fill="#FACC15" />

      {/* Right page checklist */}
      <circle cx="136" cy="86" r="5" fill="#16A34A" />
      <rect x="146" y="83" width="22" height="5.5" rx="2.75" fill="#CBD5E1" />
      <circle cx="136" cy="103" r="5" fill="#6D3BE8" />
      <rect x="146" y="100" width="24" height="5.5" rx="2.75" fill="#CBD5E1" />
      <circle cx="136" cy="120" r="5" fill="#F78C1F" />
      <rect x="146" y="117" width="18" height="5.5" rx="2.75" fill="#CBD5E1" />

      {/* Paper airplane soaring top-right */}
      <g transform="translate(154 20) rotate(12)">
        <path
          d="M2 22L48 6L34 40L22 28L2 22Z"
          fill="#FACC15"
          stroke="#1B2E6B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M48 6L22 28L20 38L28 31" fill="#F59E0B" stroke="#1B2E6B" strokeWidth="2.2" strokeLinejoin="round" />
      </g>

      {/* Small floating idea badge top-left */}
      <g transform="translate(26 42)">
        <circle cx="20" cy="20" r="18" fill="#FEF08A" stroke="#1B2E6B" strokeWidth="2.4" />
        <path
          d="M20 11a6.5 6.5 0 0 0-3.6 11.8c.5.4.9 1 .9 1.7v.5h5.4v-.5c0-.7.4-1.3.9-1.7A6.5 6.5 0 0 0 20 11Z"
          fill="#F78C1F"
          stroke="#1B2E6B"
          strokeWidth="1.6"
        />
        <rect x="17.2" y="26.5" width="5.6" height="2.6" rx="1.3" fill="#1B2E6B" />
      </g>

      <circle cx="206" cy="134" r="5.5" fill="#3B82F6" />
      <circle cx="40" cy="134" r="4.5" fill="#F78C1F" />
    </svg>
  )
}
