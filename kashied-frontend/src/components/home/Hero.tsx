import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import BentoGrid from '@/components/home/BentoGrid'
import { hero } from '@/data/home'
import { cn } from '@/lib/utils'

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const fadeRise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const ctaBase =
  'group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 sm:px-5'

const ctaTone: Record<'ink' | 'outline', string> = {
  ink: 'bg-ink text-white hover:bg-navy',
  outline: 'border border-ink bg-card text-ink hover:bg-tint-blue',
}

function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-7xl items-center px-6 py-10 lg:px-10 lg:py-12">
      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : 'hidden'}
        animate="show"
        className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:items-center lg:gap-8 xl:gap-14"
      >
        <motion.div variants={fadeRise} className="min-w-0">
          <h1 className="font-display text-[clamp(44px,6vw,84px)] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-[380px] text-base leading-[1.6] text-slate">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            {hero.actions.map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className={cn(ctaBase, ctaTone[action.variant])}
              >
                {action.label}
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap items-center gap-2" aria-label="What KashiED covers">
            {hero.chips.map((chip) => (
              <li
                key={chip}
                className="inline-flex items-center rounded-full border border-line bg-card px-3 py-1 text-xs font-medium leading-none text-slate"
              >
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={fadeRise} className="min-w-0 w-full">
          <BentoGrid />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
