/*
 * 8 studio-grade contextual flat-cartoon illustrations — one tailored to each
 * question in src/data/quiz.js (Q1..Q8).
 * Crafted with two-tone shading, ground shadows, specular highlights, crisp
 * navy contours (#1B2E6B), and warm pastel organic backdrops.
 */

function ExamPrepScene() {
  // Q1: "Besok ada ulangan. Apa yang paling sering kamu lakukan?"
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi persiapan ulangan: buku catatan berwarna dengan stabilo, jam weker tersenyum, dan lampu ide"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      {/* Warm organic backdrop + subtle inner cloud */}
      <path
        d="M36 150C20 84 74 28 158 26C238 24 312 64 314 142C316 218 252 256 172 256C90 256 50 212 36 150Z"
        fill="#FEF3C7"
      />
      <circle cx="236" cy="108" r="56" fill="#FDE68A" fillOpacity="0.65" />

      {/* Ground shadow + study desk ledge */}
      <ellipse cx="170" cy="236" rx="118" ry="12" fill="#1B2E6B" fillOpacity="0.08" />
      <rect x="44" y="216" width="252" height="14" rx="7" fill="#DBEAFE" stroke="#1B2E6B" strokeWidth="2.8" />
      <rect x="52" y="219" width="236" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.65" />

      {/* Open colorful exam notebook with 2-tone cover */}
      <rect x="66" y="122" width="156" height="94" rx="14" fill="#2563EB" stroke="#1B2E6B" strokeWidth="2.8" />
      <rect x="144" y="122" width="78" height="94" rx="14" fill="#1D4ED8" />
      <rect x="66" y="122" width="156" height="94" rx="14" stroke="#1B2E6B" strokeWidth="2.8" />
      <rect x="74" y="114" width="68" height="94" rx="9" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.6" />
      <rect x="146" y="114" width="68" height="94" rx="9" fill="#FFFDF5" stroke="#1B2E6B" strokeWidth="2.6" />
      {/* Red/orange bookmark tab */}
      <path d="M198 114V136L192 131L186 136V114H198Z" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Mini mind map on left page */}
      <circle cx="108" cy="148" r="11" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.2" />
      <path d="M97 148H86M119 148H130M108 159V172" stroke="#1B2E6B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="84" cy="148" r="5.5" fill="#6D3BE8" />
      <circle cx="132" cy="148" r="5.5" fill="#2563EB" />
      <rect x="88" y="174" width="40" height="8" rx="4" fill="#FACC15" />
      <rect x="84" y="188" width="48" height="6" rx="3" fill="#CBD5E1" />

      {/* Highlighted checklist on right page */}
      <rect x="157" y="142" width="44" height="8" rx="4" fill="#FDE047" />
      <rect x="157" y="157" width="38" height="7" rx="3.5" fill="#CBD5E1" />
      <rect x="157" y="171" width="46" height="8" rx="4" fill="#DDD6FE" />
      <path d="M158 192L164 198L175 186" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="181" y="189" width="22" height="6" rx="3" fill="#CBD5E1" />

      {/* Expressive smiling alarm clock on right */}
      <g transform="translate(212 136)">
        <circle cx="13" cy="12" r="11" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.6" />
        <circle cx="57" cy="12" r="11" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.6" />
        <circle cx="35" cy="42" r="32" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.8" />
        <path d="M35 12A30 30 0 0 1 65 42A30 30 0 0 1 35 72V12Z" fill="#5A2BD0" fillOpacity="0.4" />
        <circle cx="35" cy="42" r="24" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.4" />
        <path d="M35 26V42L46 47" stroke="#1B2E6B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="35" cy="42" r="3.5" fill="#F78C1F" />
        {/* Cute cheerful smile at bottom of clock dial */}
        <path d="M29 53C32 57 38 57 41 53" stroke="#6D3BE8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M16 70L10 80M54 70L60 80" stroke="#1B2E6B" strokeWidth="3.4" strokeLinecap="round" />
      </g>

      {/* Glowing golden lightbulb above notebook */}
      <g transform="translate(116 18)">
        <path d="M34 4V11M10 17L16 22M58 17L52 22M3 39H10M58 39H65" stroke="#F78C1F" strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M34 15C21 15 12 24.5 12 36C12 43.5 16.5 49 22 53V60H46V53C51.5 49 56 43.5 56 36C56 24.5 47 15 34 15Z"
          fill="#FACC15"
          stroke="#1B2E6B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M34 16.5C45 16.5 54 25 54 36C54 43 50 48 45 52V58.5H34V16.5Z" fill="#F59E0B" fillOpacity="0.3" />
        <path d="M22 31C24 25 30 22 35 22" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="24" y="60" width="20" height="9" rx="4.5" fill="#3B82F6" stroke="#1B2E6B" strokeWidth="2.6" />
      </g>

      {/* Two-tone highlighter pen left */}
      <g transform="translate(30 82) rotate(-24)">
        <rect x="0" y="12" width="18" height="50" rx="6" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.6" />
        <rect x="9" y="13" width="8" height="48" rx="4" fill="#EA580C" fillOpacity="0.35" />
        <rect x="0" y="0" width="18" height="15" rx="4.5" fill="#FACC15" stroke="#1B2E6B" strokeWidth="2.6" />
        <path d="M3 62L9 75L15 62H3Z" fill="#FEF08A" stroke="#1B2E6B" strokeWidth="2.4" strokeLinejoin="round" />
      </g>

      <circle cx="268" cy="70" r="5.5" fill="#2563EB" />
      <path d="M286 98L289 106L297 109L289 112L286 120L283 112L275 109L283 106L286 98Z" fill="#F78C1F" />
    </svg>
  )
}

