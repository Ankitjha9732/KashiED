import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { languageCopy } from '@/data/home'
import { cn } from '@/lib/utils'

interface LanguageMenuProps {
  className?: string
  align?: 'left' | 'right'
  side?: 'top' | 'bottom'
}

function LanguageMenu({
  className,
  align = 'right',
  side = 'bottom',
}: LanguageMenuProps) {
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const firstItemRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  function openAndFocusFirst() {
    setOpen(true)
    requestAnimationFrame(() => firstItemRef.current?.focus())
  }

  return (
    <div
      ref={wrapRef}
      className={cn('relative', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation()
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null
        if (open && !event.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${languageCopy.label}: English`}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            openAndFocusFirst()
          }
        }}
        className="flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-ink transition-colors hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
      >
        <Globe aria-hidden="true" className="h-4 w-4 text-slate" strokeWidth={1.75} />
        <span>{languageCopy.current}</span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className={cn(
            'h-3.5 w-3.5 text-slate transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={languageCopy.menuLabel}
            initial={reduceMotion ? false : { opacity: 0, y: side === 'top' ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: side === 'top' ? 6 : -6, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: 'easeOut' }}
            className={cn(
              'absolute z-50 w-48 rounded-2xl border border-line bg-card p-1.5 shadow-xl shadow-navy/10',
              align === 'right' ? 'right-0' : 'left-0',
              side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
            )}
          >
            <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
              {languageCopy.label}
            </p>

            {languageCopy.options.map((option) =>
              option.state === 'selected' ? (
                <button
                  key={option.id}
                  ref={firstItemRef}
                  type="button"
                  role="menuitemradio"
                  aria-checked="true"
                  onClick={() => {
                    setOpen(false)
                    buttonRef.current?.focus()
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl bg-tint-cyan px-2.5 py-2 text-left text-sm font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                >
                  <span>{option.label}</span>
                  <Check aria-hidden="true" className="h-4 w-4 text-teal" strokeWidth={2} />
                </button>
              ) : (
                <button
                  key={option.id}
                  type="button"
                  role="menuitem"
                  aria-disabled="true"
                  disabled
                  className="mt-0.5 flex w-full cursor-not-allowed items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left text-sm text-slate opacity-70"
                >
                  <span>{option.label}</span>
                  {option.trailing && (
                    <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-slate">
                      {option.trailing}
                    </span>
                  )}
                </button>
              ),
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LanguageMenu
