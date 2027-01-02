export interface User {
  _id: string
  email: string
  phone?: string
  nickname: string
  avatar: string
  signature?: string
  gender: 0 | 1 | 2
  birthday?: string
  location?: string
  backgroundImage?: string
  level: number
  experience: number
  followers: string[]
  following: string[]
  friends: string[]
  privacy: {
    profileVisibility: 0 | 1 | 2
    postVisibility: 0 | 1 | 2
    friendRequestApproval: 0 | 1
  }
  isOnline: boolean
  lastSeen?: string
  createdAt: string
  updatedAt: string
}

/**
 * Embedded user projections and intentionally partial UI fixtures only
 * guarantee the fields rendered by common components.
 */
export type UserSummary = Partial<User> & Pick<User, 'nickname'>

export interface AuthResponse {
  success: boolean
  message?: string
  data?: {
    user: User
    accessToken: string
    refreshToken: string
  }
}

export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data?: T
  errors?: Array<{ field: string; message: string }>
}

export interface PaginatedResponse<T> {
  success: boolean
  data: {
    items: T[]
    total: number
    page: number
    limit: number
    hasMore: boolean
  }
}