function ClassroomExplainScene() {
  // Q2: "Saat guru atau dosen menjelaskan, kamu paling cepat paham kalau..."
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi suasana kelas dengan papan tulis berisi bagan, gelombang penjelasan suara, dan alat peraga praktik"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      <path
        d="M36 148C24 82 78 28 164 26C246 24 310 72 308 146C306 218 242 256 164 256C88 256 46 208 36 148Z"
        fill="#DBEAFE"
      />
      <circle cx="248" cy="96" r="54" fill="#FEF08A" fillOpacity="0.85" />
      <ellipse cx="170" cy="248" rx="108" ry="11" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Classroom whiteboard with 2-tone navy-blue frame */}
      <rect x="62" y="58" width="216" height="146" rx="18" fill="#2563EB" stroke="#1B2E6B" strokeWidth="3" />
      <rect x="74" y="70" width="192" height="118" rx="11" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.4" />
      <rect x="52" y="198" width="236" height="15" rx="7.5" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.8" />
      <rect x="64" y="201" width="212" height="4" rx="2" fill="#A78BFA" fillOpacity="0.6" />
      <path d="M114 213L98 246M226 213L242 246" stroke="#1B2E6B" strokeWidth="3.4" strokeLinecap="round" />

      {/* Bar chart card + flow diagram on board */}
      <rect x="88" y="86" width="64" height="48" rx="9" fill="#EFF6FF" stroke="#1B2E6B" strokeWidth="2.2" />
      <rect x="98" y="112" width="9" height="16" rx="3.5" fill="#2563EB" />
      <rect x="114" y="102" width="9" height="26" rx="3.5" fill="#F78C1F" />
      <rect x="130" y="95" width="9" height="33" rx="3.5" fill="#6D3BE8" />

      <circle cx="192" cy="106" r="15" fill="#FACC15" stroke="#1B2E6B" strokeWidth="2.2" />
      <path d="M207 106H223" stroke="#1B2E6B" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="223" y="93" width="30" height="26" rx="7" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.2" />
      <rect x="90" y="148" width="102" height="8" rx="4" fill="#CBD5E1" />
      <rect x="90" y="163" width="74" height="8" rx="4" fill="#E2E8F0" />

      {/* Audio wave speech bubble top-left */}
      <g transform="translate(20 26)">
        <rect x="0" y="0" width="80" height="48" rx="15" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.6" />
        <path d="M22 48L15 61L35 48" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.6" strokeLinejoin="round" />
        <rect x="16" y="19" width="5" height="11" rx="2.5" fill="#FFFFFF" />
        <rect x="26" y="13" width="5" height="23" rx="2.5" fill="#FACC15" />
        <rect x="36" y="9" width="5" height="31" rx="2.5" fill="#FFFFFF" />
        <rect x="46" y="15" width="5" height="19" rx="2.5" fill="#FACC15" />
        <rect x="56" y="19" width="5" height="11" rx="2.5" fill="#FFFFFF" />
      </g>

      {/* Bubbling green demo flask bottom-right */}
      <g transform="translate(242 150)">
        <path
          d="M22 6H38V24L54 52C56 56 53 60 48 60H12C7 60 4 56 6 52L22 24V6Z"
          fill="#FFFFFF"
          stroke="#1B2E6B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M15 38H45L52 52C53 55 51 58 48 58H12C9 58 7 55 8 52L15 38Z" fill="#22C55E" />
        <path d="M30 38H45L52 52C53 55 51 58 48 58H30V38Z" fill="#16A34A" fillOpacity="0.45" />
        <rect x="18" y="0" width="24" height="8" rx="4" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.4" />
        <circle cx="24" cy="48" r="3.2" fill="#FFFFFF" />
        <circle cx="36" cy="45" r="2.5" fill="#FEF08A" />
      </g>

      <path d="M294 48L297 56L305 59L297 62L294 70L291 62L283 59L291 56L294 48Z" fill="#F78C1F" />
      <circle cx="42" cy="144" r="5.5" fill="#FACC15" />
    </svg>
  )
}

