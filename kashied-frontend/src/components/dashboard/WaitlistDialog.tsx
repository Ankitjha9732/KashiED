import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { dashboardCopy } from '@/data/dashboard'
import type { Course } from '@/data/courses'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2'

interface WaitlistFormValues {
  name: string
  email: string
  grade: string
}

interface WaitlistDialogProps {
  open: boolean
  course: Course | null
  curriculumLabel?: string
  onClose: () => void
}

const inputClasses =
  'h-11 w-full rounded-xl border border-dash-line bg-white px-4 text-[15px] text-ink transition-colors placeholder:text-dash-muted focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure'

function WaitlistDialogContent({
  course,
  curriculumLabel,
  onClose,
}: {
  course: Course
  curriculumLabel?: string
  onClose: () => void
}) {
  const [result, setResult] = useState<WaitlistFormValues | null>(null)
  const doneRef = useRef<HTMLButtonElement>(null)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WaitlistFormValues>({
    defaultValues: { name: '', email: '', grade: '' },
  })

  useEffect(() => {
    if (result) doneRef.current?.focus()
  }, [result])

  function onSubmit(data: WaitlistFormValues) {
    console.log('Waitlist payload', {
      ...data,
      courseId: course.id,
      courseTitle: course.title,
      curriculum: curriculumLabel ?? null,
    })
    setResult(data)
  }

  if (result) {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="py-2"
      >
        <span
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white"
        >
          <Check className="h-6 w-6" strokeWidth={2} />
        </span>
        <h2
          id="waitlist-title"
          className="mt-4 font-sora text-[24px] font-semibold tracking-[-0.02em] text-ink"
        >
          {dashboardCopy.dialog.successTitle}
        </h2>
        <p id="waitlist-description" className="mt-2 text-[14px] leading-relaxed text-slate">
          {dashboardCopy.dialog.successBody(result.name, result.email)}
        </p>
        <p className="mt-3 text-[14px] font-medium text-ink">{course.title}</p>

        <button
          ref={doneRef}
          type="button"
          onClick={onClose}
          className={cn(
            'mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink/90',
            focusRing,
          )}
        >
          {dashboardCopy.dialog.done}
        </button>
      </motion.div>
    )
  }

  const eyebrow = [course.group, course.level].filter(Boolean).join(' · ')

  return (
    <div>
      {eyebrow && (
        <p className="pr-10 text-[12px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
          {eyebrow}
        </p>
      )}
      <h2
        id="waitlist-title"
        className="mt-2 pr-10 font-sora text-[24px] font-semibold tracking-[-0.02em] text-ink"
      >
        {dashboardCopy.dialog.title}
      </h2>
      <p id="waitlist-description" className="mt-2 text-[14px] leading-relaxed text-slate">
        {dashboardCopy.dialog.description}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[14px] font-medium text-ink">{course.title}</span>
        {curriculumLabel && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dash-line px-2.5 py-1 text-[12px] font-medium text-slate">
            <span className="text-dash-muted">{dashboardCopy.dialog.curriculumChip}</span>
            {curriculumLabel}
          </span>
        )}
      </div>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
        <div>
          <label htmlFor="waitlist-name" className="mb-1.5 block text-[14px] font-medium text-ink">
            {dashboardCopy.dialog.name}
          </label>
          <input
            id="waitlist-name"
            autoComplete="name"
            placeholder={dashboardCopy.dialog.namePlaceholder}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'waitlist-name-error' : undefined}
            className={cn(inputClasses, errors.name && 'border-dash-error')}
            {...register('name', {
              required: 'Please enter your name.',
              minLength: { value: 2, message: 'Name must be at least 2 characters.' },
            })}
          />
          {errors.name && (
            <p id="waitlist-name-error" className="mt-1.5 text-[12px] font-medium text-dash-error">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="waitlist-email" className="mb-1.5 block text-[14px] font-medium text-ink">
            {dashboardCopy.dialog.email}
          </label>
          <input
            id="waitlist-email"
            type="email"
            autoComplete="email"
            placeholder={dashboardCopy.dialog.emailPlaceholder}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'waitlist-email-error' : undefined}
            className={cn(inputClasses, errors.email && 'border-dash-error')}
            {...register('email', {
              required: 'Please enter your email.',
              pattern: { value: emailPattern, message: 'Enter a valid email address.' },
            })}
          />
          {errors.email && (
            <p id="waitlist-email-error" className="mt-1.5 text-[12px] font-medium text-dash-error">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="waitlist-grade" className="mb-1.5 block text-[14px] font-medium text-ink">
            {dashboardCopy.dialog.grade}
          </label>
          <input
            id="waitlist-grade"
            autoComplete="off"
            placeholder={dashboardCopy.dialog.gradePlaceholder}
            aria-invalid={errors.grade ? true : undefined}
            aria-describedby={errors.grade ? 'waitlist-grade-error' : undefined}
            className={cn(inputClasses, errors.grade && 'border-dash-error')}
            {...register('grade', { required: 'Please add your grade.' })}
          />
          {errors.grade && (
            <p id="waitlist-grade-error" className="mt-1.5 text-[12px] font-medium text-dash-error">
              {errors.grade.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className={cn(
            'inline-flex h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink/90',
            focusRing,
          )}
        >
          {dashboardCopy.dialog.submit}
        </button>
      </form>
    </div>
  )
}

function WaitlistDialog({ open, course, curriculumLabel, onClose }: WaitlistDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const node = panelRef.current
    const focusables = () =>
      Array.from(
        node?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null)

    const focusTimer = window.setTimeout(() => {
      const items = focusables()
      const firstField = items.find((element) => element.tagName === 'INPUT')
      ;(firstField ?? items[0])?.focus()
    }, 40)

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      previousFocus?.focus()
    }
  }, [open])

  return createPortal(
    <AnimatePresence>
      {open && course && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-end justify-center p-3 font-jakarta sm:items-center sm:p-6"
        >
          <button
            type="button"
            aria-label={dashboardCopy.dialog.close}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/45"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-title"
            aria-describedby="waitlist-description"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-[24px] border border-dash-line bg-white p-6 shadow-dash-dialog sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={dashboardCopy.dialog.close}
              className={cn(
                'absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-slate transition-colors hover:bg-dash-bg hover:text-ink',
                focusRing,
              )}
            >
              <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <WaitlistDialogContent
              key={course.id}
              course={course}
              curriculumLabel={curriculumLabel}
              onClose={onClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default WaitlistDialog
