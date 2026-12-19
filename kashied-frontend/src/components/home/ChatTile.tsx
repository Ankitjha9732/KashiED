import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { bentoCopy } from '@/data/home'
import { cn } from '@/lib/utils'

function TypingDots({ tone }: { tone: 'cyan' | 'white' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1',
        tone === 'cyan' ? 'text-ink' : 'text-slate',
      )}
    >
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="h-1.5 w-1.5 rounded-full bg-current motion-safe:animate-pulse"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  )
}

function ChatTile() {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(reduceMotion ? 2 : 0)
  const activeStep = reduceMotion ? 2 : step

  useEffect(() => {
    if (reduceMotion) return

    let cancelled = false
    const timers: number[] = []

    function cycle() {
      if (cancelled) return
      setStep(0)
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) setStep(1)
        }, 600),
      )
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) setStep(2)
        }, 1200),
      )
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) cycle()
        }, 8000),
      )
    }

    cycle()

    return () => {
      cancelled = true
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [reduceMotion])

  const bubbleTransition = { duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' as const }

  return (
    <div className="flex h-full flex-col justify-center gap-2 rounded-3xl bg-navy p-3.5 transition-transform duration-200 ease-out motion-safe:hover:-translate-y-1 lg:p-5">
      <div aria-hidden="true" className="flex flex-col gap-2">
        <AnimatePresence mode="wait" initial={false}>
          {activeStep === 0 ? (
            <motion.div
              key="typing-first"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={bubbleTransition}
              className="flex justify-start"
            >
              <span className="inline-flex rounded-2xl rounded-bl-md bg-cyan px-2.5 py-1.5 lg:px-3 lg:py-2">
                <TypingDots tone="cyan" />
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="first-message"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={bubbleTransition}
              className="flex justify-start"
            >
              <p className="max-w-[92%] rounded-2xl rounded-bl-md bg-cyan px-2.5 py-1.5 text-[11.5px] font-medium leading-snug text-ink lg:max-w-[88%] lg:px-3 lg:py-2 lg:text-[13px]">
                {bentoCopy.chat.first}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait" initial={false}>
          {activeStep >= 1 && (
            <motion.div
              key={activeStep === 1 ? 'typing-second' : 'second-message'}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={bubbleTransition}
              className="flex justify-end"
            >
              {activeStep === 1 ? (
                <span className="inline-flex rounded-2xl rounded-br-md bg-card px-2.5 py-1.5 lg:px-3 lg:py-2">
                  <TypingDots tone="white" />
                </span>
              ) : (
                <p className="max-w-[88%] rounded-2xl rounded-br-md bg-card px-2.5 py-1.5 text-[11px] leading-snug text-ink lg:max-w-[82%] lg:px-3 lg:py-2 lg:text-[12px]">
                  {bentoCopy.chat.second}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="sr-only">{bentoCopy.chat.transcript}</p>
    </div>
  )
}

export default ChatTile
