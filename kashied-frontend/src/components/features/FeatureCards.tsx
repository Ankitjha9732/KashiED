import { motion, useReducedMotion, type Variants } from 'framer-motion'
import FeatureCard from '@/components/features/FeatureCard'
import { featureSectionCopy, features } from '@/data/features'
import { cn } from '@/lib/utils'

const headingId = 'features-heading'

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

const viewport = { once: true, amount: 0.15 }

interface FeatureCardsProps {
  id?: string
  showHeader?: boolean
}

function FeatureCards({ id, showHeader = true }: FeatureCardsProps) {
  const reduceMotion = useReducedMotion()

  const cardListVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        'w-full bg-white',
        showHeader ? 'py-16 lg:py-20' : 'pb-16 pt-10 lg:pb-20 lg:pt-10',
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        {showHeader ? (
          <div className="border-t border-line pt-8 lg:pt-10">
            <motion.div
              variants={headerVariants}
              initial={reduceMotion ? false : 'hidden'}
              whileInView="show"
              viewport={viewport}
            >
              <p className="flex items-center gap-2 text-xs font-medium uppercase leading-none tracking-[0.08em] text-slate">
                <span aria-hidden="true" className="h-px w-6 bg-cyan" />
                {featureSectionCopy.label}
              </p>
              <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
                <h2
                  id={headingId}
                  className="font-display text-[clamp(28px,3vw,40px)] font-medium leading-[1.15] tracking-[-0.01em] text-ink"
                >
                  {featureSectionCopy.heading}
                </h2>
                <p className="max-w-[340px] text-[15px] leading-[1.6] text-slate">
                  {featureSectionCopy.description}
                </p>
              </div>
            </motion.div>
          </div>
        ) : (
          <h2 id={headingId} className="sr-only">
            {featureSectionCopy.label}
          </h2>
        )}

        <motion.div
          variants={cardListVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={viewport}
          className={cn(
            'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3',
            showHeader && 'mt-10',
          )}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              variants={cardVariants}
              className={cn(
                'h-full',
                index === 2 && 'md:col-span-2 lg:col-span-1',
              )}
            >
              <FeatureCard feature={feature} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default FeatureCards
