import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import CountUp from '@/components/home/CountUp'
import ChatTile from '@/components/home/ChatTile'
import CommunityTile from '@/components/home/CommunityTile'
import HeroIllustration from '@/components/home/HeroIllustration'
import { bentoCopy } from '@/data/home'

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const tileLift =
  'transition-transform duration-200 ease-out motion-safe:hover:-translate-y-1'

function BentoGrid() {
  const reduceMotion = useReducedMotion()
  const { stat, skills, schools } = bentoCopy

  return (
    <motion.div
      variants={containerVariants}
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
      className="grid w-full grid-cols-2 items-start gap-3"
    >
      <div className="flex min-w-0 flex-col gap-3">
        <motion.div
          variants={tileVariants}
          className="h-[200px] w-full lg:h-[260px]"
        >
          <HeroIllustration />
        </motion.div>

        <motion.div
          variants={tileVariants}
          className="h-[96px] w-full lg:h-[100px]"
        >
          <div
            className={`flex h-full items-center justify-between gap-2 rounded-3xl bg-tint-cyan px-3 lg:px-5 ${tileLift}`}
          >
            <CountUp
              value={stat.value}
              className="font-display text-[40px] font-semibold leading-none tracking-[-0.02em] text-navy lg:text-[48px]"
            />
            <p className="text-right text-[10px] leading-snug text-teal lg:text-xs">
              {stat.labelLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={tileVariants}
          className="grid h-[120px] grid-cols-2 gap-3 lg:h-[140px]"
        >
          <div
            className={`flex min-w-0 flex-col justify-between rounded-3xl bg-tint-purple p-3 lg:p-4 ${tileLift}`}
          >
            <CountUp
              value={skills.value}
              className="font-display text-[40px] font-semibold leading-none tracking-[-0.02em] text-navy lg:text-[48px]"
            />
            <p className="text-[11px] leading-snug text-purple lg:text-xs">
              {skills.labelLines[0]}
            </p>
          </div>

          <Link
            to={schools.to}
            className={`group flex min-w-0 flex-col justify-between rounded-3xl bg-navy p-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 lg:p-4 ${tileLift}`}
          >
            <p className="font-display text-[15px] font-semibold leading-tight tracking-[-0.02em] text-white lg:text-lg">
              {schools.title}
            </p>
            <p className="text-[10px] leading-snug text-white/70 lg:text-[11px]">
              {schools.caption}
            </p>
          </Link>
        </motion.div>
      </div>

      <div className="flex min-w-0 flex-col gap-3 lg:pt-8">
        <motion.div variants={tileVariants} className="h-[164px] w-full lg:h-[150px]">
          <ChatTile />
        </motion.div>

        <motion.div
          variants={tileVariants}
          className="h-[230px] w-full lg:h-[260px]"
        >
          <CommunityTile />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default BentoGrid
