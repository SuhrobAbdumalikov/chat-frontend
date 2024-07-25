import {Select as UISelect, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select'
import {ISelectProps} from './types'
import {cn} from '@/lib/utils'

export const Select = ({...props}: ISelectProps) => {
  return (
    <div className="flex flex-col items-start gap-1 w-full">
      <div className="flex items-start gap-[2px]">
        <p className="font-medium text-slate-800">{props.label}</p>
        {props.required && <span className="text-red-500">*</span>}
      </div>
      <UISelect onValueChange={props.onValueChange} value={props.value}>
        <SelectTrigger className={cn('w-full', props.triggerClassName)}>
          <SelectValue placeholder={props.placeholder} className="text-[18px]" />
        </SelectTrigger>
        <SelectContent className={props.contentClassName}>
          {props.selectItems.map(item => (
            <SelectItem key={item.value} value={item.value} className="text-[15px]">
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </UISelect>
    </div>
  )
}
