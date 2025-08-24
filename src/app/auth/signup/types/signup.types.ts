// src/app/auth/signup/types/signup.types.ts

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'student' | 'teacher' | 'admin'
  createdAt: string
  lastLoginAt?: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

export interface SignupCredentials {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  role: 'student' | 'teacher'
  [key: string]: unknown
}

export interface SignupState {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  role: 'student' | 'teacher'
  acceptTerms: boolean
  loading: boolean
  error: string
}

export type SignupAction =
  | { type: 'SET_FIRST_NAME'; payload: string }
  | { type: 'SET_LAST_NAME'; payload: string }
  | { type: 'SET_EMAIL'; payload: string }
  | { type: 'SET_PASSWORD'; payload: string }
  | { type: 'SET_CONFIRM_PASSWORD'; payload: string }
  | { type: 'SET_ROLE'; payload: 'student' | 'teacher' }
  | { type: 'SET_ACCEPT_TERMS'; payload: boolean }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESET_FORM' }

export interface SignupFormProps {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  role: 'student' | 'teacher'
  acceptTerms: boolean
  error: string
  loading: boolean
  onFirstNameChange: (value: string) => void
  onLastNameChange: (value: string) => void
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onConfirmPasswordChange: (value: string) => void
  onRoleChange: (role: 'student' | 'teacher') => void
  onAcceptTermsChange: (accepted: boolean) => void
  onSubmit: () => void
  onNavigateToLogin: () => void
}
