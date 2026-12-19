import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { contactDetails } from '@/data/contact'
import type { ContactDetailIcon } from '@/data/contact'
import { footerCopy, footerLinkGroups } from '@/data/footer'

const contactIcons: Record<ContactDetailIcon, LucideIcon> = {
  mail: Mail,
  phone: Phone,
  location: MapPin,
  hours: Clock,
}

const currentYear = new Date().getFullYear()

interface AnimatedColumnProps {
  children: ReactNode
  index: number
  className?: string
}

function AnimatedColumn({ children, index, className = '' }: AnimatedColumnProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.06 }}
    >
      {children}
    </motion.div>
  )
}

function Footer() {
  const reduceMotion = useReducedMotion()

  function backToTop() {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="mt-auto w-full border-t border-footer-line bg-footer-bg font-jakarta text-ink">
      <div className="mx-auto w-full max-w-6xl px-5 pb-0 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          <AnimatedColumn index={0} className="lg:col-span-5">
            <p className="font-sora text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
              {footerCopy.brand.name}
              <span aria-hidden="true" className="text-cyan">
                .
              </span>
            </p>
            <p className="mt-4 max-w-[340px] text-[15px] leading-[1.6] text-slate">
              {footerCopy.brand.tagline}
            </p>

            <Link
              to={footerCopy.cta.to}
              className="footer-focus group mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              {footerCopy.cta.label}
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <ul className="mt-7 space-y-3">
              {footerCopy.contactDetailIcons.map((icon) => {
                const item = contactDetails.items.find((detail) => detail.icon === icon)
                if (!item) return null
                const Icon = contactIcons[icon]

                return (
                  <li key={item.label} className="flex items-center gap-3 text-sm text-slate">
                    <Icon
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 text-ink"
                    />
                    {item.href ? (
                      <a
                        href={item.href}
                        className="footer-focus rounded-sm hover:text-ink hover:underline hover:underline-offset-4"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </AnimatedColumn>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 lg:col-span-7 lg:grid-cols-3 lg:gap-x-12">
            {footerLinkGroups.map((group, groupIndex) => (
              <AnimatedColumn key={group.label} index={groupIndex + 1}>
                <nav aria-label={group.ariaLabel}>
                  <h2 className="font-sora text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                    {group.label}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="footer-focus group relative inline-block text-[15px] leading-6 text-ink/85 transition-colors duration-200 hover:text-ink"
                        >
                          {link.label}
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </AnimatedColumn>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-footer-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate">
            {footerCopy.copyright.prefix} {currentYear} {footerCopy.copyright.name}
          </p>
          <button
            type="button"
            aria-label={footerCopy.backToTop}
            onClick={backToTop}
            className="footer-focus grid h-10 w-10 shrink-0 place-items-center rounded-full border border-footer-line text-ink transition-transform duration-200 hover:-translate-y-1"
          >
            <ArrowUp aria-hidden="true" size={16} strokeWidth={1.75} />
          </button>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-14 select-none overflow-hidden"
          style={{ fontSize: 'clamp(72px, 17vw, 240px)', height: '0.7em' }}
        >
          <span className="block whitespace-nowrap text-center font-sora text-[1em] font-bold leading-[0.85] tracking-[-0.04em] text-ink/[0.06]">
            {footerCopy.brand.name}
          </span>
          <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-footer-bg" />
        </div>
      </div>
    </footer>
  )
}

export default Footer
