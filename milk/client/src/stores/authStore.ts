import { create } from 'zustand'
import { User } from '../types/user'
import { authService } from '../services/authService'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => Promise<void>
  loadUser: () => Promise<void>
  updateUser: (user: User) => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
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
      } else {
        set({ error: response.message || '登录失败', isLoading: false })
      }
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || '网络错误，请稍后重试', 
        isLoading: false 
      })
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
      } else {
        set({ error: response.message || '注册失败', isLoading: false })
      }
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || '网络错误，请稍后重试', 
        isLoading: false 
      })
    }
  },

  logout: async () => {
    await authService.logout()
    set({ user: null, isAuthenticated: false })
  },

  loadUser: async () => {
    if (!authService.isAuthenticated()) return
    
    set({ isLoading: true })
    try {
      const user = await authService.getCurrentUser()
      set({ user, isAuthenticated: true, isLoading: false })
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false })
    }
  },

  updateUser: (user) => set({ user }),

  clearError: () => set({ error: null })
}))
