import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { dashboardCopy } from '@/data/dashboard'
import type { Course } from '@/data/courses'

interface CourseCardProps {
  course: Course
  selected: boolean
  onSelect: () => void
}

function CourseCard({ course, selected, onSelect }: CourseCardProps) {
  const Icon = course.icon
  const subtitle = course.level ? `${course.group} · ${course.level}` : course.group

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-4 rounded-[24px] bg-white p-5 shadow-dash-card transition-[transform,border-color] duration-200 ease-out motion-safe:hover:-translate-y-0.5 sm:flex-row sm:gap-5',
        selected
          ? 'border-[1.5px] border-ink'
          : 'border border-dash-line hover:border-dash-line-strong',
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={dashboardCopy.viewCourseLabel(course.title)}
        aria-expanded={selected}
        aria-controls="course-panel"
        className="absolute inset-0 z-10 rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2"
      />

      <div className="pointer-events-none relative flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:gap-5">
        <span
          aria-hidden="true"
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[20px] bg-ink text-white"
        >
          <Icon className="h-10 w-10" strokeWidth={1.75} />
        </span>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-sora text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {course.title}
          </h3>
          <p className="mt-1 text-[14px] leading-relaxed text-slate">{subtitle}</p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 pt-5">
            <span className="inline-flex h-8 items-center rounded-full border border-dash-line px-3 text-[12px] font-medium text-slate">
              {dashboardCopy.comingSoon}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-white"
            >
              {dashboardCopy.viewCourse}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default CourseCard
