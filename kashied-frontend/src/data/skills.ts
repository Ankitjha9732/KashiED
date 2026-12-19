// draft outline, content to be confirmed by the KashiED team

import {
  ChartColumn,
  Cpu,
  Landmark,
  MessagesSquare,
  Mic,
  PiggyBank,
  Rocket,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { buildModules, type Course, type CourseModule } from './courses'

export type SkillCategory = 'Technology' | 'Business' | 'Communication'

export interface SkillCourse {
  id: string
  title: string
  category: SkillCategory
  audience: string
  description: string
  plannedTopics: string[]
  image: string
  imageAlt: string
  status: 'coming-soon'
  icon: LucideIcon
  modules: CourseModule[]
}

export const skillCategories: SkillCategory[] = [
  'Technology',
  'Business',
  'Communication',
]

export const skillsPage = {
  contextLabel: 'Track',
  contextValue: 'Upskill',
  short: 'UP',
}

export const upskillCopy = {
  catalog: {
    label: 'Upskill',
    heading: 'Skills in preparation',
    description:
      'A planned set of practical skill courses for students. Browse what is in preparation and join the waitlist for the ones that interest you.',
    searchLabel: 'Search planned courses',
    searchPlaceholder: 'Search planned courses',
    clearSearch: 'Clear search',
    allCategories: 'All',
    categoryAria: 'Filter courses by category',
    clearFilters: 'Clear filters',
    results: (count: number) =>
      `${count} planned ${count === 1 ? 'course' : 'courses'}`,
    emptyTitle: 'No planned courses match those filters',
    emptyBody: 'Try a different search term or choose another category.',
    topicsAria: 'Planned topics',
  },
  dashboard: {
    eyebrow: 'Upskill',
    heading: 'Courses in preparation',
    description:
      'Browse the skill courses we are planning. Join a waitlist and we will let you know when a course opens.',
    openCourse: (title: string) => `View planned course: ${title}`,
  },
  detail: {
    breadcrumbLabel: 'Breadcrumb',
    breadcrumbRoot: 'Upskill',
    courseLabel: 'Planned course',
    aboutTitle: 'About this course',
    plannedTopicsTitle: 'Planned topics',
    plannedTopicsHint:
      'Topics are planned and may change as the course is developed.',
    audienceTitle: 'Who it is for',
    comingSoon: 'Coming soon',
    statusLabel: 'Course status',
    notice:
      'This course is in preparation. Topics, schedule, duration and format will be announced.',
    summaryTitle: 'Course summary',
    joinWaitlist: 'Join waitlist',
    share: 'Copy course link',
    shareCopied: 'Course link copied',
    shareFailed: 'Could not copy the link',
    favoriteAdd: 'Add to favourites',
    favoriteRemove: 'Remove from favourites',
    moreCourses: 'More courses',
  },
  waitlist: {
    eyebrow: 'Planned course',
    description:
      'Leave your details and we will let you know when this course opens.',
    successBody: (name: string, email: string) =>
      `Thanks, ${name}. We will email ${email} when this course opens.`,
  },
}

const skillCourseDrafts: Array<Omit<SkillCourse, 'modules'>> = [
  {
    id: 'ai-ml',
    title: 'AI & ML',
    icon: Cpu,
    category: 'Technology',
    audience: 'Students who want an early look at how AI and machine learning work.',
    description:
      'An introductory course planned around how modern AI works and how models learn from data.',
    plannedTopics: [
      'How AI and machine learning differ',
      'How machines learn from examples',
      'Preparing and checking a simple dataset',
      'Training and testing a basic model',
      'Where AI appears in everyday tools',
    ],
    image: '/images/courses/ai-ml.webp',
    imageAlt: 'Laptop screen showing code and a data grid during a coding session',
    status: 'coming-soon',
  },
  {
    id: 'financial-skills',
    title: 'Financial Skills',
    icon: Landmark,
    category: 'Business',
    audience: 'Students who want practical money habits for everyday life.',
    description:
      'A planned introduction to budgeting, saving and understanding how everyday finance works.',
    plannedTopics: [
      'Building a simple budget',
      'Needs, wants and spending choices',
      'How saving and interest work',
      'Understanding borrowing and credit',
      'Setting a short-term money goal',
    ],
    image: '/images/courses/financial-skills.webp',
    imageAlt: 'Calculator, notebook and pencil on a desk beside a small plant',
    status: 'coming-soon',
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    icon: Rocket,
    category: 'Business',
    audience: 'Students who want to explore turning an idea into a small, testable project.',
    description:
      'A planned, hands-on course on shaping an idea, talking to potential users and testing a small offer.',
    plannedTopics: [
      'Finding a problem worth solving',
      'Talking to potential users',
      'Sketching a simple business model',
      'Testing a small offer',
      'Reviewing feedback and deciding what to change',
    ],
    image: '/images/courses/entrepreneurship.webp',
    imageAlt: 'A team discussing ideas around a whiteboard in an office',
    status: 'coming-soon',
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking',
    icon: Mic,
    category: 'Communication',
    audience: 'Students who want to feel more comfortable speaking in front of others.',
    description:
      'A planned course on organising a short talk and speaking with clarity and confidence.',
    plannedTopics: [
      'Structuring a short talk',
      'Opening with a clear point',
      'Using voice, pace and body language',
      'Managing nerves before speaking',
      'Giving and receiving useful feedback',
    ],
    image: '/images/courses/public-speaking.webp',
    imageAlt: 'A student speaking at a podium in a classroom',
    status: 'coming-soon',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    icon: Users,
    category: 'Business',
    audience: 'Students who want to lead small teams and projects with clarity and care.',
    description:
      'A planned introduction to setting direction, running simple meetings and supporting a team.',
    plannedTopics: [
      'Setting a shared goal',
      'Sharing tasks and roles fairly',
      'Running a short, useful meeting',
      'Listening and including others',
      'Giving feedback that helps',
    ],
    image: '/images/courses/leadership.webp',
    imageAlt: 'A team seated around a conference table during a meeting',
    status: 'coming-soon',
  },
  {
    id: 'communication',
    title: 'Communication',
    icon: MessagesSquare,
    category: 'Communication',
    audience: 'Students who want to listen better, write clearer messages and work well with others.',
    description:
      'A planned course on everyday communication, from active listening to clearer messages and respectful conversations.',
    plannedTopics: [
      'Active listening and checking understanding',
      'Writing short, clear messages',
      'Adapting tone to the situation',
      'Handling disagreements respectfully',
      'Sharing updates in a team',
    ],
    image: '/images/courses/communication.webp',
    imageAlt: 'Two schoolgirls in uniform talking to each other',
    status: 'coming-soon',
  },
  {
    id: 'data-literacy',
    title: 'Data Literacy',
    icon: ChartColumn,
    category: 'Technology',
    audience: 'Students who want to read charts and question numbers with more confidence.',
    description:
      'A planned course on making sense of data in school, news and everyday life.',
    plannedTopics: [
      'Reading tables and common charts',
      'Averages, ranges and outliers',
      'Spotting misleading charts',
      'Summarising a dataset in plain language',
      'Presenting findings clearly',
    ],
    image: '/images/courses/data-literacy.webp',
    imageAlt: 'Laptop screen displaying charts and a data dashboard',
    status: 'coming-soon',
  },
  {
    id: 'personal-finance-teens',
    title: 'Personal Finance for Teens',
    icon: PiggyBank,
    category: 'Business',
    audience: 'Teenagers who want to manage their own money and plan ahead.',
    description:
      'A planned, practical course on everyday money skills for teenagers, from pocket money to first earnings.',
    plannedTopics: [
      'Managing pocket money and small earnings',
      'Setting and tracking a savings goal',
      'Payments, passwords and online safety',
      'Planning for a purchase without borrowing',
      'Knowing when to ask for advice',
    ],
    image: '/images/courses/personal-finance-teens.webp',
    imageAlt: 'A person holding a glass jar with the word savings written on it',
    status: 'coming-soon',
  },
]

const draftLessons: Record<string, Record<string, string[]>> = {
  'ai-ml': {
    'How AI and machine learning differ': [
      'How AI and machine learning differ',
      'Where AI appears in everyday tools',
      'How machines learn from examples',
    ],
  },
}

export const skillCourses: SkillCourse[] = skillCourseDrafts.map((course) => ({
  ...course,
  modules: buildModules(course.plannedTopics, draftLessons[course.id]),
}))

export const skillDashboardCourses: Course[] = skillCourses.map((course) => ({
  id: course.id,
  title: course.title,
  group: course.category,
  level: '',
  description: course.description,
  audience: course.audience,
  plannedTopics: course.plannedTopics,
  modules: course.modules,
  icon: course.icon,
}))