function NewAppScene() {
  // Q3: "Mau belajar aplikasi baru. Kamu akan..."
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi mencoba aplikasi baru pada layar tablet dengan kursor klik, kartu panduan, dan balon diskusi"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      <path
        d="M38 148C26 80 82 28 166 28C248 28 312 76 306 148C300 220 236 256 160 254C84 252 50 206 38 148Z"
        fill="#EDE9FE"
      />
      <circle cx="106" cy="186" r="58" fill="#FEF08A" fillOpacity="0.9" />
      <ellipse cx="170" cy="236" rx="112" ry="12" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Tablet window with realistic bevel */}
      <rect x="60" y="52" width="220" height="168" rx="22" fill="#1B2E6B" stroke="#1B2E6B" strokeWidth="3" />
      <rect x="70" y="62" width="200" height="148" rx="14" fill="#FFFFFF" />
      <rect x="70" y="62" width="200" height="28" rx="12" fill="#EFF6FF" />
      <circle cx="88" cy="76" r="4.2" fill="#F78C1F" />
      <circle cx="101" cy="76" r="4.2" fill="#FACC15" />
      <circle cx="114" cy="76" r="4.2" fill="#22C55E" />

      {/* App interface cards */}
      <rect x="84" y="102" width="78" height="48" rx="11" fill="#DBEAFE" stroke="#1B2E6B" strokeWidth="2.2" />
      <rect x="95" y="114" width="40" height="7" rx="3.5" fill="#2563EB" />
      <rect x="95" y="128" width="54" height="7" rx="3.5" fill="#60A5FA" />

      <rect x="172" y="102" width="84" height="48" rx="11" fill="#FFF4E6" stroke="#1B2E6B" strokeWidth="2.2" />
      <circle cx="194" cy="126" r="12" fill="#F78C1F" />
      <path d="M191 120.5L200 126L191 131.5V120.5Z" fill="#FFFFFF" />
      <rect x="213" y="118" width="32" height="7" rx="3.5" fill="#1B2E6B" />
      <rect x="213" y="130" width="24" height="6" rx="3" fill="#CBD5E1" />

      {/* Primary interactive pill inside tablet */}
      <rect x="84" y="162" width="112" height="34" rx="17" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.2" />
      <rect x="106" y="175" width="68" height="8" rx="4" fill="#FFFFFF" />
      <rect x="206" y="162" width="50" height="34" rx="11" fill="#FACC15" stroke="#1B2E6B" strokeWidth="2.2" />

      {/* Crisp pointer cursor + click sparks */}
      <g transform="translate(180 174)">
        <path
          d="M4 4L15 44L24 31L39 38L44 30L29 23L40 14L4 4Z"
          fill="#FFFFFF"
          stroke="#1B2E6B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </g>
      <path d="M168 152L161 141M182 148L184 137" stroke="#F78C1F" strokeWidth="3" strokeLinecap="round" />

      {/* Friend chat bubble top-right */}
      <g transform="translate(242 20)">
        <rect x="0" y="0" width="72" height="46" rx="15" fill="#3B82F6" stroke="#1B2E6B" strokeWidth="2.6" />
        <path d="M16 46L10 58L29 46" fill="#3B82F6" stroke="#1B2E6B" strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="23" cy="23" r="4.2" fill="#FFFFFF" />
        <circle cx="36" cy="23" r="4.2" fill="#FACC15" />
        <circle cx="49" cy="23" r="4.2" fill="#FFFFFF" />
      </g>

      {/* Step diagram badge bottom-left */}
      <g transform="translate(22 156)">
        <rect x="0" y="0" width="58" height="58" rx="15" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.6" />
        <circle cx="19" cy="19" r="6.5" fill="#2563EB" />
        <circle cx="39" cy="39" r="6.5" fill="#F78C1F" />
        <path d="M25.5 19H39V32.5" stroke="#1B2E6B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <circle cx="46" cy="72" r="5.5" fill="#FACC15" />
      <circle cx="300" cy="194" r="5.5" fill="#6D3BE8" />
    </svg>
  )
}

