import {AvatarFallback, AvatarImage, Avatar as UIAvatar} from '@/components/ui/avatar'
import {IAvatarProps} from './types'

export const Avatar = ({src, fallback, alt, isBig = true}: Partial<IAvatarProps>) => {
  return (
    <UIAvatar style={{width: isBig ? '50px' : '40px', height: isBig ? '50px' : '40px'}}>
      <AvatarImage src={src} alt={alt} />
      <AvatarFallback>{fallback}</AvatarFallback>
    </UIAvatar>
  )
}
