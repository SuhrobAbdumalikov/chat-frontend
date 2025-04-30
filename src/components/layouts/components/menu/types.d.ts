import {User} from '@/types'

export interface IMenuProps {
  open: boolean
  trigger: React.ReactNode
  contentClassName: string
  onOpenChange: (value: boolean) => void | boolean
  data: User
}
