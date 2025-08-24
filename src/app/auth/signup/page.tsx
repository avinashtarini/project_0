// src/app/auth/signup/page.tsx

import { Metadata } from 'next'
import SignupContainer from './container/signup-container'

export const metadata: Metadata = {
  title: 'Sign Up - EduSpark',
  description:
    'Create your EduSpark account and start your personalized learning journey today',
}

export default function SignupPage() {
  return <SignupContainer />
}
