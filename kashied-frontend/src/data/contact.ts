import type { SelectOption } from './options'

export const contactPage = {
  intro: {
    eyebrow: 'Contact',
    title: "Let's talk about learning.",
    description:
      "Questions about early access, school workshops or onboarding IB/IGCSE? Send us a message and tell us whether you're writing as a school or a student.",
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    description: 'Quick answers to common questions from students and schools.',
  },
}

export const contactSection = {
  eyebrow: 'Contact',
  heading: "Let's talk",
  subtitle:
    'Questions about early access, workshops or IB/IGCSE onboarding? Tell us how we can help.',
  replyNote: 'We usually reply within 24 hours.',
}

export const contactFormCopy = {
  toggleLegend: "I'm reaching out as",
  labels: {
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    schoolName: 'School name',
    role: 'Role',
    className: 'Class',
    course: 'Course / Interest',
    message: 'Message',
  },
  placeholders: {
    name: 'Your full name',
    email: 'you@example.com',
    phone: '+91 98765 43210',
    schoolName: 'Search or type your school name',
    role: 'Select your role',
    className: 'Select class',
    course: 'Select course or interest',
    message: 'How can we help?',
  },
  submit: 'Send message',
  sending: 'Sending…',
  sent: 'Message sent',
  error: 'Something went wrong while sending. Please try again.',
  retry: 'Retry',
  success: {
    title: 'Message sent',
    reset: 'Send another message',
  },
}

export type ContactType = 'school' | 'student'

export const contactTabs: { value: ContactType; label: string }[] = [
  { value: 'school', label: "I'm a school" },
  { value: 'student', label: "I'm a student" },
]

export const studentInterests: SelectOption[] = [
  { value: 'IB', label: 'IB' },
  { value: 'IGCSE', label: 'IGCSE' },
  { value: 'Skills', label: 'Skills' },
  { value: 'Not sure yet', label: 'Not sure yet' },
]

export const contactRoles: SelectOption[] = [
  { value: 'Principal', label: 'Principal' },
  { value: 'Vice Principal', label: 'Vice Principal' },
  { value: 'Coordinator', label: 'Coordinator' },
  { value: 'Teacher', label: 'Teacher' },
  { value: 'Administrator', label: 'Administrator' },
  { value: 'Other', label: 'Other' },
]

export const classOptions: SelectOption[] = [
  { value: 'Class 6', label: 'Class 6' },
  { value: 'Class 7', label: 'Class 7' },
  { value: 'Class 8', label: 'Class 8' },
  { value: 'Class 9', label: 'Class 9' },
  { value: 'Class 10', label: 'Class 10' },
  { value: 'Class 11', label: 'Class 11' },
  { value: 'Class 12', label: 'Class 12' },
  { value: 'Other', label: 'Other' },
]

export const schoolSuggestions: SelectOption[] = [
  { value: 'Sunrise Public School', label: 'Sunrise Public School' },
  { value: 'Delhi Public School, Varanasi', label: 'Delhi Public School, Varanasi' },
  { value: "St. Mary's Convent School", label: "St. Mary's Convent School" },
  { value: 'Central Hindu Boys School', label: 'Central Hindu Boys School' },
  { value: 'Little Flower School', label: 'Little Flower School' },
  { value: 'City Montessori School', label: 'City Montessori School' },
  { value: 'Amity International School', label: 'Amity International School' },
  { value: 'The Doon School', label: 'The Doon School' },
]

export type ContactDetailIcon = 'mail' | 'phone' | 'location' | 'hours'

export interface ContactDetail {
  icon: ContactDetailIcon
  label: string
  value: string
  href?: string
}

export const contactDetails: {
  heading: string
  blurb: string
  items: ContactDetail[]
  whatsapp: { label: string; href: string }
} = {
  heading: 'Contact details',
  blurb: 'Prefer to reach out directly? Use the details below.',
  items: [
    {
      icon: 'mail',
      label: 'Email',
      value: 'hello@kashied.com',
      href: 'mailto:hello@kashied.com',
    },
    {
      icon: 'phone',
      label: 'Phone',
      value: '+91 98765 43210',
      href: 'tel:+919876543210',
    },
    { icon: 'location', label: 'Location', value: 'Varanasi, Uttar Pradesh, India' },
    { icon: 'hours', label: 'Hours', value: 'Mon–Sat, 10:00–18:00 IST' },
  ],
  whatsapp: {
    label: 'Chat on WhatsApp',
    href: 'https://wa.me/919876543210',
  },
}
