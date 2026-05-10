import { User } from './user'

export interface Message {
  _id: string
  conversation: string
  sender: User
  type: 'text' | 'image' | 'file' | 'emoji'
  content: string
  status: 0 | 1 | 2
  createdAt: string
  updatedAt: string
}

export interface Conversation {
  _id: string
  participants: User[]
  lastMessage?: Message
  unreadCount: number
  createdAt: string
  updatedAt: string
}

export interface CreateMessageData {
  conversation?: string
  recipient?: string
  type: 'text' | 'image' | 'file' | 'emoji'
  content: string
}
