import {cn} from '@/lib/utils'
import {Props} from './types'

export const Textarea = ({onChange, value, disabled, placeholder, className}: Partial<Props>) => (
  <textarea
    onChange={onChange}
    value={value}
    disabled={disabled}
    placeholder={placeholder}
    className={cn('', className)}
  />
)
