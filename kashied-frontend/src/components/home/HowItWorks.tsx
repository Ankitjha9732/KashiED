import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import HowItWorksToggle from '@/components/home/HowItWorksToggle'
import HowItWorksTrackContent from '@/components/home/HowItWorksTrackContent'
import {
  howItWorksCopy,
  howItWorksTracks,
  type HowItWorksTrackId,
} from '@/data/howItWorks'

const panelId = 'how-it-works-panel'
const headingId = 'how-it-works-heading'

function HowItWorks() {
  const reduceMotion = useReducedMotion() ?? false
  const [searchParams] = useSearchParams()
  const trackParam = searchParams.get('track')
  const [track, setTrack] = useState<HowItWorksTrackId>(
    trackParam === 'schools' ? 'schools' : 'students',
  )
  const stepsRef = useRef<HTMLDivElement>(null)
  const stepsInView = useInView(stepsRef, { once: true, amount: 0.2 })

  const activeTrack =
    howItWorksTracks.find((item) => item.id === track) ?? howItWorksTracks[0]
  const activeTabId = `how-it-works-tab-${activeTrack.id}`

  return (
    <section
      id="how-it-works"
      aria-labelledby={headingId}
      className="w-full bg-white py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
          className="rounded-[32px] border border-line bg-bg p-6 lg:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs font-medium uppercase leading-none tracking-[0.08em] text-slate">
                <span aria-hidden="true" className="h-px w-6 bg-cyan" />
                {howItWorksCopy.label}
              </p>
              <h2
                id={headingId}
                className="mt-4 font-display text-[clamp(28px,3vw,40px)] font-medium leading-[1.15] tracking-[-0.01em] text-ink"
              >
                {howItWorksCopy.heading}
              </h2>
              <p className="mt-3 max-w-[420px] text-[15px] leading-[1.6] text-slate">
                {howItWorksCopy.description}
              </p>
            </div>

            <div className="lg:shrink-0">
              <HowItWorksToggle value={track} onChange={setTrack} />
            </div>
          </div>

          <div
            ref={stepsRef}
            id={panelId}
            role="tabpanel"
            aria-labelledby={activeTabId}
            tabIndex={0}
            className="mt-8 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-[3px] focus-visible:ring-offset-white lg:mt-10"
          >
            <div className="grid grid-cols-1">
              <div
                aria-hidden="true"
                className="invisible pointer-events-none col-start-1 row-start-1 grid min-w-0 grid-cols-1"
              >
                {howItWorksTracks.map((item) => (
                  <HowItWorksTrackContent
                    key={item.id}
                    track={item}
                    inView
                    reduceMotion
                    decorative
                    className="col-start-1 row-start-1"
                  />
                ))}
              </div>

              <AnimatePresence initial={false}>
                <motion.div
                  key={activeTrack.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                    ease: 'easeOut',
                  }}
                  className="col-start-1 row-start-1 min-w-0"
                >
                  <HowItWorksTrackContent
                    track={activeTrack}
                    inView={stepsInView}
                    reduceMotion={reduceMotion}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
