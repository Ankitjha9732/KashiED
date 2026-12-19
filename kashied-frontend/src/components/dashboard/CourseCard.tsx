import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { dashboardCopy } from '@/data/dashboard'
import type { Course } from '@/data/courses'

interface CourseCardProps {
  course: Course
  to: string
  compact?: boolean
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-[3px] focus-visible:ring-offset-white'

function CourseCard({ course, to, compact = false }: CourseCardProps) {
  const Icon = course.icon
  const subtitle = course.level ? `${course.group} · ${course.level}` : course.group

  if (compact) {
    return (
      <Link
        to={to}
        aria-label={dashboardCopy.viewCourseLabel(course.title)}
        className={cn(
          'group flex flex-col gap-3 rounded-[24px] border border-dash-line bg-white p-4 transition-colors hover:border-dash-line-strong sm:flex-row sm:items-center',
          focusRing,
        )}
      >
        <span
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-ink text-white"
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate font-sora text-[15px] font-semibold tracking-[-0.02em] text-ink">
            {course.title}
          </span>
          <span className="mt-1 block truncate text-[13px] text-slate">{course.group}</span>
        </span>

        <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-ink">
          {dashboardCopy.viewCourse}
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </span>
      </Link>
    )
  }

  return (
    <Link
      to={to}
      aria-label={dashboardCopy.viewCourseLabel(course.title)}
      className={cn(
        'group flex h-full flex-col gap-4 rounded-[24px] border border-dash-line bg-white p-5 shadow-dash-card transition-[transform,border-color] duration-200 ease-out hover:border-dash-line-strong motion-safe:hover:-translate-y-0.5 sm:flex-row sm:gap-5',
        focusRing,
      )}
    >
      <span
        aria-hidden="true"
        className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[20px] bg-ink text-white"
      >
        <Icon className="h-10 w-10" strokeWidth={1.75} />
      </span>

      <span className="flex min-w-0 flex-1 flex-col gap-4 sm:gap-5">
        <span className="min-w-0 flex-1">
          <span className="block font-sora text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {course.title}
          </span>
          <span className="mt-1 block text-[14px] leading-relaxed text-slate">{subtitle}</span>

          <span className="mt-auto flex flex-wrap items-center justify-between gap-2.5 pt-5">
            <span className="inline-flex h-8 items-center rounded-full border border-dash-line px-3 text-[12px] font-medium text-slate">
              {dashboardCopy.comingSoon}
            </span>
            <span className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-white">
              {dashboardCopy.viewCourse}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </span>
          </span>
        </span>
      </span>
    </Link>
  )
}

export default CourseCard
