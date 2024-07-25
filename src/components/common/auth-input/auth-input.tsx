import {Input} from '@/components/ui/input'
import {IAuthInputProps} from './types'
import {useMemo, useState} from 'react'
import {IoEye, IoEyeOff} from 'react-icons/io5'
import {cn} from '@/lib/utils'

export const AuthInput = ({...props}: Partial<IAuthInputProps>) => {
  const [showPassword, setShowPassword] = useState(false)

  useMemo(() => {
    props.type = props.type || 'text'
  }, [props.type])

  return (
    <div className="flex flex-col items-start gap-1 w-full relative">
      <div className="flex items-start gap-[2px]">
        <p className="font-medium text-slate-800">{props.label}</p>
        {props.required && <span className="text-red-500">*</span>}
      </div>
      <Input
        autoComplete="off"
        type={props.type === 'password' ? (showPassword ? 'text' : 'password') : props.type}
        placeholder={props.placeholder}
        className={cn('focus:border-blue-500 w-full rounded-lg py-6 text-[15px]', props.inputClassName)}
        onChange={props.onChange}
        value={props.value}
      />
      {props.type === 'password' && (
        <button onClick={() => setShowPassword(prev => !prev)} className="absolute bottom-3 right-3">
          {showPassword === false ? <IoEye size={22} /> : <IoEyeOff size={22} />}
        </button>
      )}
    </div>
  )
}
