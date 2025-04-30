export type Message = {
  _id: string
  from: string
  to: string
  read: boolean
  image?: string
  text: string
  createdAt: string
  updatedAt: string
}

export type User = {
  _id: string
  fullName: string
  avatar?: string
  online: boolean
  lastMessage: Message
  unreadCount: number
}
