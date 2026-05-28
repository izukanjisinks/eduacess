import { mockLogin, mockGetCurrentUser } from '@/services/mock/auth'
import type { LoginCredentials, AuthResponse, User } from '@/types/auth'

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  return mockLogin(credentials)
}

export async function getCurrentUser(token: string): Promise<User> {
  return mockGetCurrentUser(token)
}

export async function logout(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 200))
}