function MemoryRecallScene() {
  // Q4: "Yang paling gampang kamu ingat dari sebuah pelajaran adalah..."
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi daya ingat belajar: lampu ide bersinar dikelilingi catatan warna, cerita suara, dan lencana kegiatan"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      <path
        d="M36 146C24 82 80 30 168 28C252 26 312 74 306 148C300 220 236 256 164 256C88 256 48 206 36 146Z"
        fill="#FEF3C7"
      />
      <circle cx="170" cy="142" r="72" fill="#FFFFFF" fillOpacity="0.65" />
      <ellipse cx="170" cy="242" rx="88" ry="10" fill="#1B2E6B" fillOpacity="0.07" />

      <circle
        cx="170"
        cy="142"
        r="88"
        stroke="#1B2E6B"
        strokeWidth="2.2"
        strokeDasharray="6 8"
        strokeOpacity="0.3"
      />

      {/* Central two-tone glowing memory lightbulb */}
      <g transform="translate(120 82)">
        <path
          d="M50 8C27 8 10 25 10 46C10 60 18 71 29 79V92H71V79C82 71 90 60 90 46C90 25 73 8 50 8Z"
          fill="#FACC15"
          stroke="#1B2E6B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M50 10C71 10 88 26 88 46C88 59 80 70 70 78V90H50V10Z" fill="#F59E0B" fillOpacity="0.28" />
        <path d="M27 32C32 23 44 19 52 20" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M50 38L53.8 48.2L64 52L53.8 55.8L50 66L46.2 55.8L36 52L46.2 48.2L50 38Z" fill="#F78C1F" />
        <rect x="31" y="92" width="38" height="13" rx="6" fill="#3B82F6" stroke="#1B2E6B" strokeWidth="2.8" />
        <rect x="37" y="105" width="26" height="10" rx="5" fill="#1B2E6B" />
      </g>

      {/* Orbit card 1 (top-left): Color-coded sticky notes */}
      <g transform="translate(28 42) rotate(-7)">
        <rect x="0" y="0" width="68" height="62" rx="13" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.6" />
        <rect x="10" y="12" width="24" height="18" rx="4.5" fill="#3B82F6" />
        <rect x="38" y="12" width="20" height="18" rx="4.5" fill="#F78C1F" />
        <rect x="10" y="36" width="48" height="7.5" rx="3.75" fill="#FACC15" />
        <rect x="10" y="48" width="32" height="5.5" rx="2.75" fill="#CBD5E1" />
      </g>

      {/* Orbit card 2 (top-right): Teacher voice / story bubble */}
      <g transform="translate(234 40) rotate(6)">
        <rect x="0" y="0" width="72" height="54" rx="15" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.6" />
        <path d="M18 54L12 66L31 54" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M16 27C22 16 29 38 36 27C43 16 50 38 56 27" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      </g>

      {/* Orbit card 3 (bottom-right): Hands-on star badge */}
      <g transform="translate(232 176)">
        <circle cx="31" cy="31" r="29" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.8" />
        <path
          d="M31 14L35.8 23.8L46.6 25.4L38.8 33L40.6 43.8L31 38.7L21.4 43.8L23.2 33L15.4 25.4L26.2 23.8L31 14Z"
          fill="#FEF08A"
          stroke="#1B2E6B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Orbit card 4 (bottom-left): Visual picture frame */}
      <g transform="translate(40 182) rotate(-5)">
        <rect x="0" y="0" width="62" height="52" rx="13" fill="#DBEAFE" stroke="#1B2E6B" strokeWidth="2.6" />
        <circle cx="19" cy="18" r="5.5" fill="#FACC15" />
        <path d="M8 44L23 26L34 37L43 28L54 44H8Z" fill="#2563EB" />
      </g>
    </svg>
  )
}

