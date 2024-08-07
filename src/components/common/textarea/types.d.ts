export interface Props {
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  value: string
  placeholder: string
  className: string
  disabled: boolean
}
