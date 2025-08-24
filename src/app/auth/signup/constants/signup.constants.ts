// src/app/auth/signup/constants/signup.constants.ts

import { SignupCredentials } from '../types/signup.types'

export const INITIAL_SIGNUP_DATA: SignupCredentials = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'student',
}

export const USER_ROLES = [
  { value: 'student', label: 'Student' },
  { value: 'teacher', label: 'Teacher' },
] as const

export const SIGNUP_FORM_LABELS = {
  title: 'Create your account',
  subtitle: 'Join thousands of learners and start your educational journey',
  roleLabel: 'I am a:',
  firstNameLabel: 'First name',
  lastNameLabel: 'Last name',
  emailLabel: 'Email address',
  passwordLabel: 'Password',
  confirmPasswordLabel: 'Confirm password',
  submitButton: 'Create account',
  submittingButton: 'Creating account...',
  termsText: 'I agree to the Terms of Service and Privacy Policy',
  loginPrompt: 'Already have an account?',
  loginLink: 'Sign in',
}

export const PASSWORD_STRENGTH_CONFIG = {
  weak: { level: 'weak', color: '#ef4444', percentage: 33 },
  medium: { level: 'medium', color: '#f59e0b', percentage: 66 },
  strong: { level: 'strong', color: '#10b981', percentage: 100 },
}

export const SIGNUP_VALIDATION_MESSAGES = {
  firstNameRequired: 'First name is required',
  firstNameTooShort: 'First name must be at least 2 characters long',
  firstNameTooLong: 'First name must be less than 50 characters long',
  lastNameRequired: 'Last name is required',
  lastNameTooShort: 'Last name must be at least 2 characters long',
  lastNameTooLong: 'Last name must be less than 50 characters long',
  emailRequired: 'Email is required',
  emailInvalid: 'Please enter a valid email address',
  passwordRequired: 'Password is required',
  passwordTooShort: 'Password must be at least 8 characters long',
  passwordWeak:
    'Password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number',
  confirmPasswordRequired: 'Please confirm your password',
  passwordMismatch: 'Passwords do not match',
  termsRequired: 'You must accept the terms and conditions',
  emailExists: 'An account with this email already exists',
  unexpectedError: 'An unexpected error occurred',
}
