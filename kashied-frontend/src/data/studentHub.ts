import { skillCategories, skillCourses } from './skills'

export type StudentHubIllustration = 'isometric' | 'speech'

export interface StudentPath {
  id: string
  meta: string
  title: string
  description: string
  href: string
  illustration: StudentHubIllustration
  illustrationLabel: string
  tags: string[]
}

export interface StudentHubContent {
  eyebrow: string
  heading: string
  description: string
  paths: StudentPath[]
}

export const studentHub: StudentHubContent = {
  eyebrow: 'For students',
  heading: 'Choose your next step',
  description:
    'Study an international curriculum or explore practical skill courses in preparation.',
  paths: [
    {
      id: 'curriculum',
      meta: 'IGCSE · IB · 18 courses',
      title: 'International curriculum',
      description:
        'IGCSE and IB courses with exam-focused lessons, past-paper practice and tutor support.',
      href: '/curriculum',
      illustration: 'isometric',
      illustrationLabel:
        'Line drawing of an isometric cube, a smaller offset cube and a triangular prism',
      tags: ['IGCSE', 'IB'],
    },
    {
      id: 'upskill',
      meta: `${skillCourses.length} planned courses · Coming soon`,
      title: 'Upskill',
      description:
        'Planned practical skill courses in AI, finance, communication and leadership for everyday use.',
      href: '/upskill',
      illustration: 'speech',
      illustrationLabel:
        'Line drawing of a speech bubble with three text lines beside a small arc and two dots',
      tags: skillCategories,
    },
  ],
}
