// src/app/home/constants/home.constants.ts

import {
  Course,
  Feature,
  NavigationItem,
  Testimonial,
} from '../types/home.types'

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Courses', href: '#courses' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const FEATURES: Feature[] = [
  {
    icon: '🎯',
    title: 'Personalized Learning',
    description:
      "AI-powered adaptive learning paths tailored to each student's pace and learning style",
  },
  {
    icon: '📚',
    title: 'Interactive Content',
    description:
      'Engaging video lessons, quizzes, and hands-on projects that make learning fun and effective',
  },
  {
    icon: '👨‍🏫',
    title: 'Expert Instructors',
    description:
      'Learn from certified teachers and industry experts with years of experience',
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    description:
      'Real-time analytics to monitor progress and identify areas for improvement',
  },
  {
    icon: '🌐',
    title: 'Learn Anywhere',
    description:
      'Access your courses from any device, anywhere, anytime - no more commuting to tuitions',
  },
  {
    icon: '💰',
    title: 'Affordable Pricing',
    description:
      'Get quality education at a fraction of the cost of traditional tuition centers',
  },
]

export const COURSES: Course[] = [
  {
    id: 'math-foundation',
    title: 'Mathematics Foundation',
    description:
      'Complete mathematics course covering algebra, geometry, and calculus',
    price: '99/month',
    duration: '6 months',
    level: 'Intermediate',
    subjects: ['Algebra', 'Geometry', 'Calculus', 'Statistics'],
  },
  {
    id: 'science-combo',
    title: 'Science Combo',
    description:
      'Comprehensive science package with Physics, Chemistry, and Biology',
    price: '129/month',
    duration: '8 months',
    level: 'Advanced',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Lab Work'],
  },
  {
    id: 'english-mastery',
    title: 'English Mastery',
    description:
      'Improve your English skills with grammar, literature, and communication',
    price: '79/month',
    duration: '4 months',
    level: 'Beginner',
    subjects: ['Grammar', 'Literature', 'Writing', 'Speaking'],
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'High School Student',
    quote:
      'EduSpark helped me improve my math grades from C to A+ in just 3 months!',
    rating: 5,
  },
  {
    name: 'Mike Chen',
    role: 'College Student',
    quote:
      'The flexibility to learn at my own pace while working part-time was exactly what I needed.',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Parent',
    quote:
      'My daughter loves the interactive lessons. Much better than boring traditional tuitions.',
    rating: 4,
  },
]

export const SOCIAL_LINKS: NavigationItem[] = [
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export const COMPANY_INFO = {
  name: 'EduSpark',
  tagline: 'Revolutionizing Education, One Student at a Time',
  description:
    'The future of learning is here. Join thousands of students who have already made the switch from traditional tuitions to our innovative online platform.',
  email: 'contact@eduspark.com',
  phone: '+91*********0',
}
