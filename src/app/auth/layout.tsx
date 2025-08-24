// src/app/auth/layout.tsx

'use client'

import { ReactNode } from 'react'
import { COMPANY_INFO } from '../home/constants/home.constants'
import styles from './styles/auth-layout.module.css'

interface AuthLayoutProps {
  children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const handleGuestExplore = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/'
    }
  }

  return (
    <div className={styles.authLayout}>
      <main className={styles.authLayoutMain}>
        <div className={styles.authLayoutContainer}>
          <div className={styles.authLayoutBrand}>
            <div className={styles.authLayoutLogo}>
              <span className={styles.authLayoutLogoText}>EduSpark</span>
            </div>
            <h1 className={styles.authLayoutTitle}>{COMPANY_INFO.tagline}</h1>
            <p className={styles.authLayoutDescription}>
              Join thousands of students transforming their education journey
            </p>
            <button
              onClick={handleGuestExplore}
              className={styles.authLayoutGuestButton}
            >
              Explore as Guest
            </button>
          </div>

          <div className={styles.authLayoutFormContainer}>{children}</div>
        </div>
      </main>
    </div>
  )
}
