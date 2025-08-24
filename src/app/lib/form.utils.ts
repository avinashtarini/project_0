// src/app/lib/form.utils.ts

import { FormAction, FormState } from '../types/auth.types'

export function createFormReducer<T extends Record<string, unknown>>() {
  return function formReducer(
    state: FormState<T>,
    action: FormAction<T>
  ): FormState<T> {
    switch (action.type) {
      case 'SET_FIELD':
        return {
          ...state,
          data: {
            ...state.data,
            [action.field]: action.value,
          },
          errors: {
            ...state.errors,
            [action.field]: '', // Clear error when user starts typing
          },
        }

      case 'SET_ERRORS':
        return {
          ...state,
          errors: action.errors,
          isValid: Object.keys(action.errors).length === 0,
        }

      case 'SET_TOUCHED':
        return {
          ...state,
          touched: {
            ...state.touched,
            [action.field]: true,
          },
        }

      case 'SET_SUBMITTING':
        return {
          ...state,
          isSubmitting: action.isSubmitting,
        }

      case 'RESET_FORM':
        return {
          data: action.initialData,
          errors: {},
          isSubmitting: false,
          isValid: true,
          touched: {},
        }

      case 'VALIDATE_FORM':
        // Validation logic will be handled by the component
        return state

      default:
        return state
    }
  }
}

export function createInitialFormState<T>(initialData: T): FormState<T> {
  return {
    data: initialData,
    errors: {},
    isSubmitting: false,
    isValid: true,
    touched: {},
  }
}

export function getFieldError(
  errors: Record<string, string>,
  touched: Record<string, boolean>,
  fieldName: string
): string | undefined {
  return touched[fieldName] && errors[fieldName] ? errors[fieldName] : undefined
}

export function shouldShowFieldError(
  errors: Record<string, string>,
  touched: Record<string, boolean>,
  fieldName: string
): boolean {
  return !!(touched[fieldName] && errors[fieldName])
}
