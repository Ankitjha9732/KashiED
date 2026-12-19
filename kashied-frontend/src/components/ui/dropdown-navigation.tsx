import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/data/navItems'

interface DropdownNavigationProps {
  items: NavItem[]
  onNavigate?: () => void
  className?: string
}

const tileTones = [
  'bg-tint-blue text-azure-deep',
  'bg-tint-purple text-purple',
  'bg-tint-cyan text-teal',
]

function isRouteActive(pathname: string, item: NavItem) {
  const matches = item.match ?? [item.href]
  return matches.some(
    (match) => pathname === match || pathname.startsWith(`${match}/`),
  )
}

export function DropdownNavigation({
  items,
  onNavigate,
  className,
}: DropdownNavigationProps) {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const panelRefs = useRef<Array<HTMLDivElement | null>>([])

  function handleNavigate() {
    setOpenIndex(null)
    onNavigate?.()
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node
      const insideTrigger = triggerRefs.current.some((node) => node?.contains(target))
      const insidePanel = panelRefs.current.some((node) => node?.contains(target))
      if (!insideTrigger && !insidePanel) setOpenIndex(null)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  function closeAndFocus(index: number) {
    setOpenIndex(null)
    triggerRefs.current[index]?.focus()
  }

  function handleTriggerKeyDown(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      setOpenIndex(null)
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpenIndex(index)
      requestAnimationFrame(() => {
        panelRefs.current[index]?.querySelector<HTMLAnchorElement>('a')?.focus()
      })
    }
  }

  return (
    <ul className={cn('flex items-center gap-6', className)}>
      {items.map((item, index) => {
        const active = isRouteActive(pathname, item)
        const isOpen = openIndex === index

        const underline = (
          <span
            aria-hidden="true"
            className={cn(
              'absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-azure transition-transform duration-200 ease-out',
              active
                ? 'scale-x-100'
                : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100',
              isOpen && 'scale-x-100',
            )}
          />
        )

        const linkTone = cn(
          'text-sm font-medium transition-colors duration-150',
          active ? 'text-ink' : 'text-slate group-hover:text-ink',
        )

        if (!item.groups) {
          return (
            <li key={item.href} className="relative">
              <Link
                to={item.href}
                onClick={handleNavigate}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative inline-flex items-center py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4',
                  linkTone,
                )}
              >
                {item.label}
                {underline}
              </Link>
            </li>
          )
        }

        return (
          <li
            key={item.label}
            className="relative"
            onMouseEnter={() => setOpenIndex(index)}
            onMouseLeave={() =>
              setOpenIndex((current) => (current === index ? null : current))
            }
            onBlur={(event) => {
              const next = event.relatedTarget as Node | null
              if (!event.currentTarget.contains(next)) {
                setOpenIndex((current) => (current === index ? null : current))
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && isOpen) {
                event.stopPropagation()
                closeAndFocus(index)
              }
            }}
          >
            <button
              ref={(node) => {
                triggerRefs.current[index] = node
              }}
              type="button"
              aria-expanded={isOpen}
              aria-haspopup="true"
              aria-controls={`nav-panel-${index}`}
              onClick={() =>
                setOpenIndex((current) => (current === index ? null : index))
              }
              onKeyDown={(event) => handleTriggerKeyDown(event, index)}
              className={cn(
                'group relative inline-flex items-center gap-1 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4',
                linkTone,
              )}
            >
              {item.label}
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.75}
                className={cn(
                  'h-3.5 w-3.5 text-slate transition-transform duration-200',
                  isOpen && 'rotate-180',
                )}
              />
              {underline}
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  id={`nav-panel-${index}`}
                  ref={(node) => {
                    panelRefs.current[index] = node
                  }}
                  initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
                  className="absolute left-0 top-full z-50 pt-3"
                >
                  <div className="w-max max-w-[min(92vw,44rem)] rounded-2xl border border-line bg-card p-3 shadow-xl shadow-navy/10">
                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                      {item.groups.map((group, groupIndex) => (
                        <div key={group.title} className="min-w-56">
                          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                            {group.title}
                          </p>
                          <ul className="space-y-0.5">
                            {group.items.map((subItem, subIndex) => {
                              const Icon = subItem.icon
                              return (
                                <li key={`${subItem.label}-${subItem.href}`}>
                                  <Link
                                    to={subItem.href}
                                    onClick={handleNavigate}
                                    className="group/item flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                  >
                                    <span
                                      className={cn(
                                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                                        tileTones[(subIndex + groupIndex) % tileTones.length],
                                      )}
                                    >
                                      <Icon
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        strokeWidth={1.75}
                                      />
                                    </span>
                                    <span className="flex flex-col">
                                      <span className="text-sm font-medium text-ink">
                                        {subItem.label}
                                      </span>
                                      <span className="text-xs leading-snug text-slate">
                                        {subItem.description}
                                      </span>
                                    </span>
                                  </Link>
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

export default DropdownNavigation
