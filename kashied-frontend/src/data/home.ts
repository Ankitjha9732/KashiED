import { skillCourses } from './skills'

export type CtaVariant = 'primary' | 'ink' | 'outline'

export interface CtaAction {
  label: string
  to: string
  variant: CtaVariant
}

export interface LandingCta {
  label: string
  to: string
  variant: 'ink' | 'outline'
}

export const navigationCopy = {
  skipLink: 'Skip to content',
  primaryLabel: 'Main',
  mobileLabel: 'Menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  getStarted: 'Get started',
  homeLabel: 'KashiED home',
} as const

export const hero: {
  headline: string[]
  description: string
  actions: LandingCta[]
  chips: string[]
} = {
  headline: ['Learn globally', 'without any', 'borders'],
  description:
    'KashiED brings IGCSE and IB study material, practical skill courses and school partnerships together, so students and schools in India can find the right direction.',
  actions: [
    { label: 'For Students', to: '/students', variant: 'ink' },
    { label: 'For Schools', to: '/schools', variant: 'outline' },
  ],
  chips: ['IGCSE', 'IB', 'Skill courses'],
}

export interface BentoStatCopy {
  value: number
  labelLines: string[]
}

export interface BentoCommunityAvatar {
  initials: string
  tone: 'azure' | 'cyan' | 'navy'
}

export const bentoCopy: {
  illustrationAlt: string
  stat: BentoStatCopy
  skills: BentoStatCopy
  schools: { title: string; caption: string; to: string }
  chat: {
    first: string
    second: string
    transcript: string
  }
  community: {
    caption: string
    to: string
    avatars: BentoCommunityAvatar[]
  }
} = {
  illustrationAlt: 'A student studying on a laptop',
  stat: {
    value: 2,
    labelLines: ['international curricula,', 'IGCSE and IB'],
  },
  skills: {
    value: skillCourses.length,
    labelLines: ['planned skill courses'],
  },
  schools: {
    title: 'For schools',
    caption: 'IB / IGCSE onboarding',
    to: '/schools',
  },
  chat: {
    first: "Hey! I'm starting IGCSE next year.",
    second: 'We have your courses ready.',
    transcript:
      'Chat preview: Hey, I am starting IGCSE next year. We have your courses ready.',
  },
  community: {
    caption: 'join the early-access waitlist',
    to: '/contact',
    avatars: [
      { initials: 'AR', tone: 'azure' },
      { initials: 'MK', tone: 'cyan' },
      { initials: 'SN', tone: 'navy' },
    ],
  },
}

export const languageCopy: {
  label: string
  menuLabel: string
  current: string
  options: Array<{
    id: string
    label: string
    state: 'selected' | 'soon'
    trailing?: string
  }>
} = {
  label: 'Language',
  menuLabel: 'Choose a language',
  current: 'EN',
  options: [
    { id: 'en', label: 'English', state: 'selected' },
    { id: 'hi', label: 'Hindi', state: 'soon', trailing: 'Soon' },
  ],
}

export const closingCta: {
  title: string
  description: string
  actions: CtaAction[]
} = {
  title: 'Ready to take the next step?',
  description:
    'Join our early-access list as a student, or talk to us about bringing KashiED to your school.',
  actions: [
    { label: 'Talk to us', to: '/contact', variant: 'primary' },
    { label: 'For Students', to: '/students', variant: 'outline' },
  ],
}
