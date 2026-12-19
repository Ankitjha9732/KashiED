import { useCallback, useEffect, useRef, useState } from 'react'
import type {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from 'react'
import { useReducedMotion } from 'framer-motion'
import DirectionCard from '@/components/home/DirectionCard'
import { directions, directionsSection } from '@/data/directions'
import { cn } from '@/lib/utils'

interface DragState {
  pointerId: number
  startX: number
  startScroll: number
  moved: boolean
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function DirectionCarousel() {
  const reduceMotion = useReducedMotion()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<DragState | null>(null)
  const trackPointerRef = useRef<number | null>(null)
  const suppressClickRef = useRef(false)
  const [dragging, setDragging] = useState(false)
  const [thumb, setThumb] = useState({ width: 100, left: 0 })

  const updateThumb = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const total = el.scrollWidth
    if (total <= 0) return
    const visible = Math.min(el.clientWidth, total)
    const width = (visible / total) * 100
    const left = total > el.clientWidth ? (el.scrollLeft / total) * 100 : 0
    setThumb({ width, left })
  }, [])

  useEffect(() => {
    updateThumb()
    const el = scrollerRef.current
    if (!el) return
    const observer = new ResizeObserver(updateThumb)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    return () => observer.disconnect()
  }, [updateThumb])

  function scrollByCard(direction: 1 | -1) {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-direction-card]')
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8
    el.scrollBy({
      left: step * direction,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollByCard(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollByCard(-1)
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return
    const el = scrollerRef.current
    if (!el) return
    suppressClickRef.current = false
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    }
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return
    const el = scrollerRef.current
    const drag = dragRef.current
    if (!el || !drag || drag.pointerId !== event.pointerId) return
    const delta = event.clientX - drag.startX
    if (!drag.moved) {
      if (Math.abs(delta) < 6) return
      drag.moved = true
      el.setPointerCapture(drag.pointerId)
      setDragging(true)
    }
    el.scrollLeft = drag.startScroll - delta
  }

  function finishDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const el = scrollerRef.current
    if (el?.hasPointerCapture(drag.pointerId)) {
      el.releasePointerCapture(drag.pointerId)
    }
    if (drag.moved) {
      suppressClickRef.current = true
      setDragging(false)
    }
    dragRef.current = null
  }

  function handleClickCapture(event: ReactMouseEvent<HTMLDivElement>) {
    if (!suppressClickRef.current) return
    event.preventDefault()
    event.stopPropagation()
    suppressClickRef.current = false
  }

  function scrollFromTrack(clientX: number, behavior: ScrollBehavior) {
    const track = trackRef.current
    const el = scrollerRef.current
    if (!track || !el) return
    const rect = track.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1)
    el.scrollTo({
      left: ratio * (el.scrollWidth - el.clientWidth),
      behavior,
    })
  }

  function handleTrackPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    trackPointerRef.current = event.pointerId
    scrollFromTrack(event.clientX, reduceMotion ? 'auto' : 'smooth')
  }

  function handleTrackPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (trackPointerRef.current !== event.pointerId) return
    const track = trackRef.current
    const el = scrollerRef.current
    if (!track || !el) return
    const rect = track.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    el.scrollLeft = ratio * (el.scrollWidth - el.clientWidth)
  }

  function handleTrackPointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    if (trackPointerRef.current !== event.pointerId) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    trackPointerRef.current = null
  }

  return (
    <section aria-label={directionsSection.ariaLabel} className="pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div
        ref={scrollerRef}
        role="region"
        aria-label={directionsSection.carouselLabel}
        tabIndex={0}
        onScroll={updateThumb}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={handleClickCapture}
        className={cn(
          'no-scrollbar mx-auto flex w-full max-w-7xl select-none snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-4 px-4 pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:scroll-pl-6 sm:px-6',
          dragging ? 'cursor-grabbing snap-none' : 'cursor-grab',
        )}
      >
        {directions.map((direction) => (
          <DirectionCard key={direction.id} direction={direction} />
        ))}
      </div>

      <div className="mx-auto mt-6 w-full max-w-7xl px-4 sm:px-6">
        <div
          ref={trackRef}
          aria-hidden="true"
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={handleTrackPointerEnd}
          onPointerCancel={handleTrackPointerEnd}
          className="relative h-2 w-full cursor-pointer touch-none overflow-hidden rounded-full bg-track"
        >
          <div
            className="absolute top-0 h-full rounded-full bg-navy"
            style={{ width: `${thumb.width}%`, left: `${thumb.left}%` }}
          />
        </div>
      </div>
    </section>
  )
}

export default DirectionCarousel
