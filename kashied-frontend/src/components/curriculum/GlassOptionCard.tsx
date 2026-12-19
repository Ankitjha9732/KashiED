import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Box, Check, Orbit } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react'
import Button from '@/components/ui/Button'
import GlassCard from '@/components/ui/GlassCard'
import { cn } from '@/lib/utils'
import type { CurriculumIcon, OptionFact } from '@/data/curricula'

interface GlassOptionCardProps {
  id: string
  name: string
  icon: CurriculumIcon
  meta: string
  fullName: string
  description: string
  facts: OptionFact[]
  chips: string[]
  selected: boolean
  dimmed?: boolean
  tabIndex: number
  onSelect: () => void
  actionLabel: string
  actionTo?: string
  onAction?: () => void
}

function GlassOptionCard({
  id,
  name,
  icon,
  meta,
  fullName,
  description,
  facts,
  chips,
  selected,
  dimmed = false,
  tabIndex,
  onSelect,
  actionLabel,
  actionTo,
  onAction,
}: GlassOptionCardProps) {
  const reduceMotion = useReducedMotion()
  const cardRef = useRef<HTMLDivElement>(null)
  const frame = useRef<number | null>(null)
  const [spotlight, setSpotlight] = useState(false)
  const Icon = icon === 'orbit' ? Orbit : Box

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    setSpotlight(true)
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const card = cardRef.current
    if (!card) return

    const { clientX, clientY } = event
    if (frame.current !== null) return

    frame.current = requestAnimationFrame(() => {
      frame.current = null
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${clientX - rect.left}px`)
      card.style.setProperty('--my', `${clientY - rect.top}px`)
    })
  }

  function handlePointerLeave() {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current)
      frame.current = null
    }
    setSpotlight(false)
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return

    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      onSelect()
      return
    }

    const arrows = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End']
    if (!arrows.includes(event.key)) return
    event.preventDefault()

    const group = event.currentTarget.closest('[role="radiogroup"]')
    const radios = Array.from(
      group?.querySelectorAll<HTMLElement>('[role="radio"]') ?? [],
    )
    const index = radios.indexOf(event.currentTarget)
    if (index === -1 || radios.length === 0) return

    let next = index
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = radios.length - 1
    else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % radios.length
    } else {
      next = (index - 1 + radios.length) % radios.length
    }

    const nextRadio = radios[next]
    nextRadio?.focus()
    nextRadio?.click()
  }

  return (
    <GlassCard
      ref={cardRef}
      role="radio"
      aria-checked={selected}
      aria-labelledby={`${id}-title`}
      tabIndex={tabIndex}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={cn(
        'glass-option',
        selected && 'is-selected',
        spotlight && 'is-hovering',
        dimmed && 'is-dimmed',
      )}
      corner={
        <AnimatePresence>
          {selected && (
            <motion.span
              key="check"
              aria-hidden="true"
              className="glass-check"
              initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 500, damping: 26, mass: 0.7 }
              }
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      }
    >
      <div className="flex items-center justify-between gap-4">
        <span aria-hidden="true" className="glass-tile glass-icon-tile">
          <Icon className="h-[26px] w-[26px]" strokeWidth={1.5} />
        </span>
        <span className="glass-meta pr-8 text-right">{meta}</span>
      </div>

      <h3 id={`${id}-title`} className="glass-title mt-4">
        {name}
      </h3>
      <p className="glass-subtitle mt-2">{fullName}</p>
      <p className="glass-desc mt-3">{description}</p>

      <dl className="mt-4 grid grid-cols-2 gap-3">
        {facts.map((fact) => (
          <div key={fact.label} className="glass-tile">
            <dt className="glass-tile-label">{fact.label}</dt>
            <dd className="glass-tile-value">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-4 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip} className="glass-pill">
            {chip}
          </li>
        ))}
      </ul>

      <AnimatePresence initial={false}>
        {selected && (
          <motion.div
            key="action"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mt-auto overflow-hidden"
          >
            <div className="pt-4" onClick={(event) => event.stopPropagation()}>
              <Button
                to={actionTo}
                variant="ink"
                size="lg"
                onClick={onAction}
                className="glass-enter group/enter h-12 w-full rounded-2xl bg-[#111827] px-6 text-base hover:bg-[#111827] hover:brightness-110 focus-visible:ring-0 focus-visible:ring-offset-0"
              >
                {actionLabel}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover/enter:translate-x-1"
                  strokeWidth={1.75}
                />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}

export default GlassOptionCard
