import { ArrowLeft, BookOpen, House, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { dashboardCopy } from '@/data/dashboard'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 focus-visible:ring-offset-dash-sidebar'

interface SidebarProps {
  contextLabel?: string
  coursesHref: string
  mode?: 'desktop' | 'mobile'
  onClose?: () => void
  onNavigate?: () => void
}

function Sidebar({
  contextLabel,
  coursesHref,
  mode = 'desktop',
  onClose,
  onNavigate,
}: SidebarProps) {
  return (
    <div className="flex h-full min-h-0 flex-col px-5 py-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={onNavigate}
          aria-label={dashboardCopy.logoAria}
          className={cn(
            'flex items-center gap-2.5 rounded-xl',
            focusRing,
          )}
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

        {mode === 'mobile' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={dashboardCopy.closeMenu}
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate transition-colors hover:bg-white hover:text-ink',
              focusRing,
            )}
          >
            <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {contextLabel && (
        <div className="mt-5 flex items-center justify-between gap-3 px-1">
          <span className="text-[15px] font-medium text-ink">{contextLabel}</span>
          <Link
            to="/curriculum"
            onClick={onNavigate}
            className={cn(
              'rounded-md text-[13px] font-medium text-slate transition-colors hover:text-ink',
              focusRing,
            )}
          >
            {dashboardCopy.switchLabel}
          </Link>
        </div>
      )}

      <nav aria-label={dashboardCopy.navAria} className="mt-8">
        <ul className="space-y-2">
          <li>
            <Link
              to={coursesHref}
              onClick={onNavigate}
              aria-current="page"
              className={cn(
                'flex h-11 items-center gap-3 rounded-full bg-ink px-4 text-[15px] font-medium text-white transition-colors hover:bg-ink/90',
                focusRing,
              )}
            >
              <BookOpen aria-hidden="true" className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              {dashboardCopy.courses}
            </Link>
          </li>
          <li>
            <Link
              to="/"
              onClick={onNavigate}
              className={cn(
                'flex h-11 items-center gap-3 rounded-full px-4 text-[15px] font-medium text-slate transition-colors hover:bg-white hover:text-ink',
                focusRing,
              )}
            >
              <House aria-hidden="true" className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              {dashboardCopy.home}
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mt-auto pt-10">
        <Link
          to="/"
          onClick={onNavigate}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-1 py-1 text-[14px] font-medium text-slate transition-colors hover:text-ink',
            focusRing,
          )}
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          {dashboardCopy.backToSite}
        </Link>
      </div>
    </div>
  )
}

export default Sidebar
