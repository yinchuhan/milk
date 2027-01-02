import api from './api'
import { ApiResponse, PaginatedResponse } from '../types/user'
import { CreatePostData, Post } from '../types/post'

export interface PostListParams {
  page?: number
  limit?: number
  type?: 'all' | 'following' | 'user'
}

export interface LikeResult {
  liked: boolean
  likesCount: number
}

export const postService = {
  async list(params: PostListParams = {}): Promise<PaginatedResponse<Post>> {
    const response = await api.get<PaginatedResponse<Post>>('/posts', { params })
    return response.data
  },

  async create(data: CreatePostData): Promise<Post> {
    const response = await api.post<ApiResponse<Post>>('/posts', data)
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || '发布失败')
    }
    return response.data.data
  },

  async toggleLike(postId: string): Promise<LikeResult> {
    const response = await api.post<ApiResponse<LikeResult>>(`/posts/${postId}/like`)
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || '点赞失败')
    }
    return response.data.data
  }
}