function MemorizeScene() {
  // Q5: "Saat menghafal, kamu biasanya..."
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi menghafal materi: kartu hafalan warna-warni, mikrofon rekaman suara, dan pola langkah aktif"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      <path
        d="M36 148C24 84 78 30 168 28C252 26 312 78 306 150C300 220 234 256 158 254C84 252 48 206 36 148Z"
        fill="#DBEAFE"
      />
      <circle cx="116" cy="112" r="60" fill="#FEF08A" fillOpacity="0.9" />
      <ellipse cx="170" cy="242" rx="108" ry="11" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Fanned colorful flashcards */}
      <g transform="translate(50 74)">
        <rect x="6" y="18" width="98" height="118" rx="15" transform="rotate(-12 6 18)" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.8" />
        <rect x="18" y="10" width="98" height="118" rx="15" transform="rotate(-4 18 10)" fill="#FACC15" stroke="#1B2E6B" strokeWidth="2.8" />
        <rect x="30" y="8" width="98" height="118" rx="15" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.8" />
        <circle cx="79" cy="18" r="8.5" fill="#2563EB" stroke="#1B2E6B" strokeWidth="2.4" />
        <circle cx="76.5" cy="15.5" r="2.5" fill="#93C5FD" />
        <rect x="46" y="44" width="66" height="10" rx="5" fill="#6D3BE8" />
        <rect x="46" y="64" width="54" height="8" rx="4" fill="#CBD5E1" />
        <rect x="46" y="80" width="62" height="8" rx="4" fill="#CBD5E1" />
        <rect x="46" y="96" width="40" height="8" rx="4" fill="#FDE047" />
      </g>

      {/* Studio voice recorder microphone with two-tone grille */}
      <g transform="translate(212 60)">
        <rect x="18" y="8" width="46" height="76" rx="23" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.8" />
        <path d="M41 9C53 9 63 19 63 31V61C63 73 53 83 41 83V9Z" fill="#5A2BD0" fillOpacity="0.4" />
        <path d="M27 30H55M27 43H55M27 56H55" stroke="#EDE9FE" strokeWidth="3" strokeLinecap="round" />
        <path d="M8 58C8 78 23 94 41 94C59 94 74 78 74 58" stroke="#1B2E6B" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M41 94V118M22 118H60" stroke="#1B2E6B" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M78 28C87 36 87 49 78 58" stroke="#F78C1F" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M89 19C102 32 102 54 89 67" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Rhythmic active motion trail */}
      <path
        d="M74 228C114 214 156 242 200 226C226 218 246 220 268 228"
        stroke="#2563EB"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeDasharray="10 10"
      />
      <circle cx="68" cy="230" r="7.5" fill="#22C55E" stroke="#1B2E6B" strokeWidth="2.4" />
      <circle cx="274" cy="230" r="7.5" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.4" />
    </svg>
  )
}

