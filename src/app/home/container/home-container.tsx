// src/app/home/container/home-container.tsx
'use client'

import { useRouter } from 'next/navigation'
import { useReducer } from 'react'
import Footer from '../../components/footer'
import Header from '../../components/header'
import CoursesSection from '../components/courses-section'
import FeaturesSection from '../components/features-section'
import HeroSection from '../components/hero-section'
import {
  COMPANY_INFO,
  COURSES,
  FEATURES,
  NAVIGATION_ITEMS,
  SOCIAL_LINKS,
} from '../constants/home.constants'
import { HomeAction, HomeState } from '../types/home.types'

const initialState: HomeState = {
  selectedCourse: null,
  loading: false,
  error: '',
}

function homeReducer(state: HomeState, action: HomeAction): HomeState {
  switch (action.type) {
    case 'SET_SELECTED_COURSE':
      return { ...state, selectedCourse: (action.payload as string) || null }
    case 'SET_LOADING':
      return { ...state, loading: action.payload as boolean }
    case 'SET_ERROR':
      return { ...state, error: action.payload as string, loading: false }
    case 'CLEAR_ERROR':
      return { ...state, error: '' }
    default:
      return state
  }
}

export default function HomeContainer() {
  const [state, dispatch] = useReducer(homeReducer, initialState)
  const router = useRouter()

  const handleLoginClick = () => {
    router.push('/auth/login')
  }

  const handleSignupClick = () => {
    router.push('/auth/signup')
  }

  const handlePrimaryCTA = () => {
    // Scroll to courses section
    const coursesSection = document.getElementById('courses')
    if (coursesSection) {
      coursesSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSecondaryCTA = () => {
    // Scroll to features section
    const featuresSection = document.getElementById('features')
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleCourseSelect = (courseId: string) => {
    dispatch({ type: 'SET_SELECTED_COURSE', payload: courseId })
    dispatch({ type: 'SET_LOADING', payload: true })

    // Simulate course enrollment process
    setTimeout(() => {
      dispatch({ type: 'SET_LOADING', payload: false })
      alert(
        `Enrolling in course: ${courseId}. Redirecting to course details...`
      )
      // TODO: Navigate to course details page when available
    }, 1000)
  }

  return (
    <div>
      <Header
        navigation={NAVIGATION_ITEMS}
        onLoginClick={handleLoginClick}
        onSignupClick={handleSignupClick}
      />

      <HeroSection
        title='The Future of Learning is Here'
        subtitle={COMPANY_INFO.description}
        primaryCTA='Start Learning Today'
        secondaryCTA='Explore Features'
        onPrimaryCTA={handlePrimaryCTA}
        onSecondaryCTA={handleSecondaryCTA}
      />

      <FeaturesSection features={FEATURES} />

      <CoursesSection courses={COURSES} onCourseSelect={handleCourseSelect} />

      <Footer
        companyName={COMPANY_INFO.name}
        navigation={NAVIGATION_ITEMS}
        socialLinks={SOCIAL_LINKS}
      />

      {state.loading && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '0.5rem',
              textAlign: 'center',
            }}
          >
            Processing your request...
          </div>
        </div>
      )}

      {state.error && (
        <div
          style={{
            position: 'fixed',
            top: '1rem',
            right: '1rem',
            backgroundColor: '#fee2e2',
            color: '#991b1b',
            padding: '1rem',
            borderRadius: '0.5rem',
            border: '1px solid #fecaca',
            zIndex: 9999,
          }}
        >
          {state.error}
          <button
            onClick={() => dispatch({ type: 'CLEAR_ERROR' })}
            style={{
              marginLeft: '1rem',
              background: 'none',
              border: 'none',
              color: '#991b1b',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}
