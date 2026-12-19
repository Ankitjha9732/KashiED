import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { SearchX } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import GlassBackdrop from '@/components/ui/GlassBackdrop'
import GlassCard from '@/components/ui/GlassCard'
import Reveal from '@/components/ui/Reveal'
import CatalogCard from '@/components/upskill/CatalogCard'
import CatalogToolbar from '@/components/upskill/CatalogToolbar'
import { skillCourses, upskillCopy } from '@/data/skills'
import type { SkillCategory } from '@/data/skills'

const categoryQuery: Record<string, SkillCategory> = {
  technology: 'Technology',
  business: 'Business',
  communication: 'Communication',
}

function UpskillCatalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const category = categoryQuery[searchParams.get('cat')?.toLowerCase() ?? ''] ?? null

  function updateParams(next: { q?: string; cat?: SkillCategory | null }) {
    const params = new URLSearchParams(searchParams)
    if (next.q !== undefined) {
      if (next.q) params.set('q', next.q)
      else params.delete('q')
    }
    if (next.cat !== undefined) {
      if (next.cat) params.set('cat', next.cat.toLowerCase())
      else params.delete('cat')
    }
    setSearchParams(params, { replace: true })
  }

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return skillCourses.filter((course) => {
      if (category && course.category !== category) return false
      if (!term) return true
      return (
        course.title.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term)
      )
    })
  }, [query, category])

  const hasFilters = query.trim() !== '' || category !== null
  const filterKey = `${query.trim().toLowerCase()}|${category ?? 'all'}`

  function clearFilters() {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  return (
    <div className="upskill-surface relative isolate overflow-hidden bg-white">
      <GlassBackdrop />

      <section
        aria-labelledby="catalog-heading"
        className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10"
      >
        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--glass-label)]">
          {upskillCopy.catalog.label}
        </p>
        <h1
          id="catalog-heading"
          className="mt-3 max-w-3xl font-display text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.1] tracking-[-0.01em] text-[var(--glass-ink)]"
        >
          {upskillCopy.catalog.heading}
        </h1>
        <p className="mt-4 max-w-[560px] text-[16px] leading-[1.6] text-[var(--glass-slate)]">
          {upskillCopy.catalog.description}
        </p>

        <CatalogToolbar
          query={query}
          category={category}
          onQueryChange={(value) => updateParams({ q: value })}
          onCategoryChange={(value) => updateParams({ cat: value })}
        />

        <p
          role="status"
          aria-live="polite"
          className="mt-8 text-[14px] text-[var(--glass-slate)]"
        >
          {upskillCopy.catalog.results(visible.length)}
        </p>

        <motion.div
          key={filterKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="mt-4"
        >
          {visible.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((course, index) => (
                <li key={course.id} className="h-full">
                  <Reveal delay={index * 0.06} className="h-full">
                    <CatalogCard course={course} />
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <GlassCard wobble={false} className="upskill-card">
              <div className="flex flex-col items-center px-4 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white bg-white/70 text-[var(--glass-slate)]">
                  <SearchX aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h2 className="mt-4 font-display text-[22px] font-semibold tracking-[-0.01em] text-[var(--glass-ink)]">
                  {upskillCopy.catalog.emptyTitle}
                </h2>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-[var(--glass-slate)]">
                  {upskillCopy.catalog.emptyBody}
                </p>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="upskill-pill-button mt-5"
                  >
                    {upskillCopy.catalog.clearFilters}
                  </button>
                )}
              </div>
            </GlassCard>
          )}
        </motion.div>
      </section>
    </div>
  )
}

export default UpskillCatalog
