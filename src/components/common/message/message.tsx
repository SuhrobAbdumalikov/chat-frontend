import {cn} from '@/lib/utils'
import {Avatar} from '../avatar'
import {IMessageProps} from './types'

export const Message = ({messageText, avatarSrc, isMyMessage = false}: IMessageProps) => {
  return (
    <div className={cn('flex items-end justify-start gap-3 w-full my-3', {'justify-end': isMyMessage})}>
      {!isMyMessage && <Avatar src={avatarSrc} alt="message avatar" fallback="SA" />}
      <div
        className={cn(
          'bg-gray-200 dark:bg-gray-800 py-2 px-4 max-w-[400px] w-max flex-wrap rounded-r-xl rounded-tl-xl',
          {
            'bg-blue-200 dark:bg-blue-900 rounded-br-none rounded-l-xl': isMyMessage,
          },
        )}
      >
        <p>{messageText}</p>
      </div>
    </div>
  )
}
