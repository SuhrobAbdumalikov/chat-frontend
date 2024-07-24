import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover'
import {IPopOverProps} from './types'
import {cn} from '@/lib/utils'

export const PopOver = ({open, onOpenChange, trigger, side, children, contentClassName}: Partial<IPopOverProps>) => {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger>{trigger}</PopoverTrigger>
      <PopoverContent side={side} className={cn('p-0', contentClassName)}>
        {children}
      </PopoverContent>
    </Popover>
  )
}
