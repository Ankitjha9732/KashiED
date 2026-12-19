import {
  BookOpen,
  Brain,
  GraduationCap,
  Mic,
  Rocket,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavSubItem {
  label: string
  href: string
  description: string
  icon: LucideIcon
}

export interface NavGroup {
  title: string
  items: NavSubItem[]
}

export interface NavItem {
  label: string
  href: string
  match?: string[]
  groups?: NavGroup[]
}

export const navItems: NavItem[] = [
  { label: 'Features', href: '/features' },
  {
    label: 'For Students',
    href: '/students',
    match: ['/students', '/curriculum', '/upskill'],
    groups: [
      {
        title: 'International Curriculum',
        items: [
          {
            label: 'IGCSE',
            href: '/curriculum/igcse',
            description: 'Structured Grade 9–10 courses',
            icon: BookOpen,
          },
          {
            label: 'IB',
            href: '/curriculum/ib',
            description: 'DP1 and DP2 course dashboard',
            icon: GraduationCap,
          },
        ],
      },
      {
        title: 'Upskill',
        items: [
          {
            label: 'AI & ML',
            href: '/upskill?cat=technology',
            description: 'Planned introduction to AI and ML',
            icon: Brain,
          },
          {
            label: 'Financial Skills',
            href: '/upskill?cat=business',
            description: 'Planned course on everyday money skills',
            icon: Wallet,
          },
          {
            label: 'Entrepreneurship',
            href: '/upskill?cat=business',
            description: 'Planned course on testing an idea',
            icon: Rocket,
          },
          {
            label: 'Public Speaking',
            href: '/upskill?cat=communication',
            description: 'Planned course on speaking clearly',
            icon: Mic,
          },
        ],
      },
    ],
  },
  {
    label: 'For Schools',
    href: '/schools',
    groups: [
      {
        title: 'Onboard a Curriculum',
        items: [
          {
            label: 'IB',
            href: '/schools?assoc=ib',
            description: 'Explore an IB association',
            icon: GraduationCap,
          },
          {
            label: 'IGCSE',
            href: '/schools?assoc=igcse',
            description: 'Explore an IGCSE association',
            icon: BookOpen,
          },
        ],
      },
    ],
  },
  { label: 'Contact', href: '/contact' },
]
