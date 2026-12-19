import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronDown, CirclePlay, Info } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import CourseCard from '@/components/dashboard/CourseCard'
import WaitlistDialog from '@/components/dashboard/WaitlistDialog'
import { cn } from '@/lib/utils'
import { courseViewCopy, dashboardCopy } from '@/data/dashboard'
import type { Course, CourseModule } from '@/data/courses'

interface CourseViewProps {
  course: Course
  courses: Course[]
  rootLabel: string
  rootHref: string
  gridHref: string
  curriculumLabel?: string
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-[3px] focus-visible:ring-offset-white'

function Pill({ children }: { children: string }) {
  return (
    <span className="inline-flex h-7 items-center rounded-full border border-dash-line px-3 text-[12px] font-medium text-slate">
      {children}
    </span>
  )
}

function lessonCountLabel(module: CourseModule) {
  const count = module.lessons?.length ?? 0
  return count > 0 ? courseViewCopy.lessonCount(count) : courseViewCopy.lessonsToBeAdded
}

function LessonList({ module }: { module: CourseModule }) {
  if (!module.lessons || module.lessons.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-dash-line px-4 py-10 text-center text-[14px] leading-relaxed text-slate">
        {courseViewCopy.emptyLessons}
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {module.lessons.map((lesson) => (
        <li
          key={lesson}
          className="flex h-14 items-center gap-3 rounded-2xl border border-dash-line px-4"
        >
          <CirclePlay
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-dash-muted"
            strokeWidth={1.75}
          />
          <span className="min-w-0 flex-1 truncate text-[15px] text-ink">{lesson}</span>
          <Pill>{dashboardCopy.comingSoon}</Pill>
        </li>
      ))}
    </ul>
  )
}

function CourseView({
  course,
  courses,
  rootLabel,
  rootHref,
  gridHref,
  curriculumLabel,
}: CourseViewProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [collapsedModuleId, setCollapsedModuleId] = useState<string | null>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()

  const modules = course.modules
  const requestedModule = searchParams.get('module')
  const activeModule = modules.find((module) => module.id === requestedModule) ?? modules[0]
  const activeIndex = Math.max(
    0,
    modules.findIndex((module) => module.id === activeModule.id),
  )
  const openModuleId = collapsedModuleId === activeModule.id ? null : activeModule.id

  useEffect(() => {
    document.title = `${course.title} · KashiED`
  }, [course.title])

  function selectModule(id: string) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.set('module', id)
        return next
      },
      { replace: true },
    )
  }

  function handleTabKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) || modules.length === 0) return
    event.preventDefault()

    let next = activeIndex
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = modules.length - 1
    else if (event.key === 'ArrowDown') next = (next + 1) % modules.length
    else next = (next - 1 + modules.length) % modules.length

    selectModule(modules[next].id)
    tabRefs.current[next]?.focus()
  }

  const Icon = course.icon
  const moreCourses = courses.filter((item) => item.id !== course.id).slice(0, 3)

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      <nav aria-label={courseViewCopy.breadcrumbLabel} className="flex flex-col gap-1.5">
        <Link
          to={gridHref}
          className={cn(
            'group inline-flex w-fit items-center gap-1.5 rounded-md text-[14px] font-medium text-slate transition-colors hover:text-ink',
            focusRing,
          )}
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
            strokeWidth={1.75}
          />
          {courseViewCopy.back}
        </Link>

        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-slate">
          <li>
            <Link to={rootHref} className={cn('rounded-md hover:text-ink', focusRing)}>
              {rootLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={gridHref} className={cn('rounded-md hover:text-ink', focusRing)}>
              {courseViewCopy.back}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">
            {course.title}
          </li>
        </ol>
      </nav>

      <section className="mt-5 flex flex-col gap-5 rounded-[24px] border border-dash-line bg-white p-6 sm:flex-row sm:items-center">
        <span
          aria-hidden="true"
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[20px] bg-ink text-white"
        >
          <Icon className="h-10 w-10" strokeWidth={1.75} />
        </span>

        <div className="min-w-0 flex-1">
          <h1 className="font-sora text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
            {course.title}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-slate">{course.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Pill>{course.group}</Pill>
            {course.level && <Pill>{course.level}</Pill>}
            <Pill>{dashboardCopy.preview}</Pill>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setDialogOpen(true)}
          className={cn(
            'group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink/90 sm:w-auto',
            focusRing,
          )}
        >
          {dashboardCopy.joinWaitlist}
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </button>
      </section>

      <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-dash-selected px-4 py-3">
        <Info aria-hidden="true" className="mt-px h-4 w-4 shrink-0 text-ink" strokeWidth={1.75} />
        <p className="text-[13.5px] leading-relaxed text-slate">{courseViewCopy.draftNotice}</p>
      </div>

      <section
        aria-labelledby="course-outline-title"
        className="mt-6 overflow-hidden rounded-[24px] border border-dash-line bg-white"
      >
        <div className="grid lg:grid-cols-[minmax(0,1fr)_2fr]">
          <div className="p-4 lg:border-r lg:border-dash-line">
            <div className="flex items-baseline gap-2 px-2">
              <h2
                id="course-outline-title"
                className="font-sora text-[16px] font-semibold tracking-[-0.02em] text-ink"
              >
                {courseViewCopy.outlineTitle}
              </h2>
              <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-slate">
                {courseViewCopy.draftCaption}
              </span>
            </div>

            <div
              role="tablist"
              aria-orientation="vertical"
              aria-labelledby="course-outline-title"
              onKeyDown={handleTabKeyDown}
              className="mt-3 hidden space-y-1 lg:block"
            >
              {modules.map((module, index) => {
                const selected = module.id === activeModule.id
                return (
                  <button
                    key={module.id}
                    ref={(element) => {
                      tabRefs.current[index] = element
                    }}
                    id={`course-tab-${module.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="course-lessons-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectModule(module.id)}
                    className={cn(
                      'relative flex h-16 w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors',
                      selected ? 'bg-dash-selected' : 'hover:bg-dash-hover',
                      focusRing,
                    )}
                  >
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 left-0 top-3 w-[2px] rounded-full bg-ink"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-dash-selected text-[14px] font-medium text-ink"
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium text-ink">
                        {module.title}
                      </span>
                      <span className="mt-0.5 block text-[13px] text-slate">
                        {lessonCountLabel(module)}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-3 space-y-1 lg:hidden">
              {modules.map((module, index) => {
                const open = openModuleId === module.id
                return (
                  <div key={module.id} className="overflow-hidden rounded-2xl">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`course-accordion-${module.id}`}
                      onClick={() => {
                        if (open) {
                          setCollapsedModuleId(module.id)
                        } else {
                          setCollapsedModuleId(null)
                          selectModule(module.id)
                        }
                      }}
                      className={cn(
                        'flex h-16 w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors',
                        open ? 'bg-dash-selected' : 'hover:bg-dash-hover',
                        focusRing,
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-dash-selected text-[14px] font-medium text-ink"
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15px] font-medium text-ink">
                          {module.title}
                        </span>
                        <span className="mt-0.5 block text-[13px] text-slate">
                          {lessonCountLabel(module)}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'h-4 w-4 shrink-0 text-slate transition-transform duration-200',
                          open && 'rotate-180',
                        )}
                        strokeWidth={1.75}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`course-accordion-${module.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.18 }}
                          className="overflow-hidden"
                        >
                          <div className="px-1 pb-2 pt-2">
                            <h3 className="px-2 font-sora text-[16px] font-semibold tracking-[-0.02em] text-ink">
                              {index + 1} · {module.title}
                            </h3>
                            <div className="mt-3">
                              <LessonList module={module} />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>

          <div
            id="course-lessons-panel"
            role="tabpanel"
            aria-labelledby={`course-tab-${activeModule.id}`}
            tabIndex={0}
            className={cn('hidden p-6 lg:block', focusRing)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
              >
                <h3 className="font-sora text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink">
                  <span className="text-slate">{activeIndex + 1}</span>
                  <span aria-hidden="true"> · </span>
                  {activeModule.title}
                </h3>
                <div className="mt-4">
                  <LessonList module={activeModule} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <div className={cn('mt-5 grid gap-5', course.audience && 'md:grid-cols-2')}>
        <section className="rounded-[24px] border border-dash-line bg-white p-6">
          <h2 className="font-sora text-[16px] font-semibold tracking-[-0.02em] text-ink">
            {courseViewCopy.aboutTitle}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-slate">{course.description}</p>
        </section>

        {course.audience && (
          <section className="rounded-[24px] border border-dash-line bg-white p-6">
            <h2 className="font-sora text-[16px] font-semibold tracking-[-0.02em] text-ink">
              {courseViewCopy.audienceTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate">{course.audience}</p>
          </section>
        )}
      </div>

      {moreCourses.length > 0 && (
        <section className="mt-8">
          <h2 className="font-sora text-[18px] font-semibold tracking-[-0.02em] text-ink">
            {courseViewCopy.moreCourses}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreCourses.map((item) => (
              <CourseCard key={item.id} course={item} to={`${gridHref}/${item.id}`} compact />
            ))}
          </div>
        </section>
      )}

      <WaitlistDialog
        open={dialogOpen}
        course={course}
        curriculumLabel={curriculumLabel}
        onClose={() => setDialogOpen(false)}
      />
    </div>
  )
}

export default CourseView