function GroupProjectScene() {
  // Q6: "Saat kerja kelompok, kamu paling suka bagian..."
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi kerja kelompok: slide infografis, balon diskusi presentasi, dan balok prototipe 3D"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      <path
        d="M38 148C26 84 80 30 168 28C252 26 312 76 306 148C300 220 236 256 162 256C86 256 50 208 38 148Z"
        fill="#FEF3C7"
      />
      <circle cx="236" cy="176" r="58" fill="#DBEAFE" />
      <ellipse cx="170" cy="244" rx="112" ry="10" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Top infographic slide board */}
      <rect x="82" y="38" width="176" height="110" rx="17" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.8" />
      <rect x="98" y="54" width="64" height="38" rx="9" fill="#EFF6FF" stroke="#1B2E6B" strokeWidth="2.2" />
      <circle cx="130" cy="73" r="12" fill="#2563EB" />
      <path d="M130 61V73H142A12 12 0 0 0 130 61Z" fill="#FACC15" />
      <rect x="174" y="57" width="68" height="9" rx="4.5" fill="#1B2E6B" />
      <rect x="174" y="73" width="50" height="7" rx="3.5" fill="#94A3B8" />
      <rect x="98" y="104" width="144" height="28" rx="9" fill="#F4F0FF" />
      <rect x="108" y="114" width="48" height="8" rx="4" fill="#6D3BE8" />
      <rect x="164" y="114" width="66" height="8" rx="4" fill="#F78C1F" />

      {/* Bottom-left overlapping speech bubbles */}
      <g transform="translate(32 152)">
        <rect x="0" y="0" width="98" height="60" rx="16" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.8" />
        <path d="M22 60L14 74L37 60" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.8" strokeLinejoin="round" />
        <rect x="18" y="19" width="58" height="8" rx="4" fill="#FFFFFF" />
        <rect x="18" y="35" width="42" height="8" rx="4" fill="#DDD6FE" />

        <rect x="54" y="34" width="86" height="50" rx="15" fill="#3B82F6" stroke="#1B2E6B" strokeWidth="2.8" />
        <path d="M114 84L122 96L102 84" fill="#3B82F6" stroke="#1B2E6B" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="82" cy="59" r="4.5" fill="#FFFFFF" />
        <circle cx="97" cy="59" r="4.5" fill="#FACC15" />
        <circle cx="112" cy="59" r="4.5" fill="#FFFFFF" />
      </g>

      {/* Bottom-right 3D prototype interlocking blocks with top highlights */}
      <g transform="translate(198 156)">
        <rect x="10" y="38" width="48" height="46" rx="11" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.8" />
        <rect x="58" y="38" width="48" height="46" rx="11" fill="#22C55E" stroke="#1B2E6B" strokeWidth="2.8" />
        <rect x="34" y="0" width="48" height="44" rx="11" fill="#2563EB" stroke="#1B2E6B" strokeWidth="2.8" />
        <rect x="42" y="6" width="32" height="5" rx="2.5" fill="#93C5FD" fillOpacity="0.65" />
        <circle cx="58" cy="24" r="7" fill="#FACC15" />
        <circle cx="34" cy="61" r="6" fill="#FFFFFF" />
        <circle cx="82" cy="61" r="6" fill="#FEF08A" />
      </g>

      <path d="M54 64L57 72L65 75L57 78L54 86L51 78L43 75L51 72L54 64Z" fill="#F78C1F" />
      <circle cx="290" cy="68" r="5.5" fill="#6D3BE8" />
    </svg>
  )
}

