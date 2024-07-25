import {Message} from '@/components/common'

export const HomePage = () => {
  return (
    <div className="relative">
      {Array.from({length: 3}).map((_, i) => (
        <Message
          key={i}
          avatarSrc="https://randomuser.me/api/portraits/men/14.jpg"
          messageText="Hello bro, what is that ?  what are you doing now"
        />
      ))}
      {Array.from({length: 5}).map((_, i) => (
        <Message
          key={i}
          avatarSrc="https://randomuser.me/api/portraits/men/14.jpg"
          messageText="I am currently working in my office, what about you"
          isMyMessage
        />
      ))}
      {Array.from({length: 8}).map((_, i) => (
        <Message
          key={i}
          avatarSrc="https://randomuser.me/api/portraits/men/14.jpg"
          messageText="I am currently doing nothing, just chilling in my room"
        />
      ))}
      {Array.from({length: 3}).map((_, i) => (
        <Message
          key={i}
          avatarSrc="https://randomuser.me/api/portraits/men/14.jpg"
          messageText="That's cool, I am also chilling in my room"
          isMyMessage
        />
      ))}
    </div>
  )
}
