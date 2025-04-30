import {cn} from '@/lib/utils'
import {IMessageProps} from './types'
import {IoCheckmarkDoneOutline, IoCheckmarkOutline} from 'react-icons/io5'

export const Message = ({messageText, isMyMessage = false, isRead = false, time}: IMessageProps) => {
  return (
    <div className={cn('flex items-end justify-start gap-3 w-full my-3', {'justify-end': isMyMessage})}>
      <div
        className={cn('bg-gray-200 dark:bg-gray-800 py-2 px-4 max-w-[400px] flex-wrap rounded-r-3xl rounded-tl-3xl', {
          'bg-[#7678EE] dark:bg-[#393b9d] rounded-br-none rounded-l-3xl': isMyMessage,
        })}
      >
        <p className={cn('text-sm', {'text-white': isMyMessage})}>{messageText}</p>
        <div className="flex items-end justify-end gap-2">
          <p className={cn('text-[10px] font-thin dark:text-gray-200', isMyMessage && 'text-gray-200')}>{time}</p>
          {isMyMessage && (
            <>
              {isRead ? (
                <IoCheckmarkDoneOutline className="text-gray-200" />
              ) : (
                <IoCheckmarkOutline className="text-gray-200" />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
