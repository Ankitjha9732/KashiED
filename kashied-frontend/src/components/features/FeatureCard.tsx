import type { ComponentType } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import BooksIllustration from '@/components/illustrations/BooksIllustration'
import SchoolIllustration from '@/components/illustrations/SchoolIllustration'
import StaircaseIllustration from '@/components/illustrations/StaircaseIllustration'
import {
  featureSectionCopy,
  type Feature,
  type FeatureIllustrationKey,
  type FeatureTint,
} from '@/data/features'
import { cn } from '@/lib/utils'

interface FeatureIllustrationProps {
  label: string
  className?: string
}

const illustrations: Record<
  FeatureIllustrationKey,
  ComponentType<FeatureIllustrationProps>
> = {
  books: BooksIllustration,
  staircase: StaircaseIllustration,
  school: SchoolIllustration,
}

interface ToneStyle {
  card: string
  numberPill: string
  arrow: string
  audience: string
  title: string
  description: string
  stat: string
  explore: string
  focus: string
}

const toneStyles: Record<FeatureTint, ToneStyle> = {
  blue: {
    card: 'border-ink/[0.08] bg-tint-blue',
    numberPill: 'border-ink/15 text-ink',
    arrow: 'bg-white text-ink group-hover:bg-ink group-hover:text-white',
    audience: 'text-ink/70',
    title: 'text-ink',
    description: 'text-ink',
    stat: 'bg-white text-ink',
    explore: 'text-ink',
    focus: 'focus-visible:ring-azure focus-visible:ring-offset-[3px] focus-visible:ring-offset-white',
  },
  cyan: {
    card: 'border-ink/[0.08] bg-tint-cyan',
    numberPill: 'border-ink/15 text-ink',
    arrow: 'bg-white text-ink group-hover:bg-ink group-hover:text-white',
    audience: 'text-ink/70',
    title: 'text-ink',
    description: 'text-ink',
    stat: 'bg-white text-ink',
    explore: 'text-ink',
    focus: 'focus-visible:ring-azure focus-visible:ring-offset-[3px] focus-visible:ring-offset-white',
  },
  navy: {
    card: 'border-white/[0.08] bg-navy',
    numberPill: 'border-white/[0.18] text-white',
    arrow: 'bg-cyan text-navy group-hover:bg-white group-hover:text-navy',
    audience: 'text-white/70',
    title: 'text-white',
    description: 'text-white/[0.72]',
    stat: 'bg-white/10 text-white',
    explore: 'text-white',
    focus: 'focus-visible:ring-white focus-visible:ring-inset',
  },
}

interface FeatureCardProps {
  feature: Feature
}

function FeatureCard({ feature }: FeatureCardProps) {
  const tone = toneStyles[feature.tint]
  const Illustration = illustrations[feature.illustration]

  return (
    <Link
      to={feature.href}
      className={cn(
        'group flex h-full flex-col rounded-[28px] border p-6 transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_18px_40px_-16px_rgba(16,26,46,0.22)] motion-safe:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 lg:min-h-[340px]',
        tone.card,
        tone.focus,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span
          className={cn(
            'inline-flex items-center rounded-full border px-[10px] py-1 text-xs font-medium leading-none tracking-[0.08em]',
            tone.numberPill,
          )}
        >
          {feature.number}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300',
            tone.arrow,
          )}
        >
          <ArrowUpRight
            strokeWidth={1.75}
            className="h-4 w-4 transition-transform duration-300 ease-out motion-safe:group-hover:rotate-45"
          />
        </span>
      </div>

      <div className="my-4 flex h-32 w-full items-center justify-center">
        <Illustration
          label={feature.illustrationAlt}
          className="h-32 w-auto"
        />
      </div>

      <p
        className={cn(
          'text-xs font-medium uppercase leading-none tracking-[0.08em]',
          tone.audience,
        )}
      >
        {feature.audience}
      </p>
      <h3
        className={cn(
          'mt-1 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.01em]',
          tone.title,
        )}
      >
        {feature.title}
      </h3>
      <p
        className={cn(
          'mt-2 line-clamp-2 min-h-[45px] text-[15px] leading-[1.5]',
          tone.description,
        )}
      >
        {feature.description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-4 pt-5">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-[3px] text-xs font-medium leading-none',
            tone.stat,
          )}
        >
          {feature.stat}
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 text-sm font-medium leading-none',
            tone.explore,
          )}
        >
          {featureSectionCopy.exploreLabel}
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.75}
            className="h-4 w-4 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  )
}

export default FeatureCard
