const navy = 'var(--color-navy)'
const azure = 'var(--color-azure)'
const cyan = 'var(--color-cyan)'
const white = 'var(--color-card)'

interface BooksIllustrationProps {
  label: string
  className?: string
}

function BooksIllustration({ label, className }: BooksIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={label}
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill="none" stroke={navy} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(-8 228 68)">
          <circle cx="228" cy="68" r="20" />
          <ellipse cx="228" cy="68" rx="7.5" ry="20" />
          <path d="M218 51 Q228 56 238 51" />
          <path d="M218 85 Q228 80 238 85" />
        </g>
      </g>

      <g className="transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1">
        <path d="M98 38 L132 21 L166 38 L132 55 Z" fill={cyan} />
        <path
          d="M113 47 Q132 57 151 47 V59 Q132 69 113 59 Z"
          fill={navy}
        />
        <path
          d="M160 39 Q169 48 167 58"
          fill="none"
          stroke={navy}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="166" cy="62" r="3" fill={navy} />
      </g>

      <g transform="rotate(-4 160 158)">
        <rect x="62" y="144" width="196" height="28" rx="10" fill={navy} />
        <rect x="78" y="156" width="88" height="4" rx="2" fill={white} />
      </g>

      <g transform="rotate(3 160 132)">
        <rect x="76" y="116" width="176" height="28" rx="10" fill={azure} />
        <rect x="94" y="128" width="72" height="4" rx="2" fill={white} />
      </g>

      <g transform="rotate(-2 160 104)">
        <rect
          x="88"
          y="88"
          width="152"
          height="28"
          rx="10"
          fill={white}
          stroke={navy}
          strokeWidth="2.5"
        />
        <path
          d="M104 102 H158"
          fill="none"
          stroke={navy}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M204 116 V131 L211 126 L218 131 V116 Z" fill={cyan} />
      </g>
    </svg>
  )
}

export default BooksIllustration
