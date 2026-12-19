import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CourseImage from '@/components/upskill/CourseImage'
import GlassCard from '@/components/ui/GlassCard'
import { useGlassSpotlight } from '@/lib/useGlassSpotlight'
import { cn } from '@/lib/utils'
import { upskillCopy } from '@/data/skills'
import type { SkillCourse } from '@/data/skills'

interface CatalogCardProps {
  course: SkillCourse
  compact?: boolean
  className?: string
}

function CatalogCard({ course, compact = false, className }: CatalogCardProps) {
  const { ref, spotlight, spotlightHandlers } = useGlassSpotlight<HTMLDivElement>()

  return (
    <Link
      to={`/upskill/dashboard/${course.id}`}
      aria-label={upskillCopy.dashboard.openCourse(course.title)}
      className="upskill-card-link group"
      {...spotlightHandlers}
    >
      <GlassCard
        ref={ref}
        className={cn('upskill-card h-full', spotlight && 'is-hovering', className)}
      >
        <div className="flex h-full flex-1 flex-col">
          <div
            className={cn(
              'upskill-photo relative shrink-0',
              compact ? 'h-[130px]' : 'h-[160px]',
            )}
          >
            <CourseImage src={course.image} alt={course.imageAlt} />
            <span aria-hidden="true" className="glass-rim" />
            <span className="glass-pill upskill-photo-pill absolute left-3 top-3 z-[3]">
              {course.category}
            </span>
            <span className="glass-pill upskill-photo-pill absolute bottom-3 left-3 z-[3]">
              {upskillCopy.detail.comingSoon}
            </span>
          </div>

          <div className="mt-3.5 flex flex-1 flex-col">
            <h3
              className={cn(
                'font-display font-semibold leading-snug tracking-[-0.02em] text-[var(--glass-ink)]',
                compact ? 'text-[17px]' : 'text-[19px] sm:text-[20px]',
              )}
            >
              {course.title}
            </h3>

            <p
              className={cn(
                'upskill-purpose mt-2 line-clamp-2',
                compact && 'upskill-purpose-compact',
              )}
            >
              {course.description}
            </p>

            {!compact && (
              <ul
                aria-label={`${upskillCopy.catalog.topicsAria}: ${course.title}`}
                className="mt-3 flex flex-wrap gap-1.5"
              >
                {course.plannedTopics.slice(0, 3).map((topic) => (
                  <li key={topic} className="glass-pill upskill-topic-pill">
                    {topic}
                  </li>
                ))}
              </ul>
            )}

            <div
              className={cn(
                'mt-auto flex items-end justify-between gap-3',
                compact ? 'pt-3' : 'pt-4',
              )}
            >
              <p className="line-clamp-2 min-w-0 text-[12px] leading-snug text-[var(--glass-label)]">
                {course.audience}
              </p>
              <span aria-hidden="true" className="upskill-arrow">
                <ArrowRight strokeWidth={1.75} />
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </Link>
  )
}

export default CatalogCard
