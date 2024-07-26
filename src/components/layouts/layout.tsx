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
import EmojiPicker, {EmojiStyle, SuggestionMode, Theme} from 'emoji-picker-react'
import {useEffect, useState} from 'react'

export const Layout = ({children, contentClassName}: ILayoutPops) => {
  const isChatSelected = true
  const haveThisChatMessages = true
  const active = true
  const theme = localStorage.getItem('dark')

  const [openEmojiPicker, setOpenEmojiPicker] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [activeTheme, setActiveTheme] = useState(Theme.LIGHT)

  const openEmojiPickerHandler: React.MouseEventHandler<SVGElement> = e => {
    e.stopPropagation()
    e.preventDefault()
    setOpenEmojiPicker(!openEmojiPicker)
  }

  const handleEmojiClick = (emoji: any) => {
    setInputValue(prev => prev + emoji.emoji)
  }

  useEffect(() => {
    if (theme === 'true') {
      setActiveTheme(Theme.DARK)
    } else {
      setActiveTheme(Theme.LIGHT)
    }
  }, [theme])

  return (
    <div className={cn('flex items-start w-full relative', contentClassName)}>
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
            inputClassName="dark:bg-gray-800 focus:border-gray-600"
            leftAccessories={<CiSearch size={24} className="text-gray-400 dark:text-gray-500" />}
          />
        </div>
        <div className="mt-[58px] h-full w-full overflow-y-auto new-scrollbar overflow-x-hidden mr-[1px]">
          {CHAT_DATA.map((chat: IChatItemProps) => (
            <ChatItem {...chat} key={chat.id} />
          ))}
        </div>
      </div>
      <div className="w-full h-screen relative">
        {/* Top Header */}
        {isChatSelected && (
          <div className="w-full flex fixed bg-white dark:bg-black z-30 items-center gap-3 px-3 py-2 border-b-2">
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
          <div className="p-3 overflow-y-auto h-full pt-[70px] pb-[70px] new-scrollbar">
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
        {/* Bottom Input */}
        {isChatSelected && (
          <div className="flex items-center absolute bg-white dark:bg-black bottom-0 w-full gap-5 px-32 pt-2 pb-4">
            <Input
              inputClassName="dark:bg-gray-800 focus:border-gray-600"
              placeholder="Type your message"
              onlyRightAccessories
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              rightAccessories={
                <BsEmojiSmile
                  size={24}
                  className="text-gray-400 dark:text-gray-600 cursor-pointer"
                  onClick={openEmojiPickerHandler}
                />
              }
            />
            <button className="bg-gray-400 dark:bg-gray-700 w-10 h-10 z-50 flex items-center justify-center rounded-full">
              <IoSend size={25} color="white" />
            </button>
          </div>
        )}
      </div>
      <div
        className={cn('absolute w-full h-full -z-50', {'z-0': openEmojiPicker})}
        onClick={() => setOpenEmojiPicker(false)}
      />
      {openEmojiPicker && (
        <EmojiPicker
          onEmojiClick={handleEmojiClick}
          style={{position: 'absolute', bottom: '70px', right: '20px', zIndex: 100}}
          theme={activeTheme}
          skinTonesDisabled
          emojiStyle={EmojiStyle.APPLE}
          suggestedEmojisMode={SuggestionMode.RECENT}
        />
      )}
    </div>
  )
}
