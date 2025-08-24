// src/app/home/components/courses-section.tsx
'use client'

import styles from '../styles/courses-section.module.css'
import { CoursesProps } from '../types/home.types'

export default function CoursesSection({
  courses,
  onCourseSelect,
}: CoursesProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return styles.coursesBadgeBeginner
      case 'Intermediate':
        return styles.coursesBadgeIntermediate
      case 'Advanced':
        return styles.coursesBadgeAdvanced
      default:
        return styles.coursesBadgeBeginner
    }
  }

  return (
    <section className={styles.courses} id='courses'>
      <div className={styles.coursesContainer}>
        <div className={styles.coursesHeader}>
          <h2 className={styles.coursesTitle}>Popular Courses</h2>
          <p className={styles.coursesSubtitle}>
            Choose from our comprehensive catalog of courses designed to help
            you excel in your studies
          </p>
        </div>

        <div className={styles.coursesGrid}>
          {courses.map((course) => (
            <div key={course.id} className={styles.coursesCard}>
              <div className={styles.coursesContent}>
                <div className={styles.coursesMeta}>
                  <span
                    className={`${styles.coursesBadge} ${getLevelColor(
                      course.level
                    )}`}
                  >
                    {course.level}
                  </span>
                  <span className={styles.coursesDuration}>
                    {course.duration}
                  </span>
                </div>

                <h3 className={styles.coursesName}>{course.title}</h3>

                <p className={styles.coursesDescription}>
                  {course.description}
                </p>

                <div className={styles.coursesSubjects}>
                  {course.subjects.map((subject, index) => (
                    <span key={index} className={styles.coursesSubject}>
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.coursesFooter}>
                <div className={styles.coursesPrice}>
                  <span className={styles.coursesPriceText}>
                    {course.price}
                  </span>
                </div>
                <button
                  onClick={() => onCourseSelect(course.id)}
                  className={styles.coursesButton}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.coursesCta}>
          <p className={styles.coursesCtaText}>
            Can&apos;t find what you&apos;re looking for?
          </p>
          <button className={styles.coursesCtaButton}>View All Courses</button>
        </div>
      </div>
    </section>
  )
}
