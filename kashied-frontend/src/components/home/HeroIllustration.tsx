import { bentoCopy } from '@/data/home'

const navy = 'var(--color-navy)'
const cyan = 'var(--color-cyan)'
const white = 'var(--color-card)'
const tintBlue = 'var(--color-tint-blue)'

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 320 300"
      role="img"
      aria-label={bentoCopy.illustrationAlt}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="xMidYMid meet"
    >
      <g className="motion-safe:animate-accent-float">
        <g
          fill="none"
          stroke={navy}
          strokeWidth="2.4"
          strokeLinecap="round"
          transform="translate(58 76)"
        >
          <circle cx="0" cy="0" r="22" />
          <ellipse cx="0" cy="0" rx="9" ry="22" strokeWidth="2" />
          <path d="M-22 0 H22" stroke={cyan} />
          <path d="M-19 -11 Q0 -6 19 -11" strokeWidth="2" />
          <path d="M-19 11 Q0 6 19 11" strokeWidth="2" />
        </g>
      </g>

      <g
        className="motion-safe:animate-accent-float"
        style={{ animationDelay: '0.6s' }}
      >
        <g transform="rotate(-12 254 68)">
          <rect x="236" y="52" width="36" height="30" rx="5" fill={cyan} />
          <rect x="241" y="57" width="24" height="6" rx="3" fill={white} opacity="0.9" />
          <rect x="241" y="68" width="13" height="4" rx="2" fill={navy} />
          <path d="M261 52 h6 v13 l-3 -3.5 l-3 3.5 z" fill={navy} />
        </g>
      </g>

      <ellipse cx="128" cy="246" rx="50" ry="22" fill={navy} transform="rotate(12 128 246)" />
      <ellipse cx="192" cy="246" rx="50" ry="22" fill={navy} transform="rotate(-12 192 246)" />
      <path
        d="M88 250 Q 120 262 154 252"
        fill="none"
        stroke={cyan}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M166 252 Q 200 262 232 250"
        fill="none"
        stroke={cyan}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <rect x="40" y="258" width="240" height="30" rx="15" fill={navy} />
      <rect x="56" y="271" width="34" height="4" rx="2" fill={cyan} />

      <path
        d="M116 150 C 128 140, 192 140, 204 150 L 212 222 C 214 238, 106 238, 108 222 Z"
        fill={navy}
      />
      <path d="M146 148 L160 172 L174 148 Z" fill={cyan} />
      <path
        d="M148 166 L145 186"
        fill="none"
        stroke={white}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M172 166 L175 186"
        fill="none"
        stroke={white}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <path
        d="M120 162 C 102 184, 100 210, 122 228"
        fill="none"
        stroke={navy}
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M200 162 C 218 184, 220 210, 198 228"
        fill="none"
        stroke={navy}
        strokeWidth="22"
        strokeLinecap="round"
      />

      <circle cx="160" cy="112" r="36" fill={white} />

      <g fill={navy}>
        <circle cx="136" cy="88" r="17" />
        <circle cx="156" cy="80" r="18" />
        <circle cx="177" cy="84" r="17" />
        <circle cx="193" cy="97" r="15" />
        <circle cx="122" cy="106" r="15" />
        <circle cx="119" cy="124" r="13" />
        <circle cx="198" cy="114" r="15" />
        <circle cx="202" cy="131" r="12" />
        <circle cx="140" cy="101" r="10" />
        <circle cx="160" cy="97" r="11" />
        <circle cx="180" cy="101" r="10" />
      </g>

      <g fill="none" stroke={navy} strokeWidth="2.4" strokeLinecap="round">
        <circle cx="147" cy="123" r="10.5" />
        <circle cx="173" cy="123" r="10.5" />
        <path d="M157.5 123 H162.5" />
        <path d="M136.5 121 L128 118" />
        <path d="M183.5 121 L192 118" />
        <path d="M153 136 Q 160 142 167 136" strokeWidth="2.2" />
      </g>
      <g fill={navy}>
        <circle cx="147" cy="124" r="2.2" />
        <circle cx="173" cy="124" r="2.2" />
      </g>

      <rect x="120" y="238" width="80" height="10" rx="5" fill={navy} />
      <rect x="122" y="192" width="76" height="52" rx="9" fill={tintBlue} />
      <g
        fill="none"
        stroke={white}
        strokeWidth="2.2"
        strokeLinecap="round"
        transform="translate(160 218)"
      >
        <circle cx="0" cy="0" r="10" />
        <ellipse cx="0" cy="0" rx="4.5" ry="10" strokeWidth="2" />
        <path d="M-10 0 H10" strokeWidth="2" />
      </g>
      <circle cx="126" cy="228" r="7" fill={white} />
      <circle cx="194" cy="228" r="7" fill={white} />
    </svg>
  )
}

export default HeroIllustration
