import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import ContactSection from '@/components/contact/ContactSection'
import { schoolEnquiryPage } from '@/data/schools'
import type { SchoolAssociationId } from '@/data/schools'

function toAssociation(value: string | null): SchoolAssociationId | null {
  return value === 'ib' || value === 'igcse' ? value : null
}

function SchoolEnquiry() {
  const [searchParams, setSearchParams] = useSearchParams()
  const association = toAssociation(searchParams.get('assoc'))

  if (!association) {
    return <Navigate to="/schools" replace />
  }

  return (
    <div className="bg-white">
      <div className="mx-auto w-full max-w-[1248px] px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:pb-12 lg:pt-20">
        <Link
          to={`/schools?assoc=${association}`}
          className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-slate transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          {schoolEnquiryPage.back}
        </Link>

        <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-slate">
          {schoolEnquiryPage.label}
        </p>
        <h1
          id="school-enquiry-heading"
          className="mt-3 max-w-3xl font-display text-[clamp(28px,3vw,40px)] font-medium leading-[1.15] tracking-tight text-ink"
        >
          {schoolEnquiryPage.titles[association]}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
          {schoolEnquiryPage.subtitles[association]}
        </p>
      </div>

      <ContactSection
        variant="schoolEnquiry"
        association={association}
        onAssociationChange={(next) =>
          setSearchParams({ assoc: next }, { replace: true })
        }
      />
    </div>
  )
}

export default SchoolEnquiry
