import type { ContactDetailIcon } from './contact'

export interface FooterLink {
  label: string
  to: string
}

export interface FooterLinkGroup {
  label: string
  ariaLabel: string
  links: FooterLink[]
}

export const footerCopy = {
  brand: {
    name: 'KashiED',
    tagline:
      'IGCSE and IB study material, skill courses and school partnerships.',
  },
  cta: {
    label: 'Get in touch',
    to: '/contact',
  },
  contactDetailIcons: ['mail', 'location'] as ContactDetailIcon[],
  backToTop: 'Back to top',
  copyright: {
    prefix: '©',
    name: 'KashiED',
  },
}

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    label: 'Explore',
    ariaLabel: 'Footer: Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Features', to: '/features' },
      { label: 'For Students', to: '/students' },
      { label: 'For Schools', to: '/schools' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    label: 'Students',
    ariaLabel: 'Footer: Students',
    links: [
      { label: 'IGCSE', to: '/curriculum/igcse' },
      { label: 'IB', to: '/curriculum/ib' },
      { label: 'Upskill courses', to: '/upskill' },
    ],
  },
  {
    label: 'Schools',
    ariaLabel: 'Footer: Schools',
    links: [
      { label: 'Associate with IB', to: '/schools?assoc=ib' },
      { label: 'Associate with IGCSE', to: '/schools?assoc=igcse' },
      { label: 'School enquiry', to: '/schools' },
    ],
  },
]
