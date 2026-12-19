// draft outline, content to be confirmed by the KashiED team

import {
  Atom,
  BookText,
  Briefcase,
  Code,
  FlaskConical,
  Globe,
  Leaf,
  Lightbulb,
  Sigma,
  TrendingUp,
} from 'lucide-react'
import { withModules, type Course } from './courses'

export type CurriculumIcon = 'box' | 'orbit'

export interface OptionFact {
  label: string
  value: string
}

export interface Curriculum {
  id: 'igcse' | 'ib'
  name: string
  icon: CurriculumIcon
  meta: string
  fullName: string
  tagline: string
  description: string
  facts: OptionFact[]
  chips: string[]
  levels: string[]
  courses: Course[]
}

export const curriculumSelectPage = {
  eyebrow: 'International curriculum',
  title: 'Which international curriculum are you studying?',
  description:
    'Pick the programme you follow so we can open the right course dashboard. You can switch whenever you need to.',
  enterLabel: 'Enter',
}

const draftAudience: Record<string, string> = {
  'igcse-mathematics': 'Students preparing for IGCSE Mathematics',
  'igcse-physics': 'Students preparing for IGCSE Physics',
  'igcse-chemistry': 'Students preparing for IGCSE Chemistry',
  'igcse-biology': 'Students preparing for IGCSE Biology',
  'igcse-english-language': 'Students preparing for IGCSE English Language',
  'igcse-computer-science': 'Students preparing for IGCSE Computer Science',
  'igcse-economics': 'Students preparing for IGCSE Economics',
  'igcse-business-studies': 'Students preparing for IGCSE Business Studies',
  'igcse-geography': 'Students preparing for IGCSE Geography',
  'ib-mathematics-aa': 'Students preparing for IB Mathematics AA',
  'ib-physics': 'Students preparing for IB Physics',
  'ib-chemistry': 'Students preparing for IB Chemistry',
  'ib-biology': 'Students preparing for IB Biology',
  'ib-english-a': 'Students preparing for IB English A',
  'ib-economics': 'Students preparing for IB Economics',
  'ib-business-management': 'Students preparing for IB Business Management',
  'ib-theory-of-knowledge': 'Students preparing for IB Theory of Knowledge',
  'ib-computer-science': 'Students preparing for IB Computer Science',
}

const draftLessons: Record<string, Record<string, string[]>> = {
  'igcse-mathematics': {
    Number: [
      'Fractions, decimals and percentages',
      'Powers and roots',
      'Ratio and proportion',
      'Order of operations',
    ],
  },
  'ib-mathematics-aa': {
    'Number and algebra': ['Sequences and series', 'Exponents and logarithms', 'Binomial theorem'],
  },
}

