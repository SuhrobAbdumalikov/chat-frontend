import {useEffect, useRef} from 'react'
import {Message} from '@/components/common'
import {Message as IMessage} from '@/types'
import {useGetMeQuery} from '@/api'

export const HomePage = ({data}: {data: IMessage[]}) => {
  const token = localStorage.getItem('access')
  const {data: user} = useGetMeQuery()
  const bottomRef = useRef<HTMLDivElement>(null)

  const groupedData = data.reduce<{date: string; messages: IMessage[]}[]>((acc, cur) => {
    const date = new Date(cur.created_at).toLocaleDateString('ru-RU')
    const index = acc.findIndex(a => a.date === date)
    if (index > -1) {
      acc[index].messages.push(cur)
    } else {
      acc.push({date, messages: [cur]})
    }
    return acc
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior: 'smooth'})
  }, [data])

  return (
    <div className="relative flex flex-col overflow-y-auto h-full px-4">
      {groupedData.map((item, i) => (
        <div key={i}>
          <div className="flex items-center gap-5">
            <div className="h-[1px] bg-gray-300 dark:bg-gray-600 w-full"></div>
            <p className="text-gray-500 dark:text-gray-400 text-center py-3">{item.date}</p>
            <div className="h-[1px] bg-gray-300 dark:bg-gray-600 w-full"></div>
          </div>
          <div className="flex flex-col">
            {item.messages.map(message => (
              <Message
                key={message._id}
                messageText={message.text}
                isMyMessage={message.from === user?._id}
                isRead={message.read}
                time={new Date(message.created_at).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })}
              />
            ))}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
