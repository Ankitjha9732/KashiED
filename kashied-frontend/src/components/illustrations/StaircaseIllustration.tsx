const navy = 'var(--color-navy)'
const cyan = 'var(--color-cyan)'
const white = 'var(--color-card)'

interface StaircaseIllustrationProps {
  label: string
  className?: string
}

function StaircaseIllustration({ label, className }: StaircaseIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={label}
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <g
        fill="none"
        stroke={navy}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M48 26 H104 Q112 26 112 34 V54 Q112 62 104 62 H72 L58 74 V62 H48 Q36 62 36 54 V34 Q36 26 48 26 Z" />
      </g>
      <g fill={navy}>
        <circle cx="60" cy="45" r="3" />
        <circle cx="74" cy="45" r="3" />
        <circle cx="88" cy="45" r="3" />
      </g>

      <g className="transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1">
        <path
          d="M202 22 V90"
          fill="none"
          stroke={navy}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M202 26 H240 L230 37 L240 48 H202 Z"
          fill={cyan}
          stroke={cyan}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>

      <path
        d="M58 174 V142 H124 V110 H190 V78 H256 V174 Z"
        fill={navy}
        stroke={navy}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M164 73 L170 94"
          stroke={navy}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M169 94 L156 107"
          stroke={navy}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M169 94 L182 95 L198 80"
          stroke={navy}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M166 79 Q182 76 196 63"
          stroke={navy}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
      <circle cx="160" cy="60" r="11" fill={white} stroke={navy} strokeWidth="2.5" />
    </svg>
  )
}

export default StaircaseIllustration
