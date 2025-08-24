// src/app/home/types/home.types.ts

export interface NavigationItem {
  label: string
  href: string
}

export interface Course {
  id: string
  title: string
  description: string
  price: string
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  subjects: string[]
}

export interface Feature {
  icon: string
  title: string
  description: string
}

export interface Testimonial {
  name: string
  role: string
  quote: string
  rating: number
}

export interface HeroSectionProps {
  title: string
  subtitle: string
  primaryCTA: string
  secondaryCTA: string
  onPrimaryCTA: () => void
  onSecondaryCTA: () => void
}

export interface HeaderProps {
  navigation: NavigationItem[]
  onLoginClick: () => void
  onSignupClick: () => void
}

export interface FeaturesProps {
  features: Feature[]
}

export interface CoursesProps {
  courses: Course[]
  onCourseSelect: (courseId: string) => void
}

export interface FooterProps {
  companyName: string
  navigation: NavigationItem[]
  socialLinks: NavigationItem[]
}

export interface HomeState {
  selectedCourse: string | null
  loading: boolean
  error: string
}

export interface HomeAction {
  type: 'SET_SELECTED_COURSE' | 'SET_LOADING' | 'SET_ERROR' | 'CLEAR_ERROR'
  payload?: string | boolean
}
