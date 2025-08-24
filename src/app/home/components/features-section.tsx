// src/app/home/components/features-section.tsx
'use client'

import styles from '../styles/features-section.module.css'
import { FeaturesProps } from '../types/home.types'

export default function FeaturesSection({ features }: FeaturesProps) {
  return (
    <section className={styles.features} id='features'>
      <div className={styles.featuresContainer}>
        <div className={styles.featuresHeader}>
          <h2 className={styles.featuresTitle}>
            Why Choose Our Platform Over Traditional Tuitions?
          </h2>
          <p className={styles.featuresSubtitle}>
            Experience the future of education with our innovative learning
            platform designed for the digital age
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featuresCard}>
              <div className={styles.featuresIcon}>{feature.icon}</div>
              <h3 className={styles.featuresName}>{feature.title}</h3>
              <p className={styles.featuresDescription}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className={styles.featuresComparison}>
          <div className={styles.featuresVs}>
            <div className={styles.featuresVsItem}>
              <h4 className={styles.featuresVsTitle}>Traditional Tuitions</h4>
              <ul className={styles.featuresVsList}>
                <li className={styles.featuresVsPoint}>❌ Fixed schedules</li>
                <li className={styles.featuresVsPoint}>
                  ❌ Commuting required
                </li>
                <li className={styles.featuresVsPoint}>
                  ❌ One-size-fits-all approach
                </li>
                <li className={styles.featuresVsPoint}>❌ Higher costs</li>
                <li className={styles.featuresVsPoint}>
                  ❌ Limited availability
                </li>
              </ul>
            </div>
            <div className={styles.featuresVsDivider}></div>
            <div className={styles.featuresVsItem}>
              <h4 className={styles.featuresVsTitle}>EduSpark</h4>
              <ul className={styles.featuresVsList}>
                <li className={styles.featuresVsPoint}>
                  ✅ Learn anytime, anywhere
                </li>
                <li className={styles.featuresVsPoint}>
                  ✅ No commuting needed
                </li>
                <li className={styles.featuresVsPoint}>
                  ✅ Personalized learning paths
                </li>
                <li className={styles.featuresVsPoint}>
                  ✅ Affordable pricing
                </li>
                <li className={styles.featuresVsPoint}>✅ 24/7 availability</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
