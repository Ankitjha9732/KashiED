import { forwardRef, useId } from 'react'
import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  wobble?: boolean
  corner?: ReactNode
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(function GlassCard(
  { className, children, corner, wobble = true, ...props },
  ref,
) {
  const filterId = `glass-wobble-${useId().replace(/:/g, '')}`

  return (
    <div ref={ref} className={cn('glass-card', className)} {...props}>
      {wobble && (
        <svg
          aria-hidden="true"
          focusable="false"
          className="glass-filter-defs"
        >
          <defs>
            <filter
              id={filterId}
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.018"
                numOctaves={2}
                seed={4}
                result="glass-noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="glass-noise"
                scale={5}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      <span aria-hidden="true" className="glass-spot" />
      <span
        aria-hidden="true"
        className="glass-rim"
        style={wobble ? { filter: `url(#${filterId})` } : undefined}
      />

      {corner}

      <div className="glass-content">{children}</div>
    </div>
  )
})

export default GlassCard
