import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CountUpProps {
  value: number
  className?: string
}

function CountUp({ value, className }: CountUpProps) {
  const reduceMotion = useReducedMotion()
  const elementRef = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(reduceMotion ? value : 0)

  useEffect(() => {
    if (reduceMotion) return
    const element = elementRef.current
    if (!element) return

    let frame = 0
    let started = false

    function run() {
      const start = performance.now()
      const duration = 900
      function tick(now: number) {
        const progress = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(Math.round(value * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting && !started) {
          started = true
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, reduceMotion])

  return (
    <span ref={elementRef} className={cn('tabular-nums', className)}>
      {reduceMotion ? value : display}
    </span>
  )
}

export default CountUp
