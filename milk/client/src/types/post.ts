import { UserSummary } from './user'

export interface Comment {
  _id: string
  // The current backend only populates comments in some endpoints; keep the
  // raw ObjectId shape representable until the contract is normalized.
  author: UserSummary | string
  content: string
  likes: string[]
  createdAt: string
  updatedAt: string
}

export interface Post {
  _id: string
  author: UserSummary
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
