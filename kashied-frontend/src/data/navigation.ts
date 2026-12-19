export interface NavLinkItem {
  label: string
  to: string
}

export const navLinks: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'For Students', to: '/students' },
  { label: 'For Schools', to: '/schools' },
  { label: 'Contact', to: '/contact' },
]

export const pageTitles: Record<string, string> = {
  '/': 'KashiED — Learn globally without any borders',
  '/features': 'Features — KashiED',
  '/students': 'For Students — KashiED',
  '/curriculum': 'Choose a curriculum — KashiED',
  '/curriculum/igcse': 'IGCSE courses — KashiED',
  '/curriculum/ib': 'IB courses — KashiED',
  '/upskill': 'Planned upskill courses — KashiED',
  '/upskill/dashboard': 'All planned upskill courses — KashiED',
  '/schools': 'For Schools — KashiED',
  '/schools/enquiry': 'School enquiry — KashiED',
  '/contact': 'Contact — KashiED',
}

export const pageDescriptions: Record<string, string> = {
  '/': 'KashiED brings IGCSE and IB study material, practical skill courses and school partnerships together for students and schools in India.',
  '/features':
    'Three ways KashiED helps: International Curriculum prep for IGCSE and IB, Upskill Yourself with planned skill courses, and For Schools workshops and onboarding.',
  '/students':
    'Study IGCSE or IB with KashiED, or explore planned skill courses in AI, finance, entrepreneurship and public speaking.',
  '/curriculum':
    'Choose between IGCSE and IB study material on KashiED and preview the classes and courses available.',
  '/schools':
    'Hands-on skill workshops and IB / IGCSE onboarding support for Indian schools.',
  '/schools/enquiry':
    'Tell us about your school to start an IB or IGCSE association enquiry with KashiED.',
  '/contact': 'Talk to the KashiED team about courses, school workshops or onboarding.',
}

export const site = {
  name: 'KashiED',
}
