const navy = 'var(--color-navy)'
const cyan = 'var(--color-cyan)'
const white = 'var(--color-card)'

interface SchoolIllustrationProps {
  label: string
  className?: string
}

const columnCenters = [112, 144, 176, 208]

function SchoolIllustration({ label, className }: SchoolIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={label}
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <g className="transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1">
        <path
          d="M160 24 V58"
          fill="none"
          stroke={white}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M160 24 H194 L185 34 L194 44 H160 Z"
          fill={cyan}
          stroke={cyan}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>

      <path
        d="M84 92 L160 48 L236 92 Z"
        fill={navy}
        stroke={white}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle
        cx="160"
        cy="73"
        r="6.5"
        fill="none"
        stroke={cyan}
        strokeWidth="2.5"
      />
      <path
        d="M98 99 H222"
        fill="none"
        stroke={cyan}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {columnCenters.map((center) => (
        <g key={center}>
          <rect
            x={center - 6}
            y="108"
            width="12"
            height="48"
            rx="4"
            fill="none"
            stroke={white}
            strokeWidth="2.5"
          />
          <path
            d={`M${center - 11} 108 H${center + 11} M${center - 11} 156 H${center + 11}`}
            fill="none"
            stroke={cyan}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      ))}

      <g fill={white}>
        <rect x="96" y="160" width="128" height="5" rx="2.5" />
        <rect x="88" y="167" width="144" height="5" rx="2.5" />
        <rect x="80" y="174" width="160" height="5" rx="2.5" />
      </g>

      <circle cx="232" cy="158" r="21" fill={navy} />
      <circle cx="232" cy="158" r="17" fill={cyan} />
      <path
        d="M225 158 L230 163 L240 151"
        fill="none"
        stroke={navy}
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default SchoolIllustration
