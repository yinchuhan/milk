import { motion } from 'framer-motion'
import { Heart, MessageCircle, UserPlus, AtSign, Share2, Bell } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')

const notifications = [
  {
    id: '1',
    type: 'like',
    user: {
      nickname: 'Alice Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
      isOnline: true
    },
    content: '赞了你的动态',
    target: '今天的天气真的太好了...',
    createdAt: dayjs().subtract(5, 'minute').toISOString()
  },
  {
    id: '2',
    type: 'comment',
    user: {
      nickname: 'Bob Wang',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
      isOnline: false
    },
    content: '评论了你的动态',
    target: '学习新技能的感觉真的太棒了...',
    createdAt: dayjs().subtract(30, 'minute').toISOString()
  },
  {
    id: '3',
    type: 'follow',
    user: {
      nickname: 'Carol Liu',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carol',
      isOnline: true
    },
    content: '关注了你',
    target: '',
    createdAt: dayjs().subtract(1, 'hour').toISOString()
  },
  {
    id: '4',
    type: 'mention',
    user: {
      nickname: 'David Zhang',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david',
      isOnline: false
    },
    content: '在动态中提到了你',
    target: '@username 今天一起吃饭吧',
    createdAt: dayjs().subtract(2, 'hour').toISOString()
  }
]

const iconMap = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  mention: AtSign,
  share: Share2
}

export default function Notifications() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <h1 className="text-3xl font-heading font-bold">通知</h1>
        <button className="text-milk-orange text-sm font-medium hover:underline">
          全部标为已读
        </button>
      </motion.div>
      
      <div className="space-y-3">
        {notifications.map((notification, index) => {
          const Icon = iconMap[notification.type as keyof typeof iconMap]
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="card p-4 hover:shadow-medium transition-shadow cursor-pointer"
            >
              <div className="flex gap-3">
                <div className="relative">
                  <Avatar user={notification.user} size="md" showOnline />
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${
                    notification.type === 'like' ? 'bg-red-500' :
                    notification.type === 'comment' ? 'bg-milk-blue' :
                    notification.type === 'follow' ? 'bg-milk-green' :
                    notification.type === 'mention' ? 'bg-milk-orange' : 'bg-milk-gray'
                  }`}>
                    <Icon className="w-3 h-3 text-white" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <p className="mb-1">
                    <span className="font-heading font-semibold">{notification.user.nickname}</span>
                    {' '}
                    <span className="text-milk-gray">{notification.content}</span>
                  </p>
                  
                  {notification.target && (
                    <p className="text-sm text-milk-gray bg-milk-border px-3 py-2 rounded-lg mb-2 truncate">
                      {notification.target}
                    </p>
                  )}
                  
                  <p className="text-xs text-milk-gray">
                    {dayjs(notification.createdAt).fromNow()}
                  </p>
                </div>
                
                {notification.type === 'follow' && (
                  <button className="btn btn-secondary text-sm h-fit">
                    回关
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {notifications.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Bell className="w-16 h-16 text-milk-gray mx-auto mb-4" />
          <p className="text-milk-gray text-lg">暂无通知</p>
        </motion.div>
      )}
    </div>
  )
}
