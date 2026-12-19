import { useSearchParams } from 'react-router-dom'
import GlassOptionCard from '@/components/curriculum/GlassOptionCard'
import GlassBackdrop from '@/components/ui/GlassBackdrop'
import Reveal from '@/components/ui/Reveal'
import {
  schoolAssociationNames,
  schoolAssociations,
  schoolsPage,
} from '@/data/schools'

function Schools() {
  const [searchParams, setSearchParams] = useSearchParams()
  const assocParam = searchParams.get('assoc')
  const selected =
    schoolAssociations.find((association) => association.id === assocParam) ?? null

  function selectAssociation(id: string) {
    setSearchParams({ assoc: id }, { replace: true })
  }

  return (
    <div className="relative isolate mx-auto w-full max-w-6xl bg-white px-4 py-14 sm:px-6 sm:py-20">
      <GlassBackdrop />

      <Reveal>
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-slate">
          {schoolsPage.eyebrow}
        </p>
        <h1
          id="schools-heading"
          className="mt-3 max-w-3xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl"
        >
          {schoolsPage.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
          {schoolsPage.description}
        </p>
      </Reveal>

      <div
        role="radiogroup"
        aria-labelledby="schools-heading"
        className="mt-10 grid items-stretch gap-6 md:grid-cols-2"
      >
        {schoolAssociations.map((association, index) => {
          const isSelected = selected?.id === association.id
          const label = schoolAssociationNames[association.id]
          return (
            <Reveal key={association.id} delay={index * 0.05} className="h-full">
              <GlassOptionCard
                id={`association-${association.id}`}
                name={association.name}
                icon={association.icon}
                meta={association.meta}
                fullName={association.fullName}
                description={association.tagline}
                facts={association.support}
                chips={association.chips}
                selected={isSelected}
                dimmed={selected !== null && !isSelected}
                tabIndex={isSelected || (selected === null && index === 0) ? 0 : -1}
                onSelect={() => selectAssociation(association.id)}
                actionLabel={`${schoolsPage.enterLabel} ${label}`}
                actionTo={`/schools/enquiry?assoc=${association.id}`}
              />
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}

export default Schools
