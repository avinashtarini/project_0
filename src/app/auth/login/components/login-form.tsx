'use client'

import FormButton from '../../../components/form-button'
import FormInput from '../../../components/form-input'
import { LOGIN_FORM_LABELS } from '../constants/login.constants'
import styles from '../styles/login-form.module.css'
import { LoginFormProps } from '../types/login.types'

export default function LoginForm({
  email,
  password,
  error,
  loading,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  onForgotPassword,
  onNavigateToSignup,
}: LoginFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <div className={styles.loginForm}>
      <div className={styles.loginFormHeader}>
        <h2 className={styles.loginFormTitle}>{LOGIN_FORM_LABELS.title}</h2>
        <p className={styles.loginFormSubtitle}>{LOGIN_FORM_LABELS.subtitle}</p>
      </div>

      {error && (
        <div className={styles.loginFormErrorBanner} role='alert'>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.loginFormForm} noValidate>
        <FormInput
          id='email'
          type='email'
          label={LOGIN_FORM_LABELS.emailLabel}
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          disabled={loading}
          isRequired
          autoComplete='email'
          placeholder='Enter your email'
        />

        <FormInput
          id='password'
          type='password'
          label={LOGIN_FORM_LABELS.passwordLabel}
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          disabled={loading}
          isRequired
          autoComplete='current-password'
          placeholder='Enter your password'
        />

        <div className={styles.loginFormActions}>
          <button
            type='button'
            onClick={onForgotPassword}
            className={styles.loginFormForgotPassword}
            disabled={loading}
          >
            {LOGIN_FORM_LABELS.forgotPasswordText}
          </button>
        </div>

        <FormButton
          type='submit'
          variant='primary'
          size='large'
          fullWidth
          loading={loading}
          disabled={loading}
        >
          {loading
            ? LOGIN_FORM_LABELS.submittingButton
            : LOGIN_FORM_LABELS.submitButton}
        </FormButton>
      </form>

      <div className={styles.loginFormFooter}>
        <p className={styles.loginFormSignupPrompt}>
          {LOGIN_FORM_LABELS.signupPrompt}{' '}
          <button
            type='button'
            onClick={onNavigateToSignup}
            className={styles.loginFormSignupLink}
            disabled={loading}
          >
            {LOGIN_FORM_LABELS.signupLink}
          </button>
        </p>
      </div>
    </div>
  )
}
