// src/app/auth/signup/container/signup-container.tsx
'use client'

import { useRouter } from 'next/navigation'
import { useReducer } from 'react'
import SignupForm from '../components/signup-form'
import {
  INITIAL_SIGNUP_DATA,
  SIGNUP_VALIDATION_MESSAGES,
} from '../constants/signup.constants'
import { AuthService } from '../services/auth.service'
import { validateSignupForm } from '../services/validation'
import { SignupAction, SignupState } from '../types/signup.types'

const initialState: SignupState = {
  ...INITIAL_SIGNUP_DATA,
  acceptTerms: false,
  loading: false,
  error: '',
}

function signupReducer(state: SignupState, action: SignupAction): SignupState {
  switch (action.type) {
    case 'SET_FIRST_NAME':
      return { ...state, firstName: action.payload, error: '' }
    case 'SET_LAST_NAME':
      return { ...state, lastName: action.payload, error: '' }
    case 'SET_EMAIL':
      return { ...state, email: action.payload, error: '' }
    case 'SET_PASSWORD':
      return { ...state, password: action.payload, error: '' }
    case 'SET_CONFIRM_PASSWORD':
      return { ...state, confirmPassword: action.payload, error: '' }
    case 'SET_ROLE':
      return { ...state, role: action.payload }
    case 'SET_ACCEPT_TERMS':
      return { ...state, acceptTerms: action.payload, error: '' }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'CLEAR_ERROR':
      return { ...state, error: '' }
    case 'RESET_FORM':
      return initialState
    default:
      return state
  }
}

export default function SignupContainer() {
  const [state, dispatch] = useReducer(signupReducer, initialState)
  const router = useRouter()

  const handleFirstNameChange = (firstName: string) => {
    dispatch({ type: 'SET_FIRST_NAME', payload: firstName })
  }

  const handleLastNameChange = (lastName: string) => {
    dispatch({ type: 'SET_LAST_NAME', payload: lastName })
  }

  const handleEmailChange = (email: string) => {
    dispatch({ type: 'SET_EMAIL', payload: email })
  }

  const handlePasswordChange = (password: string) => {
    dispatch({ type: 'SET_PASSWORD', payload: password })
  }

  const handleConfirmPasswordChange = (confirmPassword: string) => {
    dispatch({ type: 'SET_CONFIRM_PASSWORD', payload: confirmPassword })
  }

  const handleRoleChange = (role: 'student' | 'teacher') => {
    dispatch({ type: 'SET_ROLE', payload: role })
  }

  const handleAcceptTermsChange = (accepted: boolean) => {
    dispatch({ type: 'SET_ACCEPT_TERMS', payload: accepted })
  }

  const handleSubmit = async () => {
    // Clear any existing errors
    dispatch({ type: 'CLEAR_ERROR' })

    // Check terms acceptance first
    if (!state.acceptTerms) {
      dispatch({
        type: 'SET_ERROR',
        payload: SIGNUP_VALIDATION_MESSAGES.termsRequired,
      })
      return
    }

    // Validate form
    const credentials = {
      firstName: state.firstName,
      lastName: state.lastName,
      email: state.email,
      password: state.password,
      confirmPassword: state.confirmPassword,
      role: state.role,
    }

    const validationErrors = validateSignupForm(credentials)
    if (Object.keys(validationErrors).length > 0) {
      // Show first validation error
      const firstError = Object.values(validationErrors)[0]
      dispatch({ type: 'SET_ERROR', payload: firstError })
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })

    try {
      const response = await AuthService.signup(credentials)

      // Save tokens
      AuthService.saveTokens(response.token, response.refreshToken)

      // Redirect to home page
      router.push('/')
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : SIGNUP_VALIDATION_MESSAGES.unexpectedError

      dispatch({ type: 'SET_ERROR', payload: errorMessage })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const handleNavigateToLogin = () => {
    router.push('/auth/login')
  }

  return (
    <SignupForm
      firstName={state.firstName}
      lastName={state.lastName}
      email={state.email}
      password={state.password}
      confirmPassword={state.confirmPassword}
      role={state.role}
      acceptTerms={state.acceptTerms}
      error={state.error}
      loading={state.loading}
      onFirstNameChange={handleFirstNameChange}
      onLastNameChange={handleLastNameChange}
      onEmailChange={handleEmailChange}
      onPasswordChange={handlePasswordChange}
      onConfirmPasswordChange={handleConfirmPasswordChange}
      onRoleChange={handleRoleChange}
      onAcceptTermsChange={handleAcceptTermsChange}
      onSubmit={handleSubmit}
      onNavigateToLogin={handleNavigateToLogin}
    />
  )
}
