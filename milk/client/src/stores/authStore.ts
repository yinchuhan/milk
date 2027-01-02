import { create } from 'zustand'
import { User } from '../types/user'
import { authService } from '../services/authService'

const hasStoredToken = () =>
  typeof window !== 'undefined' && !!localStorage.getItem('milk_access_token')

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<boolean>
  register: (data: {
    email: string
    password: string
    nickname: string
    phone?: string
  }) => Promise<boolean>
  logout: () => Promise<void>
  loadUser: () => Promise<void>
  updateUser: (user: User) => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: hasStoredToken(),
  isLoading: hasStoredToken(),
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const response = await authService.login(email, password)
      if (response.success && response.data) {
        set({
          user: response.data.user,
          isAuthenticated: true,
          isLoading: false
        })
        return true
      }

      set({ error: response.message || '登录失败', isLoading: false })
      return false
    } catch (error: any) {
      set({
        error: error.response?.data?.message || '网络错误，请稍后重试',
        isLoading: false
      })
      return false
    }
  },

  register: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const response = await authService.register(data)
      if (response.success && response.data) {
        set({
          user: response.data.user,
          isAuthenticated: true,
          isLoading: false
        })
        return true
      }

      set({ error: response.message || '注册失败', isLoading: false })
      return false
    } catch (error: any) {
      set({
        error: error.response?.data?.message || '网络错误，请稍后重试',
        isLoading: false
      })
      return false
    }
  },

  logout: async () => {
    try {
      await authService.logout()
    } catch {
      // authService already clears local tokens in its finally block.
      // Server-side revocation failure must not block local logout.
    } finally {
      set({ user: null, isAuthenticated: false, error: null })
    }
  },

  loadUser: async () => {
    if (!authService.isAuthenticated()) {
      set({ user: null, isAuthenticated: false, isLoading: false })
      return
    }

    set({ isLoading: true })
    try {
      const user = await authService.getCurrentUser()
      set({ user, isAuthenticated: true, isLoading: false })
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false })
    }
  },

  updateUser: (user) => set({ user }),

  clearError: () => set({ error: null })
}))
