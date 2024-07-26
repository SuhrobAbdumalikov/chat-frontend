export interface IModalProps {
  open: boolean
  title: string
  contentClassName?: string
  children: React.ReactNode
  onOpenChange: () => void
}
