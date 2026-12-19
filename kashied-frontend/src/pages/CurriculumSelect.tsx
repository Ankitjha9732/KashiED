import { useState } from 'react'
import GlassOptionCard from '@/components/curriculum/GlassOptionCard'
import GlassBackdrop from '@/components/ui/GlassBackdrop'
import Reveal from '@/components/ui/Reveal'
import { curricula, curriculumSelectPage } from '@/data/curricula'

function CurriculumSelect() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="relative isolate mx-auto w-full max-w-6xl bg-white px-4 py-14 sm:px-6 sm:py-20">
      <GlassBackdrop />

      <Reveal>
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-slate">
          {curriculumSelectPage.eyebrow}
        </p>
        <h1
          id="curriculum-heading"
          className="mt-3 max-w-3xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl"
        >
          {curriculumSelectPage.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
          {curriculumSelectPage.description}
        </p>
      </Reveal>

      <div
        role="radiogroup"
        aria-labelledby="curriculum-heading"
        className="mt-10 grid items-stretch gap-6 md:grid-cols-2"
      >
        {curricula.map((curriculum, index) => (
          <Reveal key={curriculum.id} delay={index * 0.05} className="h-full">
            <GlassOptionCard
              id={`curriculum-${curriculum.id}`}
              name={curriculum.name}
              icon={curriculum.icon}
              meta={curriculum.meta}
              fullName={curriculum.fullName}
              description={curriculum.tagline}
              facts={curriculum.facts}
              chips={curriculum.chips}
              selected={selectedId === curriculum.id}
              dimmed={selectedId !== null && selectedId !== curriculum.id}
              tabIndex={
                selectedId === curriculum.id || (selectedId === null && index === 0)
                  ? 0
                  : -1
              }
              onSelect={() => setSelectedId(curriculum.id)}
              actionLabel={`${curriculumSelectPage.enterLabel} ${curriculum.name}`}
              actionTo={`/curriculum/${curriculum.id}`}
            />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default CurriculumSelect
