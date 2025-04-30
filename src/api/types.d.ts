import {Message, User} from '@/types'
import {User} from 'lucide-react'

export interface GetMeResponse extends User {}

export interface GetChatsRequest {
  search?: string
}

export interface GetChatsResponse extends User {}

export interface GetChatMessagesRequest {
  id: string
}
export interface GetChatMessagesResponse extends Message {}

export interface SenMessageRequest {
  to: string
  text: string
}
export interface SenMessageResponse extends Message {}
