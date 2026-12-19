import type { ReactNode } from 'react'

type Tone = 'cyan' | 'blue' | 'purple' | 'neutral'

const tones: Record<Tone, string> = {
  cyan: 'bg-tint-cyan text-navy',
  blue: 'bg-tint-blue text-navy',
  purple: 'bg-tint-purple text-navy',
  neutral: 'bg-bg text-slate',
}

interface TagProps {
  tone?: Tone
  className?: string
  children: ReactNode
}

function Tag({ tone = 'cyan', className = '', children }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Tag
