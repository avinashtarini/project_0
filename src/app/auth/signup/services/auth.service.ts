// src/app/lib/auth.service.ts

import { AuthResponse, User } from '../../../types/auth.types'
import { LoginCredentials } from '../../login/types/login.types'
import { SignupCredentials } from '../types/signup.types'

// Simulated API endpoints - replace with actual API calls in production
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

// Simulated user database for development
const USERS: User[] = [
  {
    id: '1',
    email: 'student@eduspark.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'student',
    createdAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    email: 'teacher@eduspark.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'teacher',
    createdAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-14T08:15:00Z',
  },
]

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Generate mock JWT token
const generateToken = (user: User): string => {
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  }
  // In production, use proper JWT library
  return btoa(JSON.stringify(payload))
}

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay(1000) // Simulate network delay

    // Find user by email
    const user = USERS.find((u) => u.email === credentials.email)

    if (!user) {
      throw new Error('Invalid email or password')
    }

    // In production, hash and compare passwords properly
    if (credentials.password !== 'password123') {
      throw new Error('Invalid email or password')
    }

    // Update last login
    user.lastLoginAt = new Date().toISOString()

    const token = generateToken(user)
    const refreshToken = generateToken(user) // In production, generate different refresh token

    return {
      user,
      token,
      refreshToken,
    }
  }

  static async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    await delay(1500) // Simulate network delay

    // Check if user already exists
    const existingUser = USERS.find((u) => u.email === credentials.email)
    if (existingUser) {
      throw new Error('An account with this email already exists')
    }

    // Create new user
    const newUser: User = {
      id: (USERS.length + 1).toString(),
      email: credentials.email,
      firstName: credentials.firstName,
      lastName: credentials.lastName,
      role: credentials.role || 'student',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    }

    USERS.push(newUser)

    const token = generateToken(newUser)
    const refreshToken = generateToken(newUser)

    return {
      user: newUser,
      token,
      refreshToken,
    }
  }

  static async logout(): Promise<void> {
    await delay(500)
    // In production, invalidate tokens on server
    localStorage.removeItem('auth-token')
    localStorage.removeItem('refresh-token')
  }

  static async refreshToken(refreshToken: string): Promise<AuthResponse> {
    await delay(800)

    try {
      const payload = JSON.parse(atob(refreshToken))
      const user = USERS.find((u) => u.id === payload.userId)

      if (!user || payload.exp < Date.now()) {
        throw new Error('Invalid or expired refresh token')
      }

      const newToken = generateToken(user)
      const newRefreshToken = generateToken(user)

      return {
        user,
        token: newToken,
        refreshToken: newRefreshToken,
      }
    } catch {
      throw new Error('Invalid refresh token')
    }
  }

  static async verifyToken(token: string): Promise<User> {
    await delay(300)

    try {
      const payload = JSON.parse(atob(token))
      const user = USERS.find((u) => u.id === payload.userId)

      if (!user || payload.exp < Date.now()) {
        throw new Error('Invalid or expired token')
      }

      return user
    } catch {
      throw new Error('Invalid token')
    }
  }

  static async updateProfile(
    userId: string,
    updates: Partial<User>
  ): Promise<User> {
    await delay(1000)

    const userIndex = USERS.findIndex((u) => u.id === userId)
    if (userIndex === -1) {
      throw new Error('User not found')
    }

    USERS[userIndex] = { ...USERS[userIndex], ...updates }
    return USERS[userIndex]
  }

  static async resetPassword(email: string): Promise<void> {
    await delay(1200)

    const user = USERS.find((u) => u.email === email)
    if (!user) {
      throw new Error('No account found with this email address')
    }

    // In production, send actual password reset email
    console.log(`Password reset email sent to ${email}`)
  }

  // Utility methods for token management
  static saveTokens(token: string, refreshToken: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth-token', token)
      localStorage.setItem('refresh-token', refreshToken)
    }
  }

  static getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth-token')
    }
    return null
  }

  static getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('refresh-token')
    }
    return null
  }

  static clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth-token')
      localStorage.removeItem('refresh-token')
    }
  }
}
