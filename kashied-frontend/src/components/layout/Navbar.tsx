import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import LanguageMenu from '@/components/layout/LanguageMenu'
import Logo from '@/components/layout/Logo'
import { DropdownNavigation } from '@/components/ui/dropdown-navigation'
import { languageCopy, navigationCopy } from '@/data/home'
import { navItems } from '@/data/navItems'
import { cn } from '@/lib/utils'

const tileTones = [
  'bg-tint-blue text-azure-deep',
  'bg-tint-purple text-purple',
  'bg-tint-cyan text-teal',
]

const getStartedClasses =
  'group inline-flex h-10 items-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-medium text-white transition-colors hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2'

function GetStartedButton({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/features" onClick={onClick} className={getStartedClasses}>
      {navigationCopy.getStarted}
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.75}
        className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      />
    </Link>
  )
}

function Navbar() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const headerRef = useRef<HTMLElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const container = headerRef.current
    if (!container) return

    function getFocusable() {
      return Array.from(
        container!.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)
    }

    const frame = requestAnimationFrame(() => {
      sheetRef.current?.querySelector<HTMLElement>('a[href], button')?.focus()
    })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        menuButtonRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || !container!.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (!container!.contains(event.target as Node)) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 border-b bg-card transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200',
        scrolled
          ? 'border-line bg-card/85 shadow-sm shadow-navy/5 backdrop-blur-xl'
          : 'border-transparent',
      )}
    >
      <nav
        aria-label={navigationCopy.primaryLabel}
        className="relative mx-auto flex h-16 w-full max-w-7xl items-center gap-5 px-6 lg:h-20 lg:gap-9 lg:px-10"
      >
        <Logo onClick={() => setMenuOpen(false)} />

        <div className="hidden min-w-0 items-center lg:flex">
          <DropdownNavigation key={pathname} items={navItems} />
        </div>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <LanguageMenu className="hidden lg:block" />
          <GetStartedButton onClick={() => setMenuOpen(false)} />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? navigationCopy.closeMenu : navigationCopy.openMenu}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            ref={sheetRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={navigationCopy.mobileLabel}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full z-50 overflow-hidden rounded-b-2xl border-b border-line bg-card shadow-lg shadow-navy/10 lg:hidden"
          >
            <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto px-4 pb-6 pt-3 sm:px-6">
              <ul className="space-y-4">
                {navItems.map((item) =>
                  item.groups ? (
                    <li key={item.label}>
                      <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                        {item.label}
                      </p>
                      <div className="mt-2 space-y-3">
                        {item.groups.map((group, groupIndex) => (
                          <div key={group.title}>
                            <p className="px-2 text-sm font-medium text-ink">
                              {group.title}
                            </p>
                            <ul className="mt-1 space-y-0.5">
                              {group.items.map((subItem, subIndex) => {
                                const Icon = subItem.icon
                                return (
                                  <li key={`${group.title}-${subItem.href}-${subItem.label}`}>
                                    <Link
                                      to={subItem.href}
                                      onClick={closeMenu}
                                      className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                    >
                                      <span
                                        className={cn(
                                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                                          tileTones[
                                            (subIndex + groupIndex) % tileTones.length
                                          ],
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
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        onClick={closeMenu}
                        className="block rounded-xl px-2 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-line px-2 pt-4">
                <span className="text-sm font-medium text-slate">
                  {languageCopy.label}
                </span>
                <LanguageMenu side="top" align="right" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
