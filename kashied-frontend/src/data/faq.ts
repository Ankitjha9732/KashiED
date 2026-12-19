export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const faq: FaqItem[] = [
  {
    id: 'what-is-kashied',
    question: 'What is KashiED?',
    answer:
      'KashiED is an educational platform for students and schools. We are building structured IGCSE and IB study material, practical upskilling courses, and hands-on workshops for Indian schools.',
  },
  {
    id: 'material-availability',
    question: 'Is the course material available now?',
    answer:
      "We are preparing IGCSE, IB and skills courses for launch. Join the early-access list on the For Students page and we'll let you know when your course opens.",
  },
  {
    id: 'which-schools',
    question: 'Which schools does KashiED work with?',
    answer:
      'We work with Indian schools that want to run hands-on skill workshops on campus or onboard an international curriculum such as IB or IGCSE.',
  },
  {
    id: 'onboarding-support',
    question: 'How does KashiED help schools onboard IB or IGCSE?',
    answer:
      'We support your school through an audit, teacher training, curriculum setup and ongoing support, tailored to whether you choose IB or IGCSE.',
  },
  {
    id: 'early-access',
    question: 'How do I join the early-access list?',
    answer:
      'Use the waitlist form on the For Students page and tell us your grade and interest. You can also send us a message on this page.',
  },
  {
    id: 'response',
    question: 'How do I get the fastest reply?',
    answer:
      'Include a few details about what you need — for schools, your city and workshop or curriculum interest help us respond usefully. We reply by email.',
  },
]