export const curricula: Curriculum[] = [
  {
    id: 'igcse',
    name: 'IGCSE',
    icon: 'box',
    meta: 'About 14–16',
    fullName: 'International General Certificate of Secondary Education',
    tagline: 'A two-year secondary programme assessed subject by subject.',
    description:
      'IGCSE gives students a broad academic base with wide subject choice and written exams at the end of the programme.',
    facts: [
      { label: 'Ages', value: 'About 14–16' },
      { label: 'Grades', value: '9–10' },
      { label: 'Duration', value: '2 years' },
      { label: 'Assessment', value: 'Subject-by-subject exams' },
    ],
    chips: ['Wide subject choice', 'Core and electives', 'Exam-focused', 'Recognised worldwide'],
    levels: ['Grade 9', 'Grade 10'],
    courses: [
      {
        id: 'igcse-mathematics',
        title: 'Mathematics',
        group: 'Core',
        level: 'Grade 9',
        description: 'Number, algebra, geometry, statistics and probability.',
        plannedTopics: ['Number', 'Algebra', 'Geometry', 'Statistics and Probability'],
        icon: Sigma,
      },
      {
        id: 'igcse-physics',
        title: 'Physics',
        group: 'Sciences',
        level: 'Grade 10',
        description: 'Forces, electricity, waves, energy and space physics.',
        plannedTopics: [
          'Motion and forces',
          'Electricity and magnetism',
          'Waves and light',
          'Energy resources',
          'Space physics',
        ],
        icon: Atom,
      },
      {
        id: 'igcse-chemistry',
        title: 'Chemistry',
        group: 'Sciences',
        level: 'Grade 10',
        description: 'Atoms, bonding, reactions and materials.',
        plannedTopics: [
          'Atoms and bonding',
          'The periodic table',
          'Chemical reactions',
          'Acids, bases and salts',
          'Organic chemistry',
        ],
        icon: FlaskConical,
      },
      {
        id: 'igcse-biology',
        title: 'Biology',
        group: 'Sciences',
        level: 'Grade 9',
        description: 'Cells, body systems, ecology and inheritance.',
        plannedTopics: [
          'Cells and organisation',
          'Biological systems',
          'Ecology',
          'Inheritance and selection',
          'Human physiology',
        ],
        icon: Leaf,
      },
      {
        id: 'igcse-english-language',
        title: 'English Language',
        group: 'Languages',
        level: 'Grade 9',
        description: 'Reading, writing and spoken communication.',
        plannedTopics: [
          'Reading comprehension',
          'Writing for purpose and audience',
          'Grammar and vocabulary',
          'Spoken communication',
        ],
        icon: BookText,
      },
      {
        id: 'igcse-computer-science',
        title: 'Computer Science',
        group: 'Technology',
        level: 'Grade 10',
        description: 'Systems, algorithms, data and programming.',
        plannedTopics: [
          'Data representation',
          'Computer systems',
          'Algorithms and programming',
          'Networks and security',
          'Databases',
        ],
        icon: Code,
      },
      {
        id: 'igcse-economics',
        title: 'Economics',
        group: 'Business',
        level: 'Grade 10',
        description: 'Markets, money and economic decision-making.',
        plannedTopics: [
          'The basic economic problem',
          'Markets and allocation',
          'Money and banking',
          'International trade',
          'Government and the economy',
        ],
        icon: TrendingUp,
      },
      {
        id: 'igcse-business-studies',
        title: 'Business Studies',
        group: 'Business',
        level: 'Grade 9',
        description: 'How businesses plan, operate and grow.',
        plannedTopics: ['Business activity', 'Marketing', 'Operations', 'Finance', 'Human resources'],
        icon: Briefcase,
      },
      {
        id: 'igcse-geography',
        title: 'Geography',
        group: 'Humanities',
        level: 'Grade 9',
        description: 'Places, environments and human systems.',
        plannedTopics: [
          'Population and settlement',
          'Rivers and coasts',
          'Weather and climate',
          'Economic activity',
          'Environmental change',
        ],
        icon: Globe,
      },
    ].map((course) =>
      withModules(
        { ...course, audience: draftAudience[course.id] },
        draftLessons[course.id],
      ),
    ),
  },
  {
    id: 'ib',
    name: 'IB',
    icon: 'orbit',
    meta: 'About 16–19',
    fullName: 'International Baccalaureate Diploma Programme',
    tagline: 'Six subject groups plus the core: TOK, Extended Essay and CAS.',
    description:
      'The IB Diploma Programme is inquiry-led and broad by design, with six subject groups and a core that develops research and reflection.',
    facts: [
      { label: 'Ages', value: 'About 16–19' },
      { label: 'Grades', value: '11–12' },
      { label: 'Duration', value: '2 years' },
      { label: 'Structure', value: 'Six groups plus core' },
    ],
    chips: ['Six subject groups', 'Theory of Knowledge', 'Extended Essay', 'CAS'],
    levels: ['DP1', 'DP2'],
    courses: [
      {
        id: 'ib-mathematics-aa',
        title: 'Mathematics AA',
        group: 'Mathematics',
        level: 'DP1',
        description: 'Analysis, algebra, calculus and statistics.',
        plannedTopics: [
          'Number and algebra',
          'Functions and calculus',
          'Geometry and trigonometry',
          'Statistics and probability',
        ],
        icon: Sigma,
      },
      {
        id: 'ib-physics',
        title: 'Physics',
        group: 'Sciences',
        level: 'DP2',
        description: 'Mechanics, electricity, waves and energy.',
        plannedTopics: [
          'Mechanics',
          'Thermal physics',
          'Waves',
          'Electricity and magnetism',
          'Nuclear physics',
        ],
        icon: Atom,
      },
      {
        id: 'ib-chemistry',
        title: 'Chemistry',
        group: 'Sciences',
        level: 'DP1',
        description: 'Atomic structure, bonding, reactions and equilibrium.',
        plannedTopics: [
          'Atomic structure',
          'Bonding',
          'Energetics',
          'Kinetics and equilibrium',
          'Organic chemistry',
        ],
        icon: FlaskConical,
      },
      {
        id: 'ib-biology',
        title: 'Biology',
        group: 'Sciences',
        level: 'DP2',
        description: 'Cells, genetics, ecology and human physiology.',
        plannedTopics: [
          'Cell biology',
          'Molecular biology',
          'Genetics',
          'Ecology',
          'Human physiology',
        ],
        icon: Leaf,
      },
      {
        id: 'ib-english-a',
        title: 'English A',
        group: 'Languages',
        level: 'DP1',
        description: 'Reading, writing and textual analysis.',
        plannedTopics: [
          'Reading literary texts',
          'Writing and textual analysis',
          'Language and audience',
          'Oral communication',
        ],
        icon: BookText,
      },
      {
        id: 'ib-economics',
        title: 'Economics',
        group: 'Individuals & Societies',
        level: 'DP2',
        description: 'Introduction to economic concepts and inquiry.',
        plannedTopics: [
          'Introduction to economics',
          'Microeconomics',
          'Macroeconomics',
          'International economics',
        ],
        icon: TrendingUp,
      },
      {
        id: 'ib-business-management',
        title: 'Business Management',
        group: 'Individuals & Societies',
        level: 'DP1',
        description: 'Business organisation, strategy and management.',
        plannedTopics: [
          'Business organisation and environment',
          'Human resource management',
          'Finance and accounts',
          'Marketing',
          'Operations management',
        ],
        icon: Briefcase,
      },
      {
        id: 'ib-theory-of-knowledge',
        title: 'Theory of Knowledge',
        group: 'Core',
        level: 'DP2',
        description: 'Knowledge, evidence and ways of knowing.',
        plannedTopics: [
          'Ways of knowing',
          'Knowledge and the knower',
          'Evidence and justification',
          'Real-life situations',
        ],
        icon: Lightbulb,
      },
      {
        id: 'ib-computer-science',
        title: 'Computer Science',
        group: 'Technology',
        level: 'DP1',
        description: 'Computational thinking, systems and data.',
        plannedTopics: [
          'Computational thinking',
          'Computer organisation',
          'Networks',
          'Data management',
          'Object-oriented programming',
        ],
        icon: Code,
      },
    ].map((course) =>
      withModules(
        { ...course, audience: draftAudience[course.id] },
        draftLessons[course.id],
      ),
    ),
  },
]
