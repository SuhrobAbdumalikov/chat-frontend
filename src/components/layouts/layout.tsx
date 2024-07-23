import {cn} from '@/lib/utils'
import {ILayoutPops} from './types'

export const Layout = ({children, className}: ILayoutPops) => {
  return <div className={cn('', className)}>{children}</div>
}
