import { Search, X } from 'lucide-react'
import { skillCategories, upskillCopy } from '@/data/skills'
import type { SkillCategory } from '@/data/skills'

interface CatalogToolbarProps {
  query: string
  category: SkillCategory | null
  onQueryChange: (value: string) => void
  onCategoryChange: (value: SkillCategory | null) => void
}

function CatalogToolbar({
  query,
  category,
  onQueryChange,
  onCategoryChange,
}: CatalogToolbarProps) {
  return (
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full lg:max-w-sm">
        <label htmlFor="catalog-search" className="sr-only">
          {upskillCopy.catalog.searchLabel}
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--glass-slate)]"
          strokeWidth={1.75}
        />
        <input
          id="catalog-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={upskillCopy.catalog.searchPlaceholder}
          autoComplete="off"
          className="upskill-search-input"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label={upskillCopy.catalog.clearSearch}
            className="upskill-search-clear"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label={upskillCopy.catalog.categoryAria}
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={category === null}
          onClick={() => onCategoryChange(null)}
          className="upskill-filter-chip"
        >
          {upskillCopy.catalog.allCategories}
        </button>
        {skillCategories.map((name) => {
          const selected = category === name
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected}
              onClick={() => onCategoryChange(selected ? null : name)}
              className="upskill-filter-chip"
            >
              {name}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CatalogToolbar
