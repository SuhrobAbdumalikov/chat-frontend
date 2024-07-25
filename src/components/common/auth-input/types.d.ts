export interface IAuthInputProps {
  label: string
  placeholder: string
  type: 'email' | 'password' | 'text'
  required: boolean
  inputClassName?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  value?: string
}
