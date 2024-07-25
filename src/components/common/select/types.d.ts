export interface ISelectProps {
  onValueChange?: (value: string) => void
  placeholder: string
  value?: string
  selectItems: ISelectItem[]
  triggerClassName?: string
  contentClassName?: string
  label: string
  required?: boolean
}

interface ISelectItem {
  value: string
  label: string
}
