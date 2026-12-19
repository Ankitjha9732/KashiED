import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import HowItWorksStep from '@/components/home/HowItWorksStep'
import type { HowItWorksTrack } from '@/data/howItWorks'
import { cn } from '@/lib/utils'

interface HowItWorksTrackContentProps {
  track: HowItWorksTrack
  inView: boolean
  reduceMotion: boolean
  decorative?: boolean
  className?: string
}

function HowItWorksTrackContent({
  track,
  inView,
  reduceMotion,
  decorative = false,
  className,
}: HowItWorksTrackContentProps) {
  return (
    <div className={cn('min-w-0', className)}>
      <ol className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {track.steps.map((step, index) => (
          <HowItWorksStep
            key={`${track.id}-${step.number}`}
            step={step}
            index={index}
            total={track.steps.length}
            inView={inView}
            reduceMotion={reduceMotion}
          />
        ))}
      </ol>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-[1.5] text-slate">{track.note}</p>
        {decorative ? (
          <span className="inline-flex h-12 w-full shrink-0 items-center justify-center rounded-xl bg-ink px-5 text-[15px] font-medium text-white sm:w-auto">
            {track.ctaLabel}
          </span>
        ) : (
          <Link
            to={track.ctaTo}
            className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-[3px] focus-visible:ring-offset-white sm:w-auto"
          >
            {track.ctaLabel}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="h-4 w-4 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>
    </div>
  )
}

export default HowItWorksTrackContent
