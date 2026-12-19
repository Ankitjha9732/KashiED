import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

function dashboardCourseBase(pathname: string) {
  if (/^\/upskill\/dashboard\/[^/]+$/.test(pathname)) return '/upskill/dashboard'
  const curriculumMatch = pathname.match(/^\/curriculum\/([^/]+)\/([^/]+)$/)
  if (curriculumMatch) return `/curriculum/${curriculumMatch[1]}`
  return null
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    const previous = previousPathname.current
    previousPathname.current = pathname

    if (!hash) {
      const currentBase = dashboardCourseBase(pathname)
      const previousBase = dashboardCourseBase(previous)
      if (currentBase && currentBase === previousBase) return

      window.scrollTo(0, 0)
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
      ? 'auto'
      : 'smooth'

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' })
      } else {
        window.scrollTo(0, 0)
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

export default ScrollToTop
