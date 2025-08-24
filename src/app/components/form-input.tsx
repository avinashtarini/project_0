// src/app/components/form-input.tsx
'use client'

import { forwardRef, InputHTMLAttributes } from 'react'
import styles from './form-input.module.css'

export interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  helperText?: string
  isRequired?: boolean
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, helperText, isRequired, className, ...props }, ref) => {
    const hasError = Boolean(error)
    console.log(props)
    return (
      <div className={styles.formInput}>
        <label htmlFor={props.id} className={styles.formInputLabel}>
          {label}
          {isRequired && <span className={styles.formInputRequired}>*</span>}
        </label>

        <input
          ref={ref}
          className={`
            ${styles.formInputField}
            ${hasError ? styles.formInputFieldError : ''}
            ${className || ''}
          `.trim()}
          {...props}
        />

        {hasError && (
          <span className={styles.formInputError} role='alert'>
            {error}
          </span>
        )}

        {helperText && !hasError && (
          <span className={styles.formInputHelper}>{helperText}</span>
        )}
      </div>
    )
  }
)

FormInput.displayName = 'FormInput'

export default FormInput
