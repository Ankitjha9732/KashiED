import StudentPathCard from '@/components/students/StudentPathCard'
import GlassBackdrop from '@/components/ui/GlassBackdrop'
import Reveal from '@/components/ui/Reveal'
import { studentHub } from '@/data/studentHub'

function Students() {
  return (
    <div className="relative isolate overflow-hidden bg-white">
      <GlassBackdrop />

      <section
        aria-labelledby="students-heading"
        className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10"
      >
        <Reveal>
          <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--glass-label)]">
            {studentHub.eyebrow}
          </p>
          <h1
            id="students-heading"
            className="mt-3 max-w-3xl font-display text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.12] tracking-[-0.01em] text-[var(--glass-ink)]"
          >
            {studentHub.heading}
          </h1>
          <p className="mt-4 max-w-[560px] text-base leading-[1.6] text-[var(--glass-slate)]">
            {studentHub.description}
          </p>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
          {studentHub.paths.map((path, index) => (
            <Reveal key={path.id} delay={index * 0.05} className="h-full">
              <StudentPathCard path={path} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Students
