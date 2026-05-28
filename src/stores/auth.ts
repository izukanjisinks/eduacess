import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login, getCurrentUser, logout as apiLogout } from '@/services/api/auth'
import { storage } from '@/services/storage'
import type { User, LoginCredentials } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(storage.getToken())
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isInstructor = computed(() => user.value?.role === 'instructor' || isAdmin.value)

  async function signIn(credentials: LoginCredentials) {
    loading.value = true
    error.value = null
    try {
      const response = await login(credentials)
      user.value = response.user
      token.value = response.token
      storage.setToken(response.token)
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchCurrentUser() {
    if (!token.value) return
    try {
      user.value = await getCurrentUser(token.value)
    } catch {
      logout()
    }
  }

  function logout() {
    apiLogout()
    user.value = null
    token.value = null
    storage.removeToken()
  }

  return { user, token, loading, error, isAuthenticated, isAdmin, isInstructor, signIn, fetchCurrentUser, logout }
})
