import { Search } from 'lucide-react'
import { dashboardCopy } from '@/data/dashboard'

interface TopBarProps {
  id: string
  query: string
  onQueryChange: (value: string) => void
}

function TopBar({ id, query, onQueryChange }: TopBarProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative min-w-0 flex-1 sm:max-w-[560px]">
        <label htmlFor={id} className="sr-only">
          {dashboardCopy.searchLabel}
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate"
          strokeWidth={1.75}
        />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={dashboardCopy.searchPlaceholder}
          autoComplete="off"
          className="h-12 w-full rounded-full border border-transparent bg-dash-input pl-11 pr-4 text-[15px] text-ink transition-colors placeholder:text-dash-muted focus:border-dash-line-strong focus:bg-white focus:outline-none focus:ring-2 focus:ring-azure"
        />
      </div>

      <span className="ml-auto inline-flex shrink-0 items-center rounded-full border border-dash-line px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
        {dashboardCopy.preview}
      </span>
    </div>
  )
}

export default TopBar
