export type Message = {
  _id: string
  from: string
  to: string
  read: boolean
  image?: string
  text: string
  created_at: string
  updatedAt: string
}

export type User = {
  _id: string
  name: string
  avatar?: string
  online: boolean
  lastMessage: Message
  unreadCount: number
}
