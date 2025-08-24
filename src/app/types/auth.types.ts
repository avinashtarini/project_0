// src/app/types/auth.types.ts

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'student' | 'teacher' | 'admin'
  createdAt: string
  lastLoginAt?: string
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
  isAuthenticated: boolean
}

export interface LoginCredentials {
  email: string
  password: string
  [key: string]: unknown
}

export interface SignupCredentials {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  role?: 'student' | 'teacher'
  [key: string]: unknown
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

export interface ValidationError {
  field: string
  message: string
}

export interface FormState<T> {
  data: T
  errors: Record<string, string>
  isSubmitting: boolean
  isValid: boolean
  touched: Record<string, boolean>
}

export type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: AuthResponse }
  | { type: 'AUTH_FAILURE'; payload: string }
  | { type: 'AUTH_LOGOUT' }
  | { type: 'AUTH_CLEAR_ERROR' }
  | { type: 'AUTH_UPDATE_USER'; payload: Partial<User> }

export type FormAction<T> =
  | { type: 'SET_FIELD'; field: keyof T; value: unknown }
  | { type: 'SET_ERRORS'; errors: Record<string, string> }
  | { type: 'SET_TOUCHED'; field: keyof T }
  | { type: 'SET_SUBMITTING'; isSubmitting: boolean }
  | { type: 'RESET_FORM'; initialData: T }
  | { type: 'VALIDATE_FORM' }
