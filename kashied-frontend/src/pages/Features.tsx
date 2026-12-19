import FeatureCards from '@/components/features/FeatureCards'
import Reveal from '@/components/ui/Reveal'
import { featurePageCopy, featureSectionCopy } from '@/data/features'

function Features() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 sm:px-8 lg:px-10 lg:pt-16">
        <div className="border-t border-line pt-8 lg:pt-10">
          <Reveal>
            <p className="flex items-center gap-2 text-xs font-medium uppercase leading-none tracking-[0.08em] text-slate">
              <span aria-hidden="true" className="h-px w-6 bg-cyan" />
              {featurePageCopy.label}
            </p>
            <h1 className="mt-4 font-display text-[clamp(28px,3vw,40px)] font-medium leading-[1.15] tracking-[-0.01em] text-ink">
              {featurePageCopy.heading}
            </h1>
            <p className="mt-3 max-w-[340px] text-[15px] leading-[1.6] text-slate">
              {featureSectionCopy.description}
            </p>
          </Reveal>
        </div>
      </div>
      <FeatureCards showHeader={false} />
    </>
  )
}

export default Features
