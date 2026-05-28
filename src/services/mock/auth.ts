import type { User, LoginCredentials, AuthResponse } from '@/types/auth'

const mockUser: User = {
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://i.pravatar.cc/150?img=11',
  role: 'student',
  enrolledCourses: ['c1', 'c4'],
  createdAt: '2025-08-15',
}

export async function mockLogin(credentials: LoginCredentials): Promise<AuthResponse> {
  await new Promise(resolve => setTimeout(resolve, 800))

  if (credentials.email === 'admin@eduaccess.com' && credentials.password === 'admin') {
    return {
      user: { ...mockUser, role: 'admin', name: 'Admin User', email: 'admin@eduaccess.com' },
      token: 'mock-admin-token',
    }
  }

  if (credentials.email && credentials.password.length >= 6) {
    return { user: mockUser, token: 'mock-student-token' }
  }

  throw new Error('Invalid email or password')
}

export async function mockGetCurrentUser(token: string): Promise<User> {
  await new Promise(resolve => setTimeout(resolve, 300))
  if (token) return mockUser
  throw new Error('Unauthorized')
}
