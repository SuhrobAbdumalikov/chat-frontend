import {cn} from '@/lib/utils'
import {Avatar} from '../avatar'
import {IChatItemProps} from './types'
import {IoCheckmarkDoneOutline} from 'react-icons/io5'

export const ChatItem = ({
  latestMessage,
  name,
  unread,
  isRead,
  avatar,
  active,
  messageSendTime,
  onClick,
}: Partial<IChatItemProps>) => {
  return (
    <button
      className="flex hover:bg-[#d1d5db] dark:hover:bg-gray-700 transition-colors duration-200 ease-in-out items-center gap-2 relative py-3 px-2"
      onClick={onClick}
    >
      {unread! > 0 && (
        <p className="font-medium text-[13px] bg-red-500 flex items-center absolute right-2 top-2 justify-center w-6 h-6 rounded-full text-white">
          {unread}
        </p>
      )}
      <div className="relative">
        <Avatar src={avatar} alt="avatar image" fallback={name?.slice(0, 1)} />
        <div
          className={cn(
            'bg-gray-200 w-3 h-3 absolute bottom-0 right-1 rounded-full border-2 border-white dark:border-[#020817]',
            {'bg-green-500': active},
          )}
        />
      </div>
      <div className="flex flex-col items-start">
        <h3 className="font-bold">{name}</h3>
        <div className="flex items-center">
          <p className="truncate w-[180px] text-start text-[14px] font-medium text-gray-600 dark:text-gray-500">
            {latestMessage}
          </p>
          <div className="flex items-center justify-end gap-1 w-[80px]">
            {isRead && <IoCheckmarkDoneOutline className="text-gray-400 dark:text-slate-500" />}
            <p className="text-[13px] text-gray-400 dark:text-slate-500">
              {new Date(messageSendTime as string).toLocaleTimeString('us-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
              })}
            </p>
          </div>
        </div>
      </div>
    </button>
  )
}
