// src/app/auth/signup/components/signup-form.tsx
'use client'

import FormButton from '../../../components/form-button'
import FormInput from '../../../components/form-input'
import {
  PASSWORD_STRENGTH_CONFIG,
  SIGNUP_FORM_LABELS,
  USER_ROLES,
} from '../constants/signup.constants'
import styles from '../styles/signup-form.module.css'
import { SignupFormProps } from '../types/signup.types'

export default function SignupForm({
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  role,
  acceptTerms,
  error,
  loading,
  onFirstNameChange,
  onLastNameChange,
  onEmailChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onRoleChange,
  onAcceptTermsChange,
  onSubmit,
  onNavigateToLogin,
}: SignupFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = [
      password.length >= 8,
      /[a-z]/.test(password),
      /[A-Z]/.test(password),
      /\d/.test(password),
      /[^a-zA-Z\d]/.test(password),
    ]

    strength = checks.filter(Boolean).length

    if (strength < 2) return PASSWORD_STRENGTH_CONFIG.weak
    if (strength < 4) return PASSWORD_STRENGTH_CONFIG.medium
    return PASSWORD_STRENGTH_CONFIG.strong
  }

  const passwordStrength = getPasswordStrength(password)

  return (
    <div className={styles.signupForm}>
      <div className={styles.signupFormHeader}>
        <h2 className={styles.signupFormTitle}>{SIGNUP_FORM_LABELS.title}</h2>
        <p className={styles.signupFormSubtitle}>
          {SIGNUP_FORM_LABELS.subtitle}
        </p>
      </div>

      {error && (
        <div className={styles.signupFormErrorBanner} role='alert'>
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={styles.signupFormForm}
        noValidate
      >
        <div className={styles.signupFormRoleSelector}>
          <p className={styles.signupFormRoleLabel}>
            {SIGNUP_FORM_LABELS.roleLabel}
          </p>
          <div className={styles.signupFormRoleOptions}>
            {USER_ROLES.map((userRole) => (
              <label
                key={userRole.value}
                className={styles.signupFormRoleOption}
              >
                <input
                  type='radio'
                  name='role'
                  value={userRole.value}
                  checked={role === userRole.value}
                  onChange={() => onRoleChange(userRole.value)}
                  disabled={loading}
                />
                <span className={styles.signupFormRoleText}>
                  {userRole.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className={styles.signupFormNameFields}>
          <FormInput
            id='firstName'
            type='text'
            label={SIGNUP_FORM_LABELS.firstNameLabel}
            value={firstName}
            onChange={(e) => onFirstNameChange(e.target.value)}
            disabled={loading}
            isRequired
            autoComplete='given-name'
            placeholder='John'
          />

          <FormInput
            id='lastName'
            type='text'
            label={SIGNUP_FORM_LABELS.lastNameLabel}
            value={lastName}
            onChange={(e) => onLastNameChange(e.target.value)}
            disabled={loading}
            isRequired
            autoComplete='family-name'
            placeholder='Doe'
          />
        </div>

        <FormInput
          id='email'
          type='email'
          label={SIGNUP_FORM_LABELS.emailLabel}
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          disabled={loading}
          isRequired
          autoComplete='email'
          placeholder='john.doe@example.com'
        />

        <div className={styles.signupFormPasswordField}>
          <FormInput
            id='password'
            type='password'
            label={SIGNUP_FORM_LABELS.passwordLabel}
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
            disabled={loading}
            isRequired
            autoComplete='new-password'
            placeholder='Create a strong password'
          />

          {password && (
            <div className={styles.signupFormPasswordStrength}>
              <div className={styles.signupFormPasswordStrengthBar}>
                <div
                  className={styles.signupFormPasswordStrengthFill}
                  style={{
                    width: `${passwordStrength.percentage}%`,
                    backgroundColor: passwordStrength.color,
                  }}
                />
              </div>
              <span
                className={styles.signupFormPasswordStrengthText}
                style={{ color: passwordStrength.color }}
              >
                Password strength: {passwordStrength.level}
              </span>
            </div>
          )}
        </div>

        <FormInput
          id='confirmPassword'
          type='password'
          label={SIGNUP_FORM_LABELS.confirmPasswordLabel}
          value={confirmPassword}
          onChange={(e) => onConfirmPasswordChange(e.target.value)}
          disabled={loading}
          isRequired
          autoComplete='new-password'
          placeholder='Confirm your password'
        />

        <div className={styles.signupFormTerms}>
          <label className={styles.signupFormTermsLabel}>
            <input
              type='checkbox'
              checked={acceptTerms}
              onChange={(e) => onAcceptTermsChange(e.target.checked)}
              disabled={loading}
              className={styles.signupFormTermsCheckbox}
            />
            <span className={styles.signupFormTermsText}>
              I agree to the{' '}
              <a
                href='/terms'
                target='_blank'
                rel='noopener noreferrer'
                className={styles.signupFormTermsLink}
              >
                Terms of Service
              </a>{' '}
              and{' '}
              <a
                href='/privacy'
                target='_blank'
                rel='noopener noreferrer'
                className={styles.signupFormTermsLink}
              >
                Privacy Policy
              </a>
            </span>
          </label>
        </div>

        <FormButton
          type='submit'
          variant='primary'
          size='large'
          fullWidth
          loading={loading}
          disabled={loading || !acceptTerms}
        >
          {loading
            ? SIGNUP_FORM_LABELS.submittingButton
            : SIGNUP_FORM_LABELS.submitButton}
        </FormButton>
      </form>

      <div className={styles.signupFormFooter}>
        <p className={styles.signupFormLoginPrompt}>
          {SIGNUP_FORM_LABELS.loginPrompt}{' '}
          <button
            type='button'
            onClick={onNavigateToLogin}
            className={styles.signupFormLoginLink}
            disabled={loading}
          >
            {SIGNUP_FORM_LABELS.loginLink}
          </button>
        </p>
      </div>
    </div>
  )
}
