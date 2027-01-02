import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Users, Flame, Sparkles } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import { Post } from '../types/post'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')

const trendingTopics = [
  { id: 1, name: '#周末快乐', posts: 1234 },
  { id: 2, name: '#春天穿搭', posts: 892 },
  { id: 3, name: '#美食分享', posts: 756 },
  { id: 4, name: '#科技新品', posts: 543 },
  { id: 5, name: '#旅行日记', posts: 421 }
]

export default function Explore() {
  const [activeTab, setActiveTab] = useState<'for-you' | 'trending' | 'people'>('for-you')
  
  const posts: Post[] = [
    {
      _id: '1',
      author: {
        _id: '10',
        nickname: '旅行家小李',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=travel',
        isOnline: true,
        level: 6,
        gender: 1
      },
      content: '云南之旅，美得让人窒息！🏔️ #旅行日记 #云南',
      images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
      videos: [],
      topics: ['#旅行日记', '#云南'],
      mentions: [],
      likes: ['1', '2', '3'],
      comments: [],
      shares: 45,
      visibility: 0,
      allowComment: true,
      createdAt: dayjs().subtract(3, 'hour').toISOString(),
      updatedAt: dayjs().subtract(3, 'hour').toISOString()
    },
    {
      _id: '2',
      author: {
        _id: '11',
        nickname: '美食博主小美',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=food',
        isOnline: false,
        level: 8,
        gender: 2
      },
      content: '今天做了超级好吃的红烧肉，配方在这里👇 #美食分享 #家常菜',
      images: [],
      videos: [],
      topics: ['#美食分享', '#家常菜'],
      mentions: [],
      likes: ['1', '2'],
      comments: [],
      shares: 23,
      visibility: 0,
      allowComment: true,
      createdAt: dayjs().subtract(5, 'hour').toISOString(),
      updatedAt: dayjs().subtract(5, 'hour').toISOString()
    }
  ]
  
  const tabs = [
    { key: 'for-you', label: '推荐', icon: Sparkles },
    { key: 'trending', label: '热门', icon: Flame },
    { key: 'people', label: '用户', icon: Users }
  ]
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <h1 className="text-4xl font-heading font-bold mb-3">发现精彩</h1>
        <p className="text-milk-gray text-lg">探索有趣的内容和创作者</p>
      </motion.div>
      
      {/* Tabs */}
      <div className="flex justify-center gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-heading font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-milk-orange text-white shadow-soft'
                  : 'bg-milk-border text-milk-dark hover:bg-milk-gray'
              }`}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </button>
          )
        })}
      </div>
      
      {/* Trending Topics */}
      {activeTab === 'trending' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-milk-orange" />
            <h2 className="font-heading font-semibold text-lg">热门话题</h2>
          </div>
          <div className="space-y-3">
            {trendingTopics.map((topic, index) => (
              <div key={topic.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-milk-border transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-milk-gray">{index + 1}</span>
                  <div>
                    <p className="font-heading font-semibold text-milk-dark">{topic.name}</p>
                    <p className="text-sm text-milk-gray">{topic.posts} 帖子</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">查看</Button>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      
      {/* Posts Grid */}
      {activeTab !== 'people' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card overflow-hidden hover-lift"
            >
              {post.images.length > 0 && (
                <div className="aspect-video">
                  <img src={post.images[0]} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar user={post.author} size="md" />
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold">{post.author.nickname}</h3>
                    <p className="text-sm text-milk-gray">
                      @{post.author.nickname.toLowerCase().replace(' ', '_')} · {dayjs(post.createdAt).fromNow()}
                    </p>
                  </div>
                </div>
                <p className="mb-3">{post.content}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-4 text-sm text-milk-gray">
                    <span>❤️ {post.likes.length}</span>
                    <span>💬 {post.comments.length}</span>
                    <span>🔄 {post.shares}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      {/* People to Follow */}
      {activeTab === 'people' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card p-6">
              <div className="flex items-center gap-4 mb-4">
                <Avatar 
                  user={{ 
                    nickname: `用户${i}`, 
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`,
                    isOnline: i % 2 === 0,
                    gender: i % 2 === 0 ? 2 : 1,
                    level: i + 2
                  }} 
                  size="lg" 
                  showOnline 
                />
                <div className="flex-1">
                  <h3 className="font-heading font-semibold">用户 {i}</h3>
                  <p className="text-sm text-milk-gray">@user_{i}</p>
                  <span className="badge badge-orange text-xs">Lv.{i + 2}</span>
                </div>
              </div>
              <Button className="w-full">关注</Button>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  )
}
