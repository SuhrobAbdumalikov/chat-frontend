import {Switch as UISwitch} from '@/components/ui/switch'
import {ISwitchProps} from './types'

export const Switch = ({checked, onCheckedChange}: Partial<ISwitchProps>) => {
  return <UISwitch checked={checked} onCheckedChange={onCheckedChange} />
}
