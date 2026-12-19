export type DirectionTone = 'blue' | 'purple' | 'cyan'
export type DirectionCorner = 'top-right' | 'bottom-right'
export type DirectionArrowPosition = 'top-left' | 'bottom-left'

export interface Direction {
  id: string
  label: string
  title: string
  subtitle: string
  tag: string
  href: string
  tone: DirectionTone
  cutCorner: DirectionCorner
  arrowPosition: DirectionArrowPosition
  image: string
  imageAlt: string
}

export const directionsSection = {
  ariaLabel: 'Explore your direction with KashiED',
  carouselLabel: 'KashiED directions',
  progressLabel: 'Carousel progress',
  prevLabel: 'Scroll directions backward',
  nextLabel: 'Scroll directions forward',
}

export const directions: Direction[] = [
  {
    id: 'curriculum',
    label: 'Academics',
    title: 'International Curriculum',
    subtitle: 'Exam-focused study material',
    tag: 'IGCSE · IB',
    href: '/curriculum',
    tone: 'blue',
    cutCorner: 'top-right',
    arrowPosition: 'top-left',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Students collaborating around a laptop during a study session',
  },
  {
    id: 'upskill',
    label: 'Skills',
    title: 'Upskill Yourself',
    subtitle: 'Short, practical courses',
    tag: 'AI · Finance · Speaking',
    href: '/upskill',
    tone: 'purple',
    cutCorner: 'bottom-right',
    arrowPosition: 'bottom-left',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Group of students talking together outdoors on campus',
  },
  {
    id: 'schools',
    label: 'Schools',
    title: 'For Schools',
    subtitle: 'Hands-on programs for Indian schools',
    tag: 'Workshops · IB/IGCSE',
    href: '/schools',
    tone: 'cyan',
    cutCorner: 'top-right',
    arrowPosition: 'top-left',
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Student writing notes beside a laptop in a classroom',
  },
]
