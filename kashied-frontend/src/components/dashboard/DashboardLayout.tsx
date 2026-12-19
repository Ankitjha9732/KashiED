import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import Sidebar from '@/components/dashboard/Sidebar'
import { cn } from '@/lib/utils'
import { dashboardCopy } from '@/data/dashboard'

interface DashboardLayoutProps {
  contextLabel?: string
  coursesHref: string
  children: ReactNode
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 focus-visible:ring-offset-dash-bg'

function DashboardLayout({ contextLabel, coursesHref, children }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!mobileOpen) return

    const menuButton = menuButtonRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const node = drawerRef.current
    const focusables = () =>
      Array.from(
        node?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null)

    const focusTimer = window.setTimeout(() => focusables()[0]?.focus(), 30)

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileOpen(false)
        return
      }

      if (event.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      menuButton?.focus()
    }
  }, [mobileOpen])

  return (
    <div className="min-h-screen bg-dash-bg font-jakarta text-ink">
      <div className="flex">
        <aside
          aria-label={dashboardCopy.sidebarAria}
          className="sticky top-0 hidden h-screen w-[264px] shrink-0 border-r border-dash-line bg-dash-sidebar lg:block"
        >
          <Sidebar contextLabel={contextLabel} coursesHref={coursesHref} />
        </aside>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-dash-line bg-dash-bg px-4 lg:hidden">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={dashboardCopy.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="dashboard-drawer"
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dash-line bg-white text-ink transition-colors hover:bg-dash-input',
                focusRing,
              )}
            >
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <Link
              to="/"
              aria-label={dashboardCopy.logoAria}
              className={cn('flex items-center gap-2.5 rounded-xl', focusRing)}
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink font-sora text-[17px] font-semibold leading-none text-white"
              >
                K
              </span>
              <span className="font-sora text-[20px] font-semibold leading-none tracking-[-0.02em] text-ink">
                KashiED
              </span>
            </Link>
          </header>

          <a
            href="#dashboard-content"
            className={cn(
              'sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white',
              focusRing,
            )}
          >
            {dashboardCopy.skip}
          </a>

          <main
            id="dashboard-content"
            tabIndex={-1}
            className="mx-auto w-full max-w-[1240px] flex-1 px-4 pb-16 pt-6 focus:outline-none sm:px-6 lg:px-10 lg:pt-7"
          >
            {children}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-[70] lg:hidden"
          >
            <button
              type="button"
              aria-label={dashboardCopy.closeMenu}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-ink/40"
            />
            <motion.div
              id="dashboard-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label={dashboardCopy.navAria}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: '-100%' }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: '-100%' }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
              className="absolute inset-y-0 left-0 h-full w-[264px] max-w-[85vw] border-r border-dash-line bg-dash-sidebar"
            >
              <Sidebar
                contextLabel={contextLabel}
                coursesHref={coursesHref}
                mode="mobile"
                onClose={() => setMobileOpen(false)}
                onNavigate={() => setMobileOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DashboardLayout
