export interface IInputPops {
  rightAccessories: React.ReactNode
  leftAccessories: React.ReactNode
  onlyLeftAccessories: boolean
  onlyRightAccessories: boolean
  placeholder: string
  inputClassName: string
  contentClassName: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  value: string
  onEnterPress?: () => void
}
