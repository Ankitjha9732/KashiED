import type { StudentHubIllustration } from '@/data/studentHub'

interface StudentIllustrationProps {
  name: StudentHubIllustration
  label: string
}

const strokeProps = {
  stroke: '#111827',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const faceFill = 'rgba(255, 255, 255, 0.4)'

function IsometricIllustration({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 260 124"
      role="img"
      aria-label={label}
      focusable="false"
      className="h-full w-full"
    >
      <g {...strokeProps}>
        <path
          d="M124 18 166 42v40l-42 24-42-24V42l42-24Z"
          fill={faceFill}
        />
        <path d="M82 42 124 66l42-24" fill="none" />
        <path d="M124 66v40" fill="none" />

        <path
          d="M52 62 68 71v20l-16 9-16-9V71l16-9Z"
          fill={faceFill}
        />
        <path d="M36 71 52 80l16-9" fill="none" />
        <path d="M52 80v20" fill="none" />

        <path d="M188 92 202 66l14 26h-28Z" fill={faceFill} />
        <path d="M196 84 210 58l14 26" fill="none" />
        <path d="M188 92l8-8" fill="none" />
        <path d="M202 66l8-8" fill="none" />
        <path d="M216 92l8-8" fill="none" />
      </g>
    </svg>
  )
}

function SpeechIllustration({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 260 124"
      role="img"
      aria-label={label}
      focusable="false"
      className="h-full w-full"
    >
      <g {...strokeProps}>
        <path
          d="M58 28h88a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14H96l-20 14V86H58a14 14 0 0 1-14-14V42a14 14 0 0 1 14-14Z"
          fill={faceFill}
        />
        <path d="M72 50h62M72 62h46M72 74h30" fill="none" />
        <path d="M180 88a30 30 0 0 1 34-34" fill="none" />
        <circle cx="190" cy="68" r="2.75" fill={faceFill} />
        <circle cx="204" cy="58" r="2.75" fill={faceFill} />
      </g>
    </svg>
  )
}

function StudentIllustration({ name, label }: StudentIllustrationProps) {
  if (name === 'isometric') {
    return <IsometricIllustration label={label} />
  }

  return <SpeechIllustration label={label} />
}

export default StudentIllustration
