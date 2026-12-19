import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { closingCta } from '@/data/home'

function CtaStrip() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-24 sm:pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-center sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-azure/20 blur-3xl" />
            <div className="absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-cyan/15 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {closingCta.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              {closingCta.description}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {closingCta.actions.map((action) => (
                <Button
                  key={action.to + action.label}
                  to={action.to}
                  variant={action.variant}
                  size="lg"
                  className="min-w-40"
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default CtaStrip
