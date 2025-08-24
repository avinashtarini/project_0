// src/app/components/form-button.tsx
'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './form-button.module.css'

export interface FormButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'medium' | 'large'
  loading?: boolean
  fullWidth?: boolean
}

export default function FormButton({
  children,
  variant = 'primary',
  size = 'medium',
  loading = false,
  fullWidth = false,
  disabled,
  className,
  ...props
}: FormButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      className={`
        ${styles.formButton}
        ${
          styles[
            `formButton${variant.charAt(0).toUpperCase() + variant.slice(1)}`
          ]
        }
        ${styles[`formButton${size.charAt(0).toUpperCase() + size.slice(1)}`]}
        ${fullWidth ? styles.formButtonFullWidth : ''}
        ${loading ? styles.formButtonLoading : ''}
        ${className || ''}
      `.trim()}
      disabled={isDisabled}
      {...props}
    >
      {loading && (
        <div className={styles.formButtonSpinner}>
          <div className={styles.formButtonSpinnerInner}></div>
        </div>
      )}
      <span className={styles.formButtonContent}>{children}</span>
    </button>
  )
}
