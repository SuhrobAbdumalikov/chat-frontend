export interface IChatItemProps {
  id: string
  avatar: string
  name: string
  latestMessage: string
  messageSendTime: string
  unread: number
  isRead: boolean
  active: boolean
  onClick?: () => void
}
