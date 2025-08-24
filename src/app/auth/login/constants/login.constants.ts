// src/app/auth/login/constants/login.constants.ts

import { LoginCredentials } from '../types/login.types'

export const INITIAL_LOGIN_DATA: LoginCredentials = {
  email: '',
  password: '',
}

export const DEMO_CREDENTIALS = [
  {
    type: 'Student',
    email: 'student@eduspark.com',
    password: 'password123',
  },
  {
    type: 'Teacher',
    email: 'teacher@eduspark.com',
    password: 'password123',
  },
]

export const LOGIN_FORM_LABELS = {
  title: 'Welcome back',
  subtitle: 'Sign in to your account to continue learning',
  emailLabel: 'Email address',
  passwordLabel: 'Password',
  submitButton: 'Sign in',
  submittingButton: 'Signing in...',
  forgotPasswordText: 'Forgot password?',
  signupPrompt: "Don't have an account?",
  signupLink: 'Sign up for free',
  demoTitle: 'Demo Credentials:',
}

export const LOGIN_VALIDATION_MESSAGES = {
  emailRequired: 'Email is required',
  emailInvalid: 'Please enter a valid email address',
  passwordRequired: 'Password is required',
  passwordTooShort: 'Password must be at least 8 characters long',
  invalidCredentials: 'Invalid email or password',
  unexpectedError: 'An unexpected error occurred',
}
