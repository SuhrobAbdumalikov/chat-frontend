export interface IPopOverProps {
  open: boolean
  trigger: React.ReactNode
  children: React.ReactNode
  side: 'top' | 'right' | 'bottom' | 'left'
  contentClassName: string
  onOpenChange: (value: boolean) => void | boolean
}
