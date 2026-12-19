import { skillCourses } from './skills'

export type FeatureTint = 'blue' | 'cyan' | 'navy'

export type FeatureIllustrationKey = 'books' | 'staircase' | 'school'

export interface Feature {
  id: string
  number: string
  audience: string
  title: string
  description: string
  stat: string
  href: string
  tint: FeatureTint
  illustration: FeatureIllustrationKey
  illustrationAlt: string
}

export const featureSectionCopy: {
  label: string
  heading: string
  description: string
  exploreLabel: string
} = {
  label: 'What we offer',
  heading: 'Three ways to find your direction',
  description:
    'Preparing for IGCSE or IB, building new skills, or bringing a curriculum to your school? Start here.',
  exploreLabel: 'Explore',
}

export const featurePageCopy: {
  label: string
  heading: string
} = {
  label: 'Features',
  heading: 'Three ways KashiED helps',
}

export const features: Feature[] = [
  {
    id: 'curriculum',
    number: '01',
    audience: 'For students · Curriculum',
    title: 'International Curriculum',
    description:
      'Organised IGCSE and IB study material, sorted by grade and subject.',
    stat: '2 curricula',
    href: '/curriculum',
    tint: 'blue',
    illustration: 'books',
    illustrationAlt: 'A stack of three books with a globe and a graduation cap',
  },
  {
    id: 'upskill',
    number: '02',
    audience: 'For students · Skills',
    title: 'Upskill Yourself',
    description:
      'Planned practical skill courses in AI, finance, entrepreneurship and public speaking.',
    stat: `${skillCourses.length} planned courses`,
    href: '/upskill',
    tint: 'cyan',
    illustration: 'staircase',
    illustrationAlt:
      'A figure climbing a three-step staircase toward a flag on the top step',
  },
  {
    id: 'schools',
    number: '03',
    audience: 'For schools · Onboarding',
    title: 'For Schools',
    description:
      'Hands-on support to bring IB or IGCSE to your school, from audit to training.',
    stat: 'IB / IGCSE',
    href: '/schools',
    tint: 'navy',
    illustration: 'school',
    illustrationAlt:
      'A school building with a pediment, four columns and a check badge',
  },
]
