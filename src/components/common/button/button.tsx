import {Button as UIButton} from '@/components/ui/button'
import {IButtonProps} from './types'

export const Button = ({children, onClick}: Partial<IButtonProps>) => {
  return (
    <UIButton
      className="bg-[#005FFF] w-full tracking-wide uppercase hover:bg-blue-700 transition-colors font-medium duration-500 ease-in-out text-white py-6"
      onClick={onClick}
    >
      {children}
    </UIButton>
  )
}
