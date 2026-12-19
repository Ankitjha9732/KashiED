import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useGlassSpotlight<T extends HTMLElement>() {
  const reduceMotion = useReducedMotion()
  const ref = useRef<T>(null)
  const frame = useRef<number | null>(null)
  const [spotlight, setSpotlight] = useState(false)

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  function onPointerEnter(event: ReactPointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    setSpotlight(true)
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const node = ref.current
    if (!node) return

    const { clientX, clientY } = event
    if (frame.current !== null) return

    frame.current = requestAnimationFrame(() => {
      frame.current = null
      const rect = node.getBoundingClientRect()
      node.style.setProperty('--mx', `${clientX - rect.left}px`)
      node.style.setProperty('--my', `${clientY - rect.top}px`)
    })
  }

  function onPointerLeave() {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current)
      frame.current = null
    }
    setSpotlight(false)
  }

  return {
    ref,
    spotlight,
    spotlightHandlers: {
      onPointerEnter,
      onPointerMove,
      onPointerLeave,
      onPointerCancel: onPointerLeave,
    },
  }
}
