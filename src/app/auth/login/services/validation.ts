// src/app/lib/validation.ts

import { SignupCredentials } from '../../signup/types/signup.types'
import { LoginCredentials } from '../types/login.types'

// Email validation regex
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

// Password requirements: at least 8 characters, 1 uppercase, 1 lowercase, 1 number
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/

export const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return 'Email is required'
  }
  if (!EMAIL_REGEX.test(email)) {
    return 'Please enter a valid email address'
  }
  return null
}

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return 'Password is required'
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters long'
  }
  if (!PASSWORD_REGEX.test(password)) {
    return 'Password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number'
  }
  return null
}

export const validateName = (
  name: string,
  fieldName: string
): string | null => {
  if (!name.trim()) {
    return `${fieldName} is required`
  }
  if (name.trim().length < 2) {
    return `${fieldName} must be at least 2 characters long`
  }
  if (name.trim().length > 50) {
    return `${fieldName} must be less than 50 characters long`
  }
  return null
}

export const validateLoginForm = (
  credentials: LoginCredentials
): Record<string, string> => {
  const errors: Record<string, string> = {}

  const emailError = validateEmail(credentials.email)
  if (emailError) errors.email = emailError

  const passwordError = validatePassword(credentials.password)
  if (passwordError) errors.password = passwordError

  return errors
}

export const validateSignupForm = (
  credentials: SignupCredentials
): Record<string, string> => {
  const errors: Record<string, string> = {}

  const firstNameError = validateName(credentials.firstName, 'First name')
  if (firstNameError) errors.firstName = firstNameError

  const lastNameError = validateName(credentials.lastName, 'Last name')
  if (lastNameError) errors.lastName = lastNameError

  const emailError = validateEmail(credentials.email)
  if (emailError) errors.email = emailError

  const passwordError = validatePassword(credentials.password)
  if (passwordError) errors.password = passwordError

  if (!credentials.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
  } else if (credentials.password !== credentials.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return errors
}

export const isFormValid = (errors: Record<string, string>): boolean => {
  return Object.keys(errors).length === 0
}
