// src/app/auth/login/page.tsx

import { Metadata } from 'next'
import LoginContainer from './container/login-container'

export const metadata: Metadata = {
  title: 'Sign In - EduSpark',
  description:
    'Sign in to your EduSpark account to continue your learning journey',
}

export default function LoginPage() {
  return <LoginContainer />
}
