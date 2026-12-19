import ContactSection from '@/components/contact/ContactSection'
import FaqList from '@/components/contact/FaqList'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { contactPage } from '@/data/contact'
import { faq } from '@/data/faq'

function Contact() {
  return (
    <div className="bg-white">
      <ContactSection />

      <section
        aria-labelledby="faq-heading"
        className="mx-auto w-full max-w-3xl px-6 py-20 sm:py-24"
      >
        <Reveal>
          <SectionHeading
            id="faq-heading"
            align="center"
            eyebrow={contactPage.faq.eyebrow}
            title={contactPage.faq.title}
            description={contactPage.faq.description}
          />
          <FaqList items={faq} />
        </Reveal>
      </section>
    </div>
  )
}

export default Contact
