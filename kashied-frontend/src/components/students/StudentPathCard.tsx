import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import StudentIllustration from '@/components/students/StudentIllustration'
import GlassCard from '@/components/ui/GlassCard'
import type { StudentPath } from '@/data/studentHub'
import { cn } from '@/lib/utils'

interface StudentPathCardProps {
  path: StudentPath
}

function StudentPathCard({ path }: StudentPathCardProps) {
  const reduceMotion = useReducedMotion()
  const cardRef = useRef<HTMLDivElement>(null)
  const frame = useRef<number | null>(null)
  const [spotlight, setSpotlight] = useState(false)

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  function handlePointerEnter(event: ReactPointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    setSpotlight(true)
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLAnchorElement>) {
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

  return (
    <Link
      to={path.href}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className="student-path-link group block h-full rounded-[36px] focus-visible:outline-none"
    >
      <GlassCard
        ref={cardRef}
        className={cn('glass-option', spotlight && 'is-hovering')}
      >
        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-4">
            <p className="glass-tile-label min-w-0">{path.meta}</p>
            <span aria-hidden="true" className="glass-tile student-arrow">
              <ArrowUpRight strokeWidth={1.75} />
            </span>
          </div>

          <h2 className="mt-5 font-display text-[clamp(28px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--glass-ink)]">
            {path.title}
          </h2>
          <p className="mt-3 max-w-md text-base leading-[1.55] text-[var(--glass-slate)]">
            {path.description}
          </p>

          <div className="mt-auto pt-7">
            <div className="glass-tile student-illustration-tile">
              <StudentIllustration
                name={path.illustration}
                label={path.illustrationLabel}
              />
            </div>

            {path.tags.length > 0 && (
              <ul
                aria-label={`${path.title} tags`}
                className="mt-4 hidden flex-wrap gap-2 lg:flex"
              >
                {path.tags.map((tag) => (
                  <li key={tag} className="glass-pill">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </GlassCard>
    </Link>
  )
}

export default StudentPathCard
