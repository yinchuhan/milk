import api from './api'
import { ApiResponse, AuthResponse, User } from '../types/user'

const ACCESS_TOKEN_KEY = 'milk_access_token'
const REFRESH_TOKEN_KEY = 'milk_refresh_token'

export const authService = {
  async register(data: {
    email: string
    password: string
    nickname: string
    phone?: string
  }): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', data)
    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken } = response.data.data
      localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    }
    return response.data
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', { email, password })
    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken } = response.data.data
      localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    }
    return response.data
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } finally {
      localStorage.removeItem(ACCESS_TOKEN_KEY)
      localStorage.removeItem(REFRESH_TOKEN_KEY)
    }
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get<ApiResponse<User>>('/users/me')
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || '获取当前用户失败')
    }
    return response.data.data
  },

  async updateProfile(data: Partial<Pick<User, 'nickname' | 'signature' | 'gender' | 'birthday' | 'location' | 'backgroundImage' | 'avatar' | 'privacy'>>): Promise<User> {
    const response = await api.put<ApiResponse<User>>('/users/me', data)
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || '资料更新失败')
    }
    return response.data.data
  },

  async changePassword(oldPassword: string, newPassword: string) {
    const response = await api.put('/auth/password', { oldPassword, newPassword })
    return response.data
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(ACCESS_TOKEN_KEY)
  }
}
