import {cn} from '@/lib/utils'
import {IconProps} from './types'

export const Icon = ({className, viewBox, children, fill}: Partial<IconProps>) => (
  <svg viewBox={viewBox || '0 0 20 20'} fill={fill} className={cn('w-5 h-5', className)}>
    {children}
  </svg>
)
