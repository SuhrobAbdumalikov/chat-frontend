import {cn} from '@/lib/utils'
import {ILayoutPops} from './types'
import {Avatar, ChatItem, Input} from '../common'
import {CiSearch} from 'react-icons/ci'
import {HiMiniBars3CenterLeft} from 'react-icons/hi2'
import {CHAT_DATA} from '@/mock'
import {IChatItemProps} from '../common/chat-item/types'
import {Menu} from './components'
import {IoSend} from 'react-icons/io5'
import {BsEmojiSmile} from 'react-icons/bs'
import {CiChat1} from 'react-icons/ci'

export const Layout = ({children, contentClassName}: ILayoutPops) => {
  const isChatSelected = true
  const haveThisChatMessages = false
  const active = true

  return (
    <div className={cn('flex items-start', contentClassName)}>
      <div className="flex flex-col items-start relative w-[450px] border-r-2 border-gray-300 dark:border-gray-700 h-screen">
        <div className="flex items-center gap-4 py-2 px-4 absolute top-0 w-full">
          <Menu
            trigger={
              <button>
                <HiMiniBars3CenterLeft size={26} className="text-black dark:text-slate-100" />
              </button>
            }
          />
          <Input
            placeholder="Search..."
            onlyLeftAccessories
            contentClassName="group"
            leftAccessories={
              <CiSearch size={24} className="text-gray-400 dark:text-gray-500 group-focus:text-red-500" />
            }
          />
        </div>
        <div className="mt-[58px] h-full w-full overflow-y-auto new-scrollbar overflow-x-hidden mr-[1px]">
          {CHAT_DATA.map((chat: IChatItemProps) => (
            <ChatItem {...chat} key={chat.id} />
          ))}
        </div>
      </div>
      <div className="w-full h-screen relative">
        {isChatSelected && (
          <div className="w-full flex fixed items-center gap-3 px-3 py-2 border-b-2">
            <div className="relative">
              <Avatar src="https://randomuser.me/api/portraits/men/14.jpg" alt="avatar image" fallback="SA" />
              <div
                className={cn(
                  'bg-gray-200 w-3 h-3 absolute bottom-[2px] right-0 rounded-full border-2 border-white dark:border-black',
                  {
                    'bg-green-500': active,
                  },
                )}
              />
            </div>
            <div className="flex flex-col items-start">
              <h3 className="font-bold">John Doe</h3>
              <p
                className={cn('text-start text-[14px] font-medium text-gray-600 dark:text-gray-300', {
                  'text-green-500 dark:text-green-500': active,
                })}
              >
                {active ? 'online' : 'online just now'}
              </p>
            </div>
          </div>
        )}
        {isChatSelected ? (
          <div className="p-3 mt-[67px]">
            {haveThisChatMessages ? (
              children
            ) : (
              <div className="flex flex-col items-center justify-center w-full mt-[170px]">
                <CiChat1 size={150} className="text-gray-300 dark:text-gray-600" />
                <h3 className="text-gray-300 dark:text-gray-600 font-medium text-lg">No messages here yet...</h3>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center w-full mt-[220px]">
            <CiChat1 size={150} className="text-gray-300 dark:text-gray-600" />
            <h3 className="text-gray-300 dark:text-gray-600 font-medium text-lg">No chats here yet...</h3>
          </div>
        )}
        {isChatSelected && (
          <div className="flex items-center absolute bottom-0 w-full gap-5 px-32 pt-2 pb-4">
            <Input
              inputClassName="dark:bg-gray-800 focus:border-gray-600"
              placeholder="Type your message"
              onlyRightAccessories
              rightAccessories={<BsEmojiSmile size={24} color="gray" />}
            />
            <button className="bg-gray-400 dark:bg-gray-700 w-10 h-10 flex items-center justify-center rounded-full">
              <IoSend size={25} color="white" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
