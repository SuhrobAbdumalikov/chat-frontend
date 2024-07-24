export interface IAlertModalProps {
  trigger: React.ReactNode
  open: boolean
  title: string
  description: string
  cancelText: string
  actionText: string
  onClose: () => void
  onAction: () => void
}
