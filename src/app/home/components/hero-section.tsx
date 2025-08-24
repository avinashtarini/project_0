// src/app/home/components/hero-section.tsx
'use client'

import styles from '../styles/hero-section.module.css'
import { HeroSectionProps } from '../types/home.types'

export default function HeroSection({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  onPrimaryCTA,
  onSecondaryCTA,
}: HeroSectionProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>{title}</h1>
            <p className={styles.heroSubtitle}>{subtitle}</p>

            <div className={styles.heroActions}>
              <button
                onClick={onPrimaryCTA}
                className={`${styles.heroButton} ${styles.heroButtonPrimary}`}
              >
                {primaryCTA}
              </button>
              <button
                onClick={onSecondaryCTA}
                className={`${styles.heroButton} ${styles.heroButtonSecondary}`}
              >
                {secondaryCTA}
              </button>
            </div>

            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>10,000+</span>
                <span className={styles.heroStatLabel}>Students</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>95%</span>
                <span className={styles.heroStatLabel}>Success Rate</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>50+</span>
                <span className={styles.heroStatLabel}>Expert Teachers</span>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroPlaceholder}>
              <div className={styles.heroPlaceholderContent}>
                <div className={styles.heroPlaceholderIcon}>📚</div>
                <div className={styles.heroPlaceholderText}>
                  Interactive Learning Platform
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
