import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Paperclip, Smile, Search } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import { Message, Conversation } from '../types/message'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')

export default function Messages() {
  const { user } = useAuthStore()
  const [selectedConversation, setSelectedConversation] = useState<string | null>('1')
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  
  const conversations: Conversation[] = [
    {
      _id: '1',
      participants: [{
        _id: '2',
        nickname: 'Alice Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
        isOnline: true,
        gender: 2,
        level: 3
      }],
      lastMessage: {
        _id: 'm1',
        conversation: '1',
        sender: {
          _id: '2',
          nickname: 'Alice',
          avatar: '',
          gender: 2,
          level: 3
        },
        type: 'text',
        content: '好的，那我们周末见！',
        status: 2,
        createdAt: dayjs().subtract(30, 'minute').toISOString(),
        updatedAt: dayjs().subtract(30, 'minute').toISOString()
      },
      unreadCount: 2,
      createdAt: dayjs().subtract(1, 'day').toISOString(),
      updatedAt: dayjs().subtract(30, 'minute').toISOString()
    },
    {
      _id: '2',
      participants: [{
        _id: '3',
        nickname: 'Bob Wang',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
        isOnline: false,
        gender: 1,
        level: 5
      }],
      lastMessage: {
        _id: 'm2',
        conversation: '2',
        sender: {
          _id: '3',
          nickname: 'Bob',
          avatar: '',
          gender: 1,
          level: 5
        },
        type: 'text',
        content: '项目进展如何？',
        status: 1,
        createdAt: dayjs().subtract(2, 'hour').toISOString(),
        updatedAt: dayjs().subtract(2, 'hour').toISOString()
      },
      unreadCount: 0,
      createdAt: dayjs().subtract(3, 'day').toISOString(),
      updatedAt: dayjs().subtract(2, 'hour').toISOString()
    }
  ]
  
  const messages: Message[] = [
    {
      _id: 'msg1',
      conversation: '1',
      sender: {
        _id: '2',
        nickname: 'Alice Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
        isOnline: true,
        gender: 2,
        level: 3
      },
      type: 'text',
      content: '嗨，周末有空吗？',
      status: 2,
      createdAt: dayjs().subtract(1, 'hour').toISOString(),
      updatedAt: dayjs().subtract(1, 'hour').toISOString()
    },
    {
      _id: 'msg2',
      conversation: '1',
      sender: {
        _id: '1',
        nickname: user?.nickname || 'Me',
        avatar: user?.avatar || '',
        isOnline: true,
        gender: 1,
        level: user?.level || 1
      },
      type: 'text',
      content: '有啊，怎么了？',
      status: 2,
      createdAt: dayjs().subtract(50, 'minute').toISOString(),
      updatedAt: dayjs().subtract(50, 'minute').toISOString()
    },
    {
      _id: 'msg3',
      conversation: '1',
      sender: {
        _id: '2',
        nickname: 'Alice Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
        isOnline: true,
        gender: 2,
        level: 3
      },
      type: 'text',
      content: '想约你去那家新开的咖啡店☕',
      status: 2,
      createdAt: dayjs().subtract(40, 'minute').toISOString(),
      updatedAt: dayjs().subtract(40, 'minute').toISOString()
    },
    {
      _id: 'msg4',
      conversation: '1',
      sender: {
        _id: '1',
        nickname: user?.nickname || 'Me',
        avatar: user?.avatar || '',
        isOnline: true,
        gender: 1,
        level: user?.level || 1
      },
      type: 'text',
      content: '听起来不错！什么时候？',
      status: 2,
      createdAt: dayjs().subtract(35, 'minute').toISOString(),
      updatedAt: dayjs().subtract(35, 'minute').toISOString()
    },
    {
      _id: 'msg5',
      conversation: '1',
      sender: {
        _id: '2',
        nickname: 'Alice Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
        isOnline: true,
        gender: 2,
        level: 3
      },
      type: 'text',
      content: '好的，那我们周末见！',
      status: 2,
      createdAt: dayjs().subtract(30, 'minute').toISOString(),
      updatedAt: dayjs().subtract(30, 'minute').toISOString()
    }
  ]
  
  const currentConversation = conversations.find(c => c._id === selectedConversation)
  const otherUser = currentConversation?.participants.find(p => p._id !== user?._id)
  
  const handleSendMessage = () => {
    if (!newMessage.trim()) return
    setNewMessage('')
  }
  
  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Conversation List */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-80 flex flex-col bg-white rounded-2xl border border-milk-border"
      >
        <div className="p-4 border-b border-milk-border">
          <h2 className="text-xl font-heading font-bold mb-3">消息</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-milk-gray" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索会话..."
              className="w-full pl-10 pr-4 py-2 bg-milk-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-milk-orange"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => {
            const other = conv.participants.find(p => p._id !== user?._id)
            return (
              <button
                key={conv._id}
                onClick={() => setSelectedConversation(conv._id)}
                className={`w-full p-4 flex gap-3 hover:bg-milk-border transition-colors ${
                  selectedConversation === conv._id ? 'bg-milk-border' : ''
                }`}
              >
                <Avatar user={other} size="md" showOnline />
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-heading font-semibold truncate">{other?.nickname}</p>
                    <span className="text-xs text-milk-gray">
                      {dayjs(conv.lastMessage?.createdAt).fromNow()}
                    </span>
                  </div>
                  <p className="text-sm text-milk-gray truncate">{conv.lastMessage?.content}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-milk-orange text-white text-xs rounded-full flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </motion.div>
      
      {/* Chat Area */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 flex flex-col bg-white rounded-2xl border border-milk-border"
      >
        {selectedConversation && otherUser ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-milk-border flex items-center gap-3">
              <Avatar user={otherUser} size="md" showOnline />
              <div>
                <h3 className="font-heading font-semibold">{otherUser.nickname}</h3>
                <p className="text-xs text-milk-green">
                  {otherUser.isOnline ? '在线' : '离线'}
                </p>
              </div>
            </div>
            
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => {
                const isMe = msg.sender._id === user?._id
                return (
                  <div key={msg._id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                    {!isMe && <Avatar user={msg.sender} size="sm" />}
                    <div className={`max-w-[70%] ${isMe ? 'text-right' : ''}`}>
                      <div className={`inline-block px-4 py-2 rounded-2xl ${
                        isMe 
                          ? 'bg-milk-orange text-white rounded-br-md' 
                          : 'bg-milk-border text-milk-dark rounded-bl-md'
                      }`}>
                        <p>{msg.content}</p>
                      </div>
                      <p className="text-xs text-milk-gray mt-1">
                        {dayjs(msg.createdAt).format('HH:mm')}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
            
            {/* Input */}
            <div className="p-4 border-t border-milk-border">
              <div className="flex gap-3">
                <button className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray">
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="输入消息..."
                  className="flex-1 px-4 py-2 bg-milk-border rounded-full focus:outline-none focus:ring-2 focus:ring-milk-orange"
                />
                <button className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray">
                  <Smile className="w-5 h-5" />
                </button>
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-milk-gray">
            <p>选择一个会话开始聊天</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
