// src/app/components/footer.tsx
'use client'

import Link from 'next/link'
import styles from './footer.module.css'

export interface NavigationItem {
  label: string
  href: string
}

export interface FooterProps {
  companyName: string
  navigation: NavigationItem[]
  socialLinks: NavigationItem[]
}

export default function Footer({
  companyName,
  navigation,
  socialLinks,
}: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              <span className={styles.footerLogoText}>{companyName}</span>
            </div>
            <p className={styles.footerDescription}>
              Revolutionizing education through innovative technology and
              personalized learning experiences.
            </p>
            <div className={styles.footerSocial}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={styles.footerSocialLink}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.footerSections}>
            <div className={styles.footerSection}>
              <h3 className={styles.footerSectionTitle}>Quick Links</h3>
              <ul className={styles.footerLinks}>
                {navigation.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={styles.footerLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h3 className={styles.footerSectionTitle}>Courses</h3>
              <ul className={styles.footerLinks}>
                <li>
                  <Link
                    href='/courses/mathematics'
                    className={styles.footerLink}
                  >
                    Mathematics
                  </Link>
                </li>
                <li>
                  <Link href='/courses/science' className={styles.footerLink}>
                    Science
                  </Link>
                </li>
                <li>
                  <Link href='/courses/english' className={styles.footerLink}>
                    English
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h3 className={styles.footerSectionTitle}>Support</h3>
              <ul className={styles.footerLinks}>
                <li>
                  <Link href='/help' className={styles.footerLink}>
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href='/faq' className={styles.footerLink}>
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href='/contact' className={styles.footerLink}>
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href='/support' className={styles.footerLink}>
                    Technical Support
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h3 className={styles.footerSectionTitle}>Contact Info</h3>
              <div className={styles.footerContact}>
                <p className={styles.footerContactItem}>
                  📧 contact@eduspark.com
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.footerCopyright}>
            <p>© 2024 {companyName}. All rights reserved.</p>
          </div>
          <div className={styles.footerLegal}>
            <Link href='/privacy' className={styles.footerLegalLink}>
              Privacy Policy
            </Link>
            <Link href='/terms' className={styles.footerLegalLink}>
              Terms of Service
            </Link>
            <Link href='/cookies' className={styles.footerLegalLink}>
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
