import { User } from './user'

export interface Comment {
  _id: string
  author: User
  content: string
  likes: string[]
  createdAt: string
  updatedAt: string
}

export interface Post {
  _id: string
  author: User
  content: string
  images: string[]
  videos: string[]
  topics: string[]
  mentions: string[]
  likes: string[]
  comments: Comment[]
  shares: number
  visibility: 0 | 1 | 2
  allowComment: boolean
  createdAt: string
  updatedAt: string
}

export interface CreatePostData {
  content: string
  images?: string[]
  videos?: string[]
  topics?: string[]
  mentions?: string[]
  visibility?: 0 | 1 | 2
  allowComment?: boolean
}
