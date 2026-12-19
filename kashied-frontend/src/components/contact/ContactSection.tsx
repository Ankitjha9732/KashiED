import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ContactForm from '@/components/contact/ContactForm'
import { contactDetails, contactSection } from '@/data/contact'
import type { ContactDetailIcon } from '@/data/contact'
import { schoolEnquiry } from '@/data/schools'
import type { SchoolAssociationId } from '@/data/schools'

const detailIcons: Record<ContactDetailIcon, LucideIcon> = {
  mail: Mail,
  phone: Phone,
  location: MapPin,
  hours: Clock,
}

type ContactSectionVariant = 'contact' | 'schoolEnquiry'

interface ContactSectionProps {
  variant?: ContactSectionVariant
  association?: SchoolAssociationId
  onAssociationChange?: (association: SchoolAssociationId) => void
}

function ContactSection({
  variant = 'contact',
  association = 'ib',
  onAssociationChange,
}: ContactSectionProps) {
  const isEnquiry = variant === 'schoolEnquiry'

  return (
    <section
      aria-labelledby={isEnquiry ? 'school-enquiry-heading' : 'contact-heading'}
      className={`contact-section${isEnquiry ? ' contact-section--enquiry' : ''}`}
    >
      <div aria-hidden="true" className="contact-backdrop">
        <span className="contact-blob contact-blob--one" />
        <span className="contact-blob contact-blob--two" />
      </div>

      <div className="contact-inner">
        {!isEnquiry && (
          <header className="contact-header">
            <p className="contact-eyebrow">{contactSection.eyebrow}</p>
            <h1 id="contact-heading" className="contact-heading">
              {contactSection.heading}
            </h1>
            <p className="contact-subtitle">{contactSection.subtitle}</p>
          </header>
        )}

        <div className="contact-grid">
          <ContactForm
            variant={variant}
            association={association}
            onAssociationChange={onAssociationChange}
          />

          <aside
            aria-labelledby="contact-details-heading"
            className="glass-details contact-details-card"
          >
            <h2 id="contact-details-heading" className="contact-details-title">
              {contactDetails.heading}
            </h2>
            <p className="contact-details-blurb">{contactDetails.blurb}</p>

            <dl className="contact-details-list">
              {contactDetails.items.map((item) => {
                const Icon = detailIcons[item.icon]
                return (
                  <div key={item.label} className="contact-detail-row">
                    <span aria-hidden="true" className="contact-detail-icon">
                      <Icon strokeWidth={1.75} />
                    </span>
                    <div className="contact-detail-text">
                      <dt className="contact-detail-label">{item.label}</dt>
                      <dd>
                        {item.href ? (
                          <a href={item.href} className="contact-detail-value">
                            {item.value}
                          </a>
                        ) : (
                          <span className="contact-detail-value">
                            {item.value}
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>
                )
              })}
            </dl>

            <a
              href={contactDetails.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className="contact-whatsapp"
            >
              <MessageCircle aria-hidden="true" strokeWidth={1.75} />
              {contactDetails.whatsapp.label}
            </a>

            {isEnquiry && (
              <div className="contact-next">
                <h3 className="contact-next-title">
                  {schoolEnquiry.sections.nextHeading}
                </h3>
                <ol className="contact-next-list">
                  {schoolEnquiry.sections.nextSteps.map((step, index) => (
                    <li key={step} className="contact-next-item">
                      <span aria-hidden="true" className="contact-next-number">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
