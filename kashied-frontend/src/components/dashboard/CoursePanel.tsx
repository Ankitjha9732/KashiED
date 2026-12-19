import { useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { dashboardCopy } from '@/data/dashboard'
import type { Course } from '@/data/courses'

interface CoursePanelProps {
  course: Course
  onClose: () => void
  onJoin: () => void
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2'

function CoursePanel({ course, onClose, onJoin }: CoursePanelProps) {
  const reduceMotion = useReducedMotion()
  const [topicState, setTopicState] = useState({ courseId: course.id, index: 0 })
  const topicRefs = useRef<Array<HTMLButtonElement | null>>([])
  const Icon = course.icon
  const topics = course.plannedTopics
  const topicIndex = topicState.courseId === course.id ? topicState.index : 0
  const selectedIndex = Math.min(topicIndex, Math.max(topics.length - 1, 0))
  const selectedTopic = topics[selectedIndex] ?? ''

  function selectTopic(index: number) {
    setTopicState({ courseId: course.id, index })
  }

  function handleTopicKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
    if (!keys.includes(event.key) || topics.length === 0) return

    event.preventDefault()
    let next = selectedIndex
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = topics.length - 1
    else if (event.key === 'ArrowDown') next = (selectedIndex + 1) % topics.length
    else if (event.key === 'ArrowUp') {
      next = (selectedIndex - 1 + topics.length) % topics.length
    }

    selectTopic(next)
    topicRefs.current[next]?.focus()
  }

  return (
    <motion.section
      id="course-panel"
      aria-labelledby="course-panel-title"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
      className="mt-6 overflow-hidden rounded-[24px] border border-dash-line bg-white shadow-dash-card"
    >
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[20px] bg-ink text-white"
        >
          <Icon className="h-8 w-8" strokeWidth={1.75} />
        </span>

        <div className="min-w-0 flex-1">
          <h2
            id="course-panel-title"
            className="font-sora text-[22px] font-semibold leading-snug tracking-[-0.02em] text-ink"
          >
            {course.title}
          </h2>
          <p className="mt-1 text-[15px] leading-relaxed text-slate">{course.description}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-expanded="true"
          aria-controls="course-panel-body"
          aria-label={dashboardCopy.collapseCourse(course.title)}
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dash-line text-ink transition-colors hover:bg-dash-bg',
            focusRing,
          )}
        >
          <ChevronUp aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div id="course-panel-body" className="border-t border-dash-line">
        <div className="grid lg:grid-cols-[minmax(260px,1fr)_2fr]">
          <div className="border-b border-dash-line p-4 sm:p-5 lg:border-b-0 lg:border-r">
            <h3
              id="planned-topics-heading"
              className="px-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-dash-muted"
            >
              {dashboardCopy.plannedTopics}
            </h3>

            <div
              role="radiogroup"
              aria-labelledby="planned-topics-heading"
              onKeyDown={handleTopicKeyDown}
              className="mt-3 space-y-1"
            >
              {topics.map((topic, index) => {
                const selected = index === selectedIndex
                return (
                  <button
                    key={topic}
                    ref={(element) => {
                      topicRefs.current[index] = element
                    }}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTopic(index)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-[15px] font-medium transition-colors',
                      selected
                        ? 'bg-dash-selected text-ink'
                        : 'text-slate hover:bg-dash-bg hover:text-ink',
                      focusRing,
                    )}
                  >
                    <BookOpen
                      aria-hidden="true"
                      className="h-[18px] w-[18px] shrink-0"
                      strokeWidth={1.75}
                    />
                    <span className="min-w-0">{topic}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <h3 className="font-sora text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink">
              {selectedTopic}
            </h3>
            <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-slate">
              {dashboardCopy.panelNotice}
            </p>
            <button
              type="button"
              onClick={onJoin}
              className={cn(
                'mt-6 inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink/90',
                focusRing,
              )}
            >
              {dashboardCopy.joinWaitlist}
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default CoursePanel
