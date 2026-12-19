export type HowItWorksTrackId = 'students' | 'schools'

export type HowItWorksTint = 'blue' | 'cyan' | 'purple'

export type HowItWorksIconKey =
  | 'compass'
  | 'library'
  | 'bell'
  | 'clipboard'
  | 'users'
  | 'school'

export interface HowItWorksStep {
  number: string
  icon: HowItWorksIconKey
  title: string
  description: string
  tint: HowItWorksTint
}

export interface HowItWorksTrack {
  id: HowItWorksTrackId
  tabLabel: string
  steps: HowItWorksStep[]
  note: string
  ctaLabel: string
  ctaTo: string
}

export const howItWorksCopy = {
  label: 'How it works',
  heading: 'Start in three simple steps',
  description:
    'The same clear path, whether you are a student or a school.',
  tablistLabel: 'Choose your path',
} as const

export const howItWorksTracks: HowItWorksTrack[] = [
  {
    id: 'students',
    tabLabel: 'For students',
    note: 'Early access is free to join.',
    ctaLabel: 'Join the waitlist',
    ctaTo: '/contact?type=student',
    steps: [
      {
        number: '1',
        icon: 'compass',
        title: 'Choose your path',
        description:
          'Pick IGCSE, IB or a skill course that fits where you are right now.',
        tint: 'blue',
      },
      {
        number: '2',
        icon: 'library',
        title: 'Explore the courses',
        description:
          'Browse lessons by grade and subject, and see what each course covers.',
        tint: 'cyan',
      },
      {
        number: '3',
        icon: 'bell',
        title: 'Join the waitlist',
        description:
          'Get early access and a message from us the day your courses open.',
        tint: 'purple',
      },
    ],
  },
  {
    id: 'schools',
    tabLabel: 'For schools',
    note: 'No commitment to start the conversation.',
    ctaLabel: 'Talk to us',
    ctaTo: '/contact?type=school',
    steps: [
      {
        number: '1',
        icon: 'clipboard',
        title: 'Tell us your goal',
        description:
          'Share whether you want to offer IB or IGCSE and where your school stands today.',
        tint: 'blue',
      },
      {
        number: '2',
        icon: 'users',
        title: 'Plan with our team',
        description:
          'We review readiness and plan teacher training together with you.',
        tint: 'cyan',
      },
      {
        number: '3',
        icon: 'school',
        title: 'Launch with support',
        description:
          'We help you set up the curriculum and stay with you after launch.',
        tint: 'purple',
      },
    ],
  },
]
