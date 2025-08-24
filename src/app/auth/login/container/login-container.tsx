// src/app/auth/login/container/login-container.tsx
'use client'

import { useRouter } from 'next/navigation'
import { useReducer } from 'react'
import LoginForm from '../components/login-form'
import {
  INITIAL_LOGIN_DATA,
  LOGIN_VALIDATION_MESSAGES,
} from '../constants/login.constants'
import { AuthService } from '../services/auth.service'
import { validateLoginForm } from '../services/validation'
import { LoginAction, LoginState } from '../types/login.types'

const initialState: LoginState = {
  ...INITIAL_LOGIN_DATA,
  loading: false,
  error: '',
}

function loginReducer(state: LoginState, action: LoginAction): LoginState {
  switch (action.type) {
    case 'SET_EMAIL':
      return { ...state, email: action.payload, error: '' }
    case 'SET_PASSWORD':
      return { ...state, password: action.payload, error: '' }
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

export default function LoginContainer() {
  const [state, dispatch] = useReducer(loginReducer, initialState)
  const router = useRouter()

  const handleEmailChange = (email: string) => {
    console.log(email, 'emailID')
    dispatch({ type: 'SET_EMAIL', payload: email })
  }

  const handlePasswordChange = (password: string) => {
    dispatch({ type: 'SET_PASSWORD', payload: password })
  }

  const handleSubmit = async () => {
    // Clear any existing errors
    dispatch({ type: 'CLEAR_ERROR' })

    // Validate form
    const credentials = {
      email: state.email,
      password: state.password,
    }

    const validationErrors = validateLoginForm(credentials)
    if (Object.keys(validationErrors).length > 0) {
      // Show first validation error
      const firstError = Object.values(validationErrors)[0]
      dispatch({ type: 'SET_ERROR', payload: firstError })
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })

    try {
      const response = await AuthService.login(credentials)

      // Save tokens
      AuthService.saveTokens(response.token, response.refreshToken)

      // Redirect to home page
      router.push('/')
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : LOGIN_VALIDATION_MESSAGES.unexpectedError

      dispatch({ type: 'SET_ERROR', payload: errorMessage })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const handleForgotPassword = () => {
    // TODO: Implement forgot password functionality
    alert('Forgot password functionality coming soon!')
  }

  const handleNavigateToSignup = () => {
    router.push('/auth/signup')
  }

  return (
    <LoginForm
      email={state.email}
      password={state.password}
      error={state.error}
      loading={state.loading}
      onEmailChange={handleEmailChange}
      onPasswordChange={handlePasswordChange}
      onSubmit={handleSubmit}
      onForgotPassword={handleForgotPassword}
      onNavigateToSignup={handleNavigateToSignup}
    />
  )
}
