// src/app/home/components/header.tsx
'use client'

import Link from 'next/link'
import styles from './header.module.css'

export interface NavigationItem {
  label: string
  href: string
}

export interface HeaderProps {
  navigation: NavigationItem[]
  onLoginClick: () => void
  onSignupClick: () => void
}

export default function Header({
  navigation,
  onLoginClick,
  onSignupClick,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        {/* Logo */}
        <div className={styles.headerLogo}>
          <Link href='/' className={styles.headerLogoLink}>
            <span className={styles.headerLogoText}>EduSpark</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className={styles.headerNav}>
          <ul className={styles.headerList}>
            {navigation.map((item) => (
              <li key={item.label} className={styles.headerItem}>
                <Link href={item.href} className={styles.headerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Auth Buttons */}
        <div className={styles.headerAuth}>
          <button
            onClick={onLoginClick}
            className={`${styles.headerButton} ${styles.headerButtonSecondary}`}
          >
            Login
          </button>
          <button
            onClick={onSignupClick}
            className={`${styles.headerButton} ${styles.headerButtonPrimary}`}
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  )
}
