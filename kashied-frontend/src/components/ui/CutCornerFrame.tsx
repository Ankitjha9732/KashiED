import { useId } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const cutPaths = {
  'top-right':
    'M0.14,0 H0.78 L1,0.24 V0.86 Q1,1 0.86,1 H0.14 Q0,1 0,0.86 V0.14 Q0,0 0.14,0 Z',
  'bottom-right':
    'M0.14,0 H0.86 Q1,0 1,0.14 V0.72 L0.74,1 H0.14 Q0,1 0,0.86 V0.14 Q0,0 0.14,0 Z',
} as const

interface CutCornerFrameProps {
  children: ReactNode
  corner?: keyof typeof cutPaths
  className?: string
}

function CutCornerFrame({ children, corner = 'top-right', className }: CutCornerFrameProps) {
  const clipId = `cut-corner-${useId().replace(/:/g, '')}`

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ clipPath: `url(#${clipId})` }}
    >
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={cutPaths[corner]} />
          </clipPath>
        </defs>
      </svg>
      {children}
    </div>
  )
}

export default CutCornerFrame
