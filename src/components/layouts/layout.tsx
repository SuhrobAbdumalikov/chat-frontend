import {cn} from '@/lib/utils'
import {ILayoutPops} from './types'
import {Avatar, ChatItem, Input} from '../common'
import {CiSearch, CiChat1} from 'react-icons/ci'
import {HiMiniChevronUpDown} from 'react-icons/hi2'
import {Menu} from './components'
import {MdSend} from 'react-icons/md'
import {HomePage} from '../pages'
import {useEffect, useState} from 'react'
import {io} from 'socket.io-client'
import {RiUserSearchLine} from 'react-icons/ri'
import {User} from '@/types'
import {useGetMeQuery, useLazyGetChatMessagesQuery, useLazyGetChatsQuery, useSendMessageMutation} from '@/api'
import {Loader2} from 'lucide-react'
import {SERVER_URL} from '@/constants'

export const Layout = ({contentClassName}: ILayoutPops) => {
  const [searchChats, setSearchChats] = useState('')
  const [selectedChat, setSelectedChat] = useState<User | undefined>()
  const [inputValue, setInputValue] = useState('')

  const {data: user} = useGetMeQuery()
  const [fetchChats, {data: chats, isLoading: isLoadingChats}] = useLazyGetChatsQuery()
  const [fetchChatMessages, {data: messages, isLoading: isLoadingMessages}] = useLazyGetChatMessagesQuery()
  const [sendMessage, {isLoading: isSending}] = useSendMessageMutation()

  useEffect(() => {
    fetchChats({})

    const socket = io(SERVER_URL, {
      auth: {token: localStorage.getItem('access')},
    })
    const events = ['message', 'read', 'online', 'offline']
    events.forEach(event => socket.on(event, () => fetchChats({search: searchChats})))
    return () => events.forEach(event => socket.off(event))
  }, [])

  useEffect(() => {
    if (selectedChat?._id) {
      fetchChatMessages({id: selectedChat._id})
    }

    if ((selectedChat?.unreadCount ?? 0) > 0) {
      fetchChats({})
    }
  }, [selectedChat])

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchChats({search: searchChats})
    }, 300)
    return () => clearTimeout(timeout)
  }, [searchChats])

  const onSendMessage = async () => {
    if (!inputValue.trim() || !selectedChat?._id) return
    await sendMessage({text: inputValue, to: selectedChat._id})
    setInputValue('')
    fetchChats({})
  }

  useEffect(() => {
    if (!selectedChat) return
    const found = chats?.find((chat: User) => chat._id === selectedChat._id)
    if (!found) return
    const changed =
      found.online !== selectedChat.online ||
      found.name !== selectedChat.name ||
      found.avatar !== selectedChat.avatar ||
      found.unreadCount !== selectedChat.unreadCount ||
      found.lastMessage !== selectedChat.lastMessage
    if (changed) setSelectedChat(found)
  }, [chats])

  return (
    <div className={cn('flex items-start w-full relative', contentClassName)}>
      <div className="flex flex-col items-start relative w-[450px] border-r-2 border-gray-300 dark:border-gray-700 h-screen">
        <div className="flex items-center gap-4 py-2 px-4 absolute top-0 w-full">
          <Menu
            trigger={
              <button>
                <HiMiniChevronUpDown size={26} className="text-gray-500 dark:text-slate-100" />
              </button>
            }
            data={user}
          />
          <Input
            placeholder="Search..."
            onlyLeftAccessories
            inputClassName="dark:bg-gray-800 focus:border-gray-600"
            leftAccessories={<CiSearch size={24} className="text-gray-400 dark:text-gray-500" />}
            onChange={e => setSearchChats(e.target.value)}
            value={searchChats}
          />
        </div>
        <div className="mt-[58px] h-full w-full overflow-y-auto new-scrollbar overflow-x-hidden mr-[1px]">
          {isLoadingChats ? (
            <p className="text-gray-500 dark:text-gray-600 font-medium text-base mt-10 text-center">Loading...</p>
          ) : chats && chats?.length > 0 ? (
            chats?.map(user => (
              <ChatItem
                key={user._id}
                avatar={user?.avatar}
                name={user.name}
                active={user.online}
                isRead={user?.lastMessage?.read}
                latestMessage={user?.lastMessage?.text}
                messageSendTime={user.lastMessage.created_at}
                unread={user?.unreadCount}
                onClick={() => setSelectedChat(user)}
              />
            ))
          ) : (
            <div className="flex flex-col items-center gap-3 mt-10">
              <RiUserSearchLine size={40} className="text-gray-400 dark:text-gray-600" />
              <h3 className="text-gray-400 dark:text-gray-600 font-medium text-base">No chat users found</h3>
            </div>
          )}
        </div>
      </div>

      <div className="w-full h-screen relative">
        {/* Chat Header */}
        {selectedChat && (
          <div className="w-full flex fixed bg-white dark:bg-[#020817] z-30 items-center gap-3 px-3 py-2 border-b-2">
            <div className="relative">
              <Avatar src={selectedChat?.avatar} alt="avatar image" fallback={selectedChat?.name?.slice(0, 1)} />
              <div
                className={cn(
                  'bg-gray-200 w-3 h-3 absolute bottom-[2px] right-0 rounded-full border-2 border-white dark:border-[#020817]',
                  {'bg-green-500': selectedChat.online},
                )}
              />
            </div>
            <div className="flex flex-col items-start">
              <h3 className="font-bold">{selectedChat?.name}</h3>
              <p
                className={cn('text-[14px] font-medium', {
                  'text-green-500': selectedChat.online,
                  'text-gray-600 dark:text-gray-500': !selectedChat.online,
                })}
              >
                {selectedChat.online ? 'online' : 'offline'}
              </p>
            </div>
          </div>
        )}

        {/* Chat Messages */}
        {selectedChat ? (
          <div className="p-3 overflow-y-auto h-full pt-[70px] pb-[70px] new-scrollbar">
            {isLoadingMessages ? (
              <p className="text-gray-500 dark:text-gray-600 font-medium text-base mt-20 text-center">Loading...</p>
            ) : messages?.length ? (
              <HomePage data={messages} />
            ) : (
              <div className="flex flex-col items-center justify-center w-full mt-[170px]">
                <CiChat1 size={150} className="text-gray-300 dark:text-gray-600" />
                <h3 className="text-gray-300 dark:text-gray-600 font-medium text-lg">No messages here yet...</h3>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center w-full mt-[220px]">
            <CiChat1 size={150} className="text-gray-400 dark:text-gray-600" />
            <h3 className="text-gray-400 dark:text-gray-600 font-medium text-lg">No chats here yet...</h3>
          </div>
        )}

        {/* Chat Input */}
        {selectedChat && (
          <div className="flex items-center fixed bg-white dark:bg-[#020817] bottom-0 w-full gap-3 px-10 pt-2 pb-3">
            <Input
              inputClassName="dark:bg-gray-800 focus:border-gray-600 max-h-10"
              placeholder="Type your message"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onEnterPress={onSendMessage}
              contentClassName="w-[40%] md:w-[70%]"
            />
            <button
              onClick={onSendMessage}
              className="bg-gray-400 dark:bg-gray-700 w-10 h-10 z-50 flex items-center justify-center rounded-full"
            >
              {isSending ? <Loader2 className="animate-spin" /> : <MdSend size={24} color="white" />}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// const [selectedChat, setSelectedChat] = useState<User | undefined>(undefined)
//   const [selectedChatMessages, setSelectedChatMessages] = useState<Message[]>([])
//   const [user, setUser] = useState<User | undefined>(undefined)
//   const [searchChats, setSearchChats] = useState('')
//   const [openEmojiPicker, setOpenEmojiPicker] = useState(false)
//   const [inputValue, setInputValue] = useState('')
//   const [chats, setChats] = useState<User[]>([])

//   const fetchMe = async () => {
//     const res = await fetch('http://localhost:8080/me', {
//       headers: {
//         authorization: localStorage.getItem('access') as string,
//       },
//     })
//     const data = await res.json()
//     setUser(data)
//   }

//   const fetchChats = async () => {
//     const res = await fetch(http://localhost:8080/chats${searchChats ? ?search=${searchChats} : ''}, {
//       headers: {
//         authorization: localStorage.getItem('access') as string,
//       },
//     })
//     const data = await res.json()
//     setChats(data)
//   }

//   const fetchChatMessages = async (id: string) => {
//     const res = await fetch(http://localhost:8080/chat/${id}, {
//       headers: {
//         authorization: localStorage.getItem('access') as string,
//       },
//     })
//     const data = await res.json()
//     setSelectedChatMessages(data)
//     if ((selectedChat?.unreadCount ?? 0) > 0) {
//       fetchChats()
//     }
//   }

//   const onSendMessage = () => {
//     if (!inputValue.trim() || !selectedChat?._id) return
//     setInputValue('')
//     fetch('http://localhost:8080/message', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         authorization: localStorage.getItem('access') as string,
//       },
//       body: JSON.stringify({text: inputValue, to: selectedChat._id}),
//     }).then(fetchChats)
//   }

//   useEffect(() => {
//     fetchChats()
//     fetchMe()

//     const socket = io('http://localhost:8080', {
//       auth: {
//         token: localStorage.getItem('access'),
//       },
//     })
//     const events = ['message', 'read', 'online', 'offline']
//     events.forEach(event => socket.on(event, fetchChats))
//     return () => events.forEach(event => socket.off(event, fetchChats))
//   }, [])

//   useEffect(() => {
//     if (selectedChat?._id) {
//       fetchChatMessages(selectedChat._id)
//     }
//   }, [selectedChat])

//   useEffect(() => {
//     if (!selectedChat) return
//     const foundChat = chats.find(chat => chat._id === selectedChat._id)
//     if (!foundChat) return

//     if (
//       foundChat.online !== selectedChat.online ||
//       foundChat.name !== selectedChat.name ||
//       foundChat.avatar !== selectedChat.avatar ||
//       foundChat.unreadCount !== selectedChat.unreadCount ||
//       foundChat.lastMessage !== selectedChat.lastMessage
//     ) {
//       setSelectedChat(foundChat)
//     }
//   }, [chats])

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       fetchChats()
//     }, 300)
//     return () => clearTimeout(timeout)
//   }, [searchChats])
