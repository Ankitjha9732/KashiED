// content to be confirmed by the KashiED team

import type { LucideIcon } from 'lucide-react'

export interface Course {
  id: string
  title: string
  group: string
  level: string
  description: string
  plannedTopics: string[]
  icon: LucideIcon
}
