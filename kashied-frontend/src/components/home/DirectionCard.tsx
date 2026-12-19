import { useId, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { Direction, DirectionTone } from '@/data/directions'

const toneStyles: Record<
  DirectionTone,
  { card: string; label: string; fallback: string }
> = {
  blue: {
    card: 'bg-tint-blue',
    label: 'text-azure-deep',
    fallback: 'bg-gradient-to-br from-tint-blue via-tint-cyan to-tint-blue',
  },
  purple: {
    card: 'bg-tint-purple',
    label: 'text-purple',
    fallback: 'bg-gradient-to-br from-tint-purple via-tint-blue to-tint-purple',
  },
  cyan: {
    card: 'bg-tint-cyan',
    label: 'text-teal',
    fallback: 'bg-gradient-to-br from-tint-cyan via-tint-blue to-tint-cyan',
  },
}

const cutPaths = {
  'top-right':
    'M0.14,0 H0.78 L1,0.24 V0.86 Q1,1 0.86,1 H0.14 Q0,1 0,0.86 V0.14 Q0,0 0.14,0 Z',
  'bottom-right':
    'M0.14,0 H0.86 Q1,0 1,0.14 V0.72 L0.74,1 H0.14 Q0,1 0,0.86 V0.14 Q0,0 0.14,0 Z',
} as const

interface DirectionCardProps {
  direction: Direction
  className?: string
}

function DirectionCard({ direction, className }: DirectionCardProps) {
  const clipId = `direction-cut-${useId().replace(/:/g, '')}`
  const [imageFailed, setImageFailed] = useState(false)
  const tone = toneStyles[direction.tone]
  const arrowFirst = direction.arrowPosition === 'top-left'

  const photoPosition =
    direction.cutCorner === 'top-right'
      ? 'absolute -right-3 -top-3 z-0 h-32 w-32 sm:-right-5 sm:-top-5 sm:h-44 sm:w-44'
      : 'absolute -bottom-3 -right-3 z-0 h-32 w-32 sm:-bottom-5 sm:-right-5 sm:h-44 sm:w-44'

  const arrow = (
    <span
      aria-hidden="true"
      className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-card text-ink shadow-sm transition-colors duration-300 group-hover:bg-ink group-hover:text-white"
    >
      <ArrowUpRight className="h-5 w-5" />
    </span>
  )

  const content = (
    <div
      className={cn(
        'relative z-10',
        !arrowFirst && 'max-w-[62%] sm:max-w-[55%]',
      )}
    >
      <p
        className={cn(
          'text-[11px] font-semibold uppercase tracking-[0.18em]',
          tone.label,
        )}
      >
        {direction.label}
      </p>
      <span className="mt-2 inline-flex items-center rounded-full border border-ink/80 px-3 py-1 text-[11px] font-medium leading-none text-ink">
        {direction.tag}
      </span>
      <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-ink">
        {direction.title}
      </h3>
      <p className="mt-1.5 text-sm leading-snug text-slate">
        {direction.subtitle}
      </p>
    </div>
  )

  return (
    <Link
      to={direction.href}
      data-direction-card
      className={cn(
        'group relative flex h-[280px] w-[min(420px,85vw)] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] p-6 transition-[transform,box-shadow] duration-300 ease-out hover:shadow-xl hover:shadow-navy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-safe:hover:-translate-y-1',
        tone.card,
        className,
      )}
    >
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={cutPaths[direction.cutCorner]} />
          </clipPath>
        </defs>
      </svg>

      <div className={photoPosition} style={{ clipPath: `url(#${clipId})` }}>
        {imageFailed ? (
          <div
            role="img"
            aria-label={direction.imageAlt}
            className={cn('h-full w-full', tone.fallback)}
          />
        ) : (
          <img
            src={direction.image}
            alt={direction.imageAlt}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          />
        )}
      </div>

      {arrowFirst ? (
        <>
          {arrow}
          <div className="mt-auto">{content}</div>
        </>
      ) : (
        <>
          {content}
          <div className="mt-auto">{arrow}</div>
        </>
      )}
    </Link>
  )
}

export default DirectionCard