function FocusDistractionScene() {
  // Q7: "Hal yang paling mengganggu konsentrasimu adalah..."
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi konsentrasi belajar: target fokus di tengah dengan pengingat meja rapi, suara bising, dan jeda gerak"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      <path
        d="M36 148C24 84 80 30 168 28C252 26 312 76 306 148C300 220 236 256 164 256C88 256 48 206 36 148Z"
        fill="#EDE9FE"
      />
      <circle cx="170" cy="140" r="68" fill="#FEF08A" fillOpacity="0.9" />
      <ellipse cx="170" cy="236" rx="92" ry="10" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Central Focus Target Ring */}
      <circle cx="170" cy="140" r="60" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="3" />
      <circle cx="170" cy="140" r="40" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
      <circle cx="170" cy="140" r="19" fill="#6D3BE8" stroke="#1B2E6B" strokeWidth="2.6" />
      <circle cx="170" cy="140" r="6.5" fill="#FACC15" />

      {/* Top-left: Overlapping tilted messy papers */}
      <g transform="translate(26 42)">
        <rect x="6" y="10" width="56" height="64" rx="11" transform="rotate(-14 6 10)" fill="#DBEAFE" stroke="#1B2E6B" strokeWidth="2.6" />
        <rect x="20" y="6" width="56" height="64" rx="11" transform="rotate(8 20 6)" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.6" />
        <rect x="28" y="24" width="34" height="6.5" rx="3.25" fill="#F78C1F" />
        <rect x="28" y="37" width="26" height="6.5" rx="3.25" fill="#CBD5E1" />
        <rect x="28" y="50" width="32" height="6.5" rx="3.25" fill="#CBD5E1" />
      </g>

      {/* Top-right: Music & chatter noise badge */}
      <g transform="translate(232 38)">
        <circle cx="34" cy="34" r="31" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="2.8" />
        <path d="M28 45V24L45 20V41" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="46" r="5.5" fill="#FEF08A" />
        <circle cx="41" cy="42" r="5.5" fill="#FEF08A" />
      </g>

      {/* Bottom-right: Hourglass timer card */}
      <g transform="translate(232 174)">
        <rect x="0" y="0" width="68" height="60" rx="15" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.8" />
        <path d="M20 14H48M20 48H48" stroke="#1B2E6B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M23 16L34 31L45 16H23Z" fill="#FACC15" stroke="#1B2E6B" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M23 46L34 31L45 46H23Z" fill="#3B82F6" stroke="#1B2E6B" strokeWidth="2.2" strokeLinejoin="round" />
      </g>

      {/* Bottom-left: Calm green check badge */}
      <g transform="translate(42 182)">
        <circle cx="25" cy="25" r="23" fill="#22C55E" stroke="#1B2E6B" strokeWidth="2.6" />
        <path d="M15 25.5L21.5 32L34.5 19" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function NavigationRouteScene() {
  // Q8: "Kalau lupa jalan ke suatu tempat, kamu akan..."
  return (
    <svg
      viewBox="0 0 340 276"
      fill="none"
      role="img"
      aria-label="Ilustrasi mencari arah jalan: peta lipat berwarna dengan pin lokasi, penunjuk arah, dan kompas"
      className="mx-auto h-auto w-full max-w-[310px] select-none"
    >
      <path
        d="M36 148C24 84 80 30 168 28C252 26 312 78 306 150C300 220 236 256 162 256C88 256 48 206 36 148Z"
        fill="#DBEAFE"
      />
      <circle cx="242" cy="106" r="58" fill="#FEF08A" fillOpacity="0.9" />
      <ellipse cx="170" cy="244" rx="112" ry="11" fill="#1B2E6B" fillOpacity="0.08" />

      {/* Tri-fold colorful map */}
      <g transform="translate(52 80)">
        <path d="M0 14L74 0V140L0 154V14Z" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M74 0L152 16V156L74 140V0Z" fill="#F1F5FD" stroke="#1B2E6B" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M152 16L228 2V142L152 156V16Z" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.8" strokeLinejoin="round" />

        <path d="M12 36L58 28V70L12 78V36Z" fill="#BBF7D0" />
        <path d="M166 34L214 26V66L166 74V34Z" fill="#FEF08A" />
        <path d="M86 84L138 94V134L86 124V84Z" fill="#BFDBFE" />

        <path
          d="M26 120C54 104 66 62 108 54C142 48 166 98 196 84"
          stroke="#6D3BE8"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeDasharray="8 8"
        />
        <circle cx="26" cy="120" r="7.5" fill="#2563EB" stroke="#1B2E6B" strokeWidth="2.4" />
      </g>

      {/* Expressive smiling orange location pin */}
      <g transform="translate(222 58)">
        <path
          d="M26 0C11.6 0 0 11.6 0 26C0 43 26 66 26 66C26 66 52 43 52 26C52 11.6 40.4 0 26 0Z"
          fill="#F78C1F"
          stroke="#1B2E6B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="25" r="13" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2.4" />
        <circle cx="22" cy="24" r="2" fill="#1B2E6B" />
        <circle cx="30" cy="24" r="2" fill="#1B2E6B" />
        <path d="M22.5 29C24.5 31.5 27.5 31.5 29.5 29" stroke="#1B2E6B" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Directional signpost top-left */}
      <g transform="translate(42 22)">
        <path d="M30 10V58" stroke="#1B2E6B" strokeWidth="4.2" strokeLinecap="round" />
        <path
          d="M12 12H60L71 23L60 34H12V12Z"
          fill="#2563EB"
          stroke="#1B2E6B"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <rect x="21" y="21" width="32" height="4.5" rx="2.25" fill="#FFFFFF" />
      </g>

      {/* Golden compass bottom-left */}
      <g transform="translate(22 178)">
        <circle cx="29" cy="29" r="25" fill="#FACC15" stroke="#1B2E6B" strokeWidth="2.8" />
        <circle cx="29" cy="29" r="17" fill="#FFFFFF" stroke="#1B2E6B" strokeWidth="2" />
        <polygon points="38,20 31,32 20,38 27,26" fill="#F78C1F" stroke="#1B2E6B" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      <circle cx="298" cy="184" r="5.5" fill="#6D3BE8" />
    </svg>
  )
}

const SLIDE_SCENES = [
  ExamPrepScene,
  ClassroomExplainScene,
  NewAppScene,
  MemoryRecallScene,
  MemorizeScene,
  GroupProjectScene,
  FocusDistractionScene,
  NavigationRouteScene,
]

export default function QuizSlideVisual({ index }) {
  const Scene = SLIDE_SCENES[index] || ExamPrepScene
  return (
    <div key={index} className="animate-enter flex items-center justify-center">
      <Scene />
    </div>
  )
}
