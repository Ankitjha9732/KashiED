import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import CourseCard from '@/components/dashboard/CourseCard'
import CoursePanel from '@/components/dashboard/CoursePanel'
import TopBar from '@/components/dashboard/TopBar'
import WaitlistDialog from '@/components/dashboard/WaitlistDialog'
import { cn } from '@/lib/utils'
import { dashboardCopy } from '@/data/dashboard'
import type { Course } from '@/data/courses'

interface CourseDashboardProps {
  courses: Course[]
  subtitle: string
  filters: string[]
  filterMode: 'level' | 'group'
  filterLabel: string
  selectedCourse?: Course
  curriculumLabel?: string
  onSelectCourse: (course: Course) => void
  onCloseCourse: () => void
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2'

function CourseDashboard({
  courses,
  subtitle,
  filters,
  filterMode,
  filterLabel,
  selectedCourse,
  curriculumLabel,
  onSelectCourse,
  onCloseCourse,
}: CourseDashboardProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return courses.filter((course) => {
      if (filter) {
        const value = filterMode === 'level' ? course.level : course.group
        if (value !== filter) return false
      }
      if (term && !course.title.toLowerCase().includes(term)) return false
      return true
    })
  }, [courses, filter, filterMode, query])

  const hasFilters = query.trim() !== '' || filter !== null

  function clearFilters() {
    setQuery('')
    setFilter(null)
  }

  useEffect(() => {
    if (!selectedCourse) return
    const timer = window.setTimeout(() => {
      panelRef.current?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [selectedCourse, reduceMotion])

  return (
    <>
      <TopBar id="dashboard-course-search" query={query} onQueryChange={setQuery} />

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-sora text-[clamp(28px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            {dashboardCopy.title}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-slate">{subtitle}</p>
        </div>

        <div
          role="group"
          aria-label={filterLabel}
          className="inline-flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-dash-line bg-white p-1"
        >
          {[null, ...filters].map((option) => {
            const selected = filter === option
            return (
              <button
                key={option ?? 'all'}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(option)}
                className={cn(
                  'h-9 shrink-0 rounded-full px-3.5 text-[14px] font-medium transition-colors',
                  selected ? 'bg-ink text-white' : 'text-slate hover:text-ink',
                  focusRing,
                )}
              >
                {option ?? dashboardCopy.all}
              </button>
            )
          })}
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {dashboardCopy.results(visible.length)}
      </p>

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {visible.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              selected={course.id === selectedCourse?.id}
              onSelect={() => onSelectCourse(course)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[24px] border border-dashed border-dash-line bg-white px-6 py-12 text-center">
          <h2 className="font-sora text-[20px] font-semibold tracking-[-0.02em] text-ink">
            {dashboardCopy.emptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-[14px] leading-relaxed text-slate">
            {dashboardCopy.emptyBody}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className={cn(
                'mt-5 inline-flex h-10 items-center rounded-full border border-dash-line px-4 text-[14px] font-medium text-ink transition-colors hover:border-dash-line-strong',
                focusRing,
              )}
            >
              {dashboardCopy.clearFilters}
            </button>
          )}
        </div>
      )}

      <div ref={panelRef} className="scroll-mt-24">
        <AnimatePresence initial={false}>
          {selectedCourse && (
            <CoursePanel
              key="selected-course"
              course={selectedCourse}
              onClose={onCloseCourse}
              onJoin={() => setDialogOpen(true)}
            />
          )}
        </AnimatePresence>
      </div>

      <WaitlistDialog
        open={dialogOpen}
        course={selectedCourse ?? null}
        curriculumLabel={curriculumLabel}
        onClose={() => setDialogOpen(false)}
      />
    </>
  )
}

export default CourseDashboard
