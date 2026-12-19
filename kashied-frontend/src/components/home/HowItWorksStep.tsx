import { motion } from 'framer-motion'
import {
  BellRing,
  ClipboardList,
  Compass,
  LibraryBig,
  School,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'
import type {
  HowItWorksIconKey,
  HowItWorksStep as HowItWorksStepData,
  HowItWorksTint,
} from '@/data/howItWorks'
import { cn } from '@/lib/utils'

const stepIcons: Record<HowItWorksIconKey, LucideIcon> = {
  compass: Compass,
  library: LibraryBig,
  bell: BellRing,
  clipboard: ClipboardList,
  users: Users,
  school: School,
}

const tintStyles: Record<HowItWorksTint, string> = {
  blue: 'bg-tint-blue',
  cyan: 'bg-tint-cyan',
  purple: 'bg-tint-purple',
}

interface HowItWorksStepProps {
  step: HowItWorksStepData
  index: number
  total: number
  inView: boolean
  reduceMotion: boolean
}

function HowItWorksStep({
  step,
  index,
  total,
  inView,
  reduceMotion,
}: HowItWorksStepProps) {
  const Icon = stepIcons[step.icon]
  const reveal = inView || reduceMotion
  const segment = 0.8 / total
  const lineDelay = segment * index

  const lineTransition: CSSProperties = reduceMotion
    ? {}
    : {
        transitionProperty: 'clip-path',
        transitionDuration: `${segment}s`,
        transitionDelay: `${lineDelay}s`,
        transitionTimingFunction: 'ease-out',
      }

  const horizontalLineStyle: CSSProperties = {
    ...lineTransition,
    clipPath: reveal ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
    backgroundImage:
      'repeating-linear-gradient(to right, var(--color-line) 0 6px, transparent 6px 12px)',
  }

  const verticalLineStyle: CSSProperties = {
    ...lineTransition,
    clipPath: reveal ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
    backgroundImage:
      'repeating-linear-gradient(to bottom, var(--color-line) 0 6px, transparent 6px 12px)',
  }

  const isFirst = index === 0
  const isLast = index === total - 1

  const horizontalLineClassName = cn(
    'pointer-events-none absolute top-11 z-0 hidden h-px lg:block',
    isFirst ? 'left-11' : 'left-[-11px]',
    isLast ? 'right-[calc(100%_-_44px)]' : 'right-[-11px]',
  )

  const verticalLineClassName = cn(
    'pointer-events-none absolute left-11 z-0 w-px lg:hidden',
    isFirst ? 'top-11' : 'top-[-11px]',
    isLast ? 'h-[55px]' : 'bottom-[-11px]',
  )

  return (
    <motion.li
      className="relative h-full"
      initial={reveal ? false : { opacity: 0, y: 16 }}
      animate={reveal ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        ease: 'easeOut',
        delay: reduceMotion ? 0 : index * 0.08,
      }}
    >
      <div className="relative h-full min-h-[200px] rounded-[24px] border border-line bg-white p-6">
        <span
          aria-hidden="true"
          className={horizontalLineClassName}
          style={horizontalLineStyle}
        />
        <span
          aria-hidden="true"
          className={verticalLineClassName}
          style={verticalLineStyle}
        />

        <div className="relative flex gap-4 lg:block">
          <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display text-base font-semibold leading-none text-white">
            {step.number}
          </span>

          <div className="min-w-0 flex-1 lg:mt-4">
            <span
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-[14px]',
                tintStyles[step.tint],
              )}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.75}
                className="h-5 w-5 text-ink"
              />
            </span>

            <h3 className="mt-4 font-display text-xl font-semibold leading-[1.2] tracking-[-0.01em] text-ink">
              {step.title}
            </h3>
            <p className="mt-2 min-h-[45px] text-[15px] leading-[1.5] text-slate">
              {step.description}
            </p>
          </div>
        </div>
      </div>
    </motion.li>
  )
}

export default HowItWorksStep
