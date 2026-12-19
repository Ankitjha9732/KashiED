import type { CurriculumIcon, OptionFact } from './curricula'

export type SchoolAssociationId = 'ib' | 'igcse'

export interface SchoolAssociation {
  id: SchoolAssociationId
  name: string
  icon: CurriculumIcon
  meta: string
  fullName: string
  tagline: string
  description: string
  support: OptionFact[]
  chips: string[]
}

export const schoolsPage = {
  eyebrow: 'For schools',
  title: 'Which international curriculum should your school offer?',
  description:
    'Choose the programme you are considering. We will show what a KashiED association includes, then you can continue to a short enquiry.',
  enterLabel: 'Enter',
}

export const schoolAssociationNames: Record<SchoolAssociationId, string> = {
  ib: 'IB',
  igcse: 'IGCSE',
}

export const schoolEnquiryPage = {
  back: 'Back to schools',
  label: 'School enquiry',
  titles: {
    ib: 'Enquire about IB association',
    igcse: 'Enquire about IGCSE association',
  },
  subtitles: {
    ib: 'Tell us about your school and we will get back to you about bringing IB to it.',
    igcse:
      'Tell us about your school and we will get back to you about bringing IGCSE to it.',
  },
}

export const schoolEnquiry = {
  associationLabel: 'Interested in',
  associationOptions: [
    { value: 'ib', label: 'IB' },
    { value: 'igcse', label: 'IGCSE' },
  ] as { value: SchoolAssociationId; label: string }[],
  sections: {
    formHeading: 'School enquiry form',
    nextHeading: 'What happens next',
    nextSteps: [
      'We review your school profile and current curriculum.',
      'Our partnerships team calls you within two working days.',
      'We share a tailored plan for taking the association forward.',
    ],
  },
  labels: {
    schoolName: 'School name',
    name: 'Your name',
    role: 'Role',
    email: 'Email',
    phone: 'Phone (optional)',
    city: 'City',
    message: 'Message',
  },
  placeholders: {
    schoolName: 'Search or type your school name',
    name: 'Your full name',
    role: 'Select your role',
    email: 'you@school.edu',
    phone: '+91 98765 43210',
    city: 'e.g. Varanasi',
    message: 'Tell us about your school and what you are looking for.',
  },
  errors: {
    schoolName: 'Please enter your school name.',
    nameRequired: 'Please enter your name.',
    nameMin: 'Name must be at least 2 characters.',
    emailRequired: 'Please enter your email.',
    emailInvalid: 'Enter a valid email address.',
    phoneInvalid: 'Enter a valid phone number.',
    messageRequired: 'Please add a short message.',
  },
  submit: 'Send enquiry',
  sending: 'Sending…',
  sent: 'Enquiry sent',
  error: 'Something went wrong while sending. Please try again.',
  retry: 'Retry',
  note: 'Our school partnerships team usually replies within two working days.',
  success: {
    title: 'Thanks, we have your enquiry',
    body: (association: string) =>
      `We will get back to you about the ${association} association.`,
    backToSchools: 'Back to schools',
    goHome: 'Go to home',
  },
}

export const schoolAssociations: SchoolAssociation[] = [
  {
    id: 'ib',
    name: 'Associate with IB',
    icon: 'orbit',
    meta: 'DP1 and DP2',
    fullName: 'IB Diploma Programme',
    tagline: 'Prepare your school for inquiry-led DP1 and DP2 teaching.',
    description:
      'KashiED works alongside your academic team to assess readiness, train teachers and set up the Diploma Programme without disrupting current classes.',
    support: [
      { label: 'Audit', value: 'Readiness review' },
      { label: 'Teacher training', value: 'DP workshops' },
      { label: 'Curriculum setup', value: 'Scope and sequence' },
      { label: 'Ongoing support', value: 'Year-round advisor' },
    ],
    chips: ['Readiness report', 'Trained faculty', 'Aligned timetable', 'Dedicated advisor'],
  },
  {
    id: 'igcse',
    name: 'Associate with IGCSE',
    icon: 'box',
    meta: 'Grades 9 and 10',
    fullName: 'International General Certificate of Secondary Education',
    tagline: 'Add a globally recognised secondary programme, subject by subject.',
    description:
      'KashiED helps your school plan subject choices, prepare teachers for the exam style and build a timetable that fits your existing Grades 9 and 10.',
    support: [
      { label: 'Audit', value: 'Subject readiness' },
      { label: 'Teacher training', value: 'Exam technique' },
      { label: 'Curriculum setup', value: 'Subject planning' },
      { label: 'Ongoing support', value: 'Termly review' },
    ],
    chips: ['Subject audit', 'Teacher briefings', 'Exam calendar', 'Termly reviews'],
  },
]
