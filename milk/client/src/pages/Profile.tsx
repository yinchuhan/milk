import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Link as LinkIcon, Edit2, Settings, UserPlus, MessageCircle } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import { User } from '../types/user'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')

export default function Profile() {
  const { id } = useParams()
  const { user: currentUser } = useAuthStore()
  const [activeTab, setActiveTab] = useState<'posts' | 'likes' | 'media'>('posts')
  
  const isOwnProfile = !id || id === currentUser?._id
  const profileUser = isOwnProfile ? currentUser : {
    _id: id || '',
    nickname: 'Alice Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
    signature: '生活就像一盒巧克力，你永远不知道下一颗是什么味道 🍫',
    gender: 2 as const,
    location: '上海',
    level: 5,
    experience: 3500,
    followers: ['1', '2', '3'],
    following: ['4', '5'],
    friends: ['6'],
    privacy: { profileVisibility: 0 as const, postVisibility: 0 as const, friendRequestApproval: 0 as const },
    isOnline: true,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    email: 'alice@example.com'
  }
  
  const tabs = [
    { key: 'posts', label: '动态', count: 23 },
    { key: 'likes', label: '赞过', count: 156 },
    { key: 'media', label: '相册', count: 45 }
  ]
  
  return (
    <div>
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative"
      >
        {/* Background */}
        <div className="h-48 bg-gradient-to-r from-milk-orange via-milk-blue to-milk-green" />
        
        {/* Avatar */}
        <div className="absolute -bottom-16 left-6">
          <div className="relative">
            <Avatar user={profileUser} size="xl" showOnline />
            {isOwnProfile && (
              <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-soft hover:shadow-medium transition-shadow">
                <Edit2 className="w-4 h-4 text-milk-dark" />
              </button>
            )}
          </div>
        </div>
        
        {/* Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          {isOwnProfile ? (
            <Button variant="secondary" size="sm">
              <Settings className="w-4 h-4" />
              编辑资料
            </Button>
          ) : (
            <>
              <Button variant="secondary" size="sm">
                <UserPlus className="w-4 h-4" />
                关注
              </Button>
              <Button variant="primary" size="sm">
                <MessageCircle className="w-4 h-4" />
                私信
              </Button>
            </>
          )}
        </div>
      </motion.div>
      
      {/* Profile Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-20 px-6"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-heading font-bold">{profileUser?.nickname}</h1>
            <p className="text-milk-gray">@{profileUser?.nickname?.toLowerCase().replace(' ', '_')}</p>
          </div>
          <span className="badge badge-orange text-sm px-3 py-1">Lv.{profileUser?.level}</span>
        </div>
        
        {profileUser?.signature && (
          <p className="text-base mb-4">{profileUser.signature}</p>
        )}
        
        <div className="flex flex-wrap gap-4 text-sm text-milk-gray mb-6">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {profileUser?.location || '未设置位置'}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            加入于 {dayjs(profileUser?.createdAt).format('YYYY年MM月')}
          </div>
          <div className="flex items-center gap-1">
            <LinkIcon className="w-4 h-4" />
            <a href="#" className="text-milk-orange hover:underline">mywebsite.com</a>
          </div>
        </div>
        
        <div className="flex gap-8 mb-6">
          <div className="text-center">
            <p className="text-2xl font-heading font-bold">{profileUser?.followers?.length || 0}</p>
            <p className="text-sm text-milk-gray">粉丝</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-heading font-bold">{profileUser?.following?.length || 0}</p>
            <p className="text-sm text-milk-gray">关注</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-heading font-bold">{profileUser?.friends?.length || 0}</p>
            <p className="text-sm text-milk-gray">好友</p>
          </div>
        </div>
        
        {/* Experience Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-milk-gray">经验值</span>
            <span className="font-medium">{profileUser?.experience} / 5000</span>
          </div>
          <div className="h-2 bg-milk-border rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-milk-orange to-milk-blue rounded-full transition-all"
              style={{ width: `${((profileUser?.experience || 0) / 5000) * 100}%` }}
            />
          </div>
        </div>
      </motion.div>
      
      {/* Tabs */}
      <div className="mt-6 border-b border-milk-border">
        <div className="flex px-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-6 py-4 font-heading font-medium transition-colors relative ${
                activeTab === tab.key
                  ? 'text-milk-dark'
                  : 'text-milk-gray hover:text-milk-dark'
              }`}
            >
              {tab.label}
              <span className="ml-2 text-sm">({tab.count})</span>
              {activeTab === tab.key && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-milk-orange"
                />
              )}
            </button>
          ))}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {activeTab === 'posts' && (
          <div className="space-y-4">
            <div className="card p-6">
              <div className="flex gap-3 mb-3">
                <Avatar user={profileUser} size="md" />
                <div className="flex-1">
                  <p className="font-medium">{profileUser?.nickname}</p>
                  <p className="text-sm text-milk-gray">2小时前</p>
                </div>
              </div>
              <p>今天的天气真的太好了！☀️ 和朋友们一起去公园野餐，感觉整个人都放松了下来。</p>
            </div>
            
            <div className="card p-6">
              <div className="flex gap-3 mb-3">
                <Avatar user={profileUser} size="md" />
                <div className="flex-1">
                  <p className="font-medium">{profileUser?.nickname}</p>
                  <p className="text-sm text-milk-gray">昨天</p>
                </div>
              </div>
              <p>学习新技能的感觉真的太棒了！💪 每天进步一点点...</p>
            </div>
          </div>
        )}
        
        {activeTab === 'likes' && (
          <div className="text-center py-12 text-milk-gray">
            <p>暂无赞过的内容</p>
          </div>
        )}
        
        {activeTab === 'media' && (
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square bg-milk-border rounded-lg overflow-hidden">
                <img src={`https://picsum.photos/400/400?random=${i}`} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform cursor-pointer" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
