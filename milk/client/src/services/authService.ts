import api from './api'
import { AuthResponse } from '../types/user'

export const authService = {
  async register(data: {
    email: string
    password: string
    nickname: string
    phone?: string
  }): Promise<AuthResponse> {
    const response = await api.post('/auth/register', data)
    if (response.data.success) {
      const { user, accessToken, refreshToken } = response.data.data
      localStorage.setItem('milk_access_token', accessToken)
      localStorage.setItem('milk_refresh_token', refreshToken)
    }
    return response.data
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post('/auth/login', { email, password })
    if (response.data.success) {
      const { user, accessToken, refreshToken } = response.data.data
      localStorage.setItem('milk_access_token', accessToken)
      localStorage.setItem('milk_refresh_token', refreshToken)
    }
    return response.data
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } finally {
      localStorage.removeItem('milk_access_token')
      localStorage.removeItem('milk_refresh_token')
    }
  },

  async getCurrentUser() {
    const response = await api.get('/users/me')
    return response.data.data
  },

  async updateProfile(data: any) {
    const response = await api.put('/users/me', data)
    return response.data
  },

  async changePassword(oldPassword: string, newPassword: string) {
    const response = await api.put('/auth/password', { oldPassword, newPassword })
    return response.data
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('milk_access_token')
  }
}
