import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { navigationCopy } from '@/data/home'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  onClick?: () => void
}

function Logo({ className, onClick }: LogoProps) {
  const reduceMotion = useReducedMotion()

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={navigationCopy.homeLabel}
      className={cn(
        'relative inline-flex shrink-0 items-baseline rounded-md pb-2 font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4',
        className,
      )}
    >
      KashiED
      <svg
        aria-hidden="true"
        viewBox="0 0 132 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full overflow-visible"
      >
        <motion.path
          d="M3 8.5 C 20 4.5, 38 3.5, 58 5.2 C 82 7.2, 98 8.8, 114 5.6 C 121 4.3, 126 4.8, 130 6.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-cyan"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeInOut' }}
        />
      </svg>
    </Link>
  )
}

export default Logo
