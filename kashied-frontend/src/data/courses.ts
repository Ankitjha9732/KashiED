// draft outline, content to be confirmed by the KashiED team

import type { LucideIcon } from 'lucide-react'

export interface CourseModule {
  id: string
  title: string
  lessons?: string[]
}

export interface Course {
  id: string
  title: string
  group: string
  level: string
  description: string
  audience?: string
  plannedTopics: string[]
  modules: CourseModule[]
  icon: LucideIcon
}

function moduleId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function buildModules(
  topics: string[],
  lessons: Record<string, string[]> = {},
): CourseModule[] {
  return topics.map((title) => ({
    id: moduleId(title),
    title,
    ...(lessons[title] ? { lessons: lessons[title] } : {}),
  }))
}

export function withModules(
  course: Omit<Course, 'modules'>,
  lessons?: Record<string, string[]>,
): Course {
  return { ...course, modules: buildModules(course.plannedTopics, lessons) }
}
