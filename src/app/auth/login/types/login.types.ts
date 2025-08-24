// src/app/auth/login/types/login.types.ts

export interface LoginCredentials {
  email: string
  password: string
  [key: string]: unknown
}

export interface LoginState {
  email: string
  password: string
  loading: boolean
  error: string
}

export type LoginAction =
  | { type: 'SET_EMAIL'; payload: string }
  | { type: 'SET_PASSWORD'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESET_FORM' }

export interface LoginFormProps {
  email: string
  password: string
  error: string
  loading: boolean
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onSubmit: () => void
  onForgotPassword: () => void
  onNavigateToSignup: () => void
}
