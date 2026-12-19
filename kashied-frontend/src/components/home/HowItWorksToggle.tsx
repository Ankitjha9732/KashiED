import { motion, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import type { KeyboardEvent } from 'react'
import {
  howItWorksCopy,
  howItWorksTracks,
  type HowItWorksTrackId,
} from '@/data/howItWorks'
import { cn } from '@/lib/utils'

interface HowItWorksToggleProps {
  value: HowItWorksTrackId
  onChange: (value: HowItWorksTrackId) => void
}

function HowItWorksToggle({ value, onChange }: HowItWorksToggleProps) {
  const reduceMotion = useReducedMotion() ?? false
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % howItWorksTracks.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex =
        (index - 1 + howItWorksTracks.length) % howItWorksTracks.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = howItWorksTracks.length - 1
    }

    if (nextIndex === null) return

    event.preventDefault()
    onChange(howItWorksTracks[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={howItWorksCopy.tablistLabel}
      className="inline-flex w-full shrink-0 rounded-full bg-tint-blue p-1 sm:w-auto"
    >
      {howItWorksTracks.map((track, index) => {
        const selected = track.id === value

        return (
          <button
            key={track.id}
            ref={(node) => {
              tabRefs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`how-it-works-tab-${track.id}`}
            aria-selected={selected}
            aria-controls="how-it-works-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(track.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              'relative flex-1 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium leading-none transition-colors duration-200 sm:flex-none sm:px-5',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-[3px] focus-visible:ring-offset-white',
              selected ? 'text-ink' : 'text-slate hover:text-ink',
            )}
          >
            {selected ? (
              <motion.span
                aria-hidden="true"
                layoutId="how-it-works-tab-pill"
                className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(16,26,46,0.08)]"
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 34 }
                }
              />
            ) : null}
            <span className="relative z-10">{track.tabLabel}</span>
          </button>
        )
      })}
    </div>
  )
}

export default HowItWorksToggle
