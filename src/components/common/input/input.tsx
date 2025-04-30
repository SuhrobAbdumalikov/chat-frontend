import {cn} from '@/lib/utils'
import {IInputPops} from './types'
import {Input as UInput} from '../../ui/input'

export const Input = ({
  rightAccessories,
  leftAccessories,
  onChange,
  placeholder,
  contentClassName,
  inputClassName,
  onlyLeftAccessories = false,
  onlyRightAccessories = false,
  value,
  onEnterPress,
}: Partial<IInputPops>) => {
  return (
    <div className={cn('flex items-center w-full relative', contentClassName)}>
      {onlyLeftAccessories && <div className="absolute left-3">{leftAccessories}</div>}
      <UInput
        onKeyDown={e => {
          if (e.key === 'Enter') {
            e.preventDefault()
            onEnterPress?.()
          }
        }}
        type="text"
        onChange={onChange}
        placeholder={placeholder}
        value={value}
        className={cn(
          'border border-gray-300 dark:border-slate-900 transition-colors duration-300 ease-in-out w-full py-2 pl-4 rounded-[20px] placeholder:font-medium placeholder:text-gray-400 font-medium',
          {'pl-10': onlyLeftAccessories},
          {'pr-10': onlyRightAccessories},
          inputClassName,
        )}
      />
      {onlyRightAccessories && <div className="absolute right-3">{rightAccessories}</div>}
    </div>
  )
}
