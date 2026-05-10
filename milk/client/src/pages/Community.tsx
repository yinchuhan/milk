import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { Users, Calendar, MapPin, Plus, MessageCircle, Share2, MoreHorizontal } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'

export default function Community() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState<'posts' | 'members'>('posts')
  
  const community = {
    id: id || '1',
    name: '前端开发者社区',
    description: '分享前端技术，讨论最佳实践，一起成长！',
    icon: '💻',
    members: 1234,
    isJoined: true,
    owner: {
      _id: '1',
      nickname: '技术大咖',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      level: 10
    }
  }
  
  return (
    <div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card overflow-hidden mb-6"
      >
        <div className="h-48 bg-gradient-to-r from-milk-orange via-milk-blue to-milk-green" />
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex gap-4">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-5xl shadow-soft -mt-16 border-4 border-white">
                {community.icon}
              </div>
              <div className="pt-4">
                <h1 className="text-3xl font-heading font-bold mb-2">{community.name}</h1>
                <p className="text-milk-gray">{community.description}</p>
              </div>
            </div>
            <Button variant={community.isJoined ? 'secondary' : 'primary'}>
              {community.isJoined ? '已加入' : '加入'}
            </Button>
          </div>
          
          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-milk-gray" />
              <span className="font-medium">{community.members}</span>
              <span className="text-milk-gray">成员</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-milk-gray" />
              <span className="text-milk-gray">2024年1月创建</span>
            </div>
          </div>
        </div>
      </motion.div>
      
      <div className="flex gap-2 mb-6">
        {['posts', 'members'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-3 rounded-full font-heading font-medium transition-all ${
              activeTab === tab
                ? 'bg-milk-orange text-white'
                : 'bg-milk-border text-milk-dark hover:bg-milk-gray'
            }`}
          >
            {tab === 'posts' ? '帖子' : '成员'}
          </button>
        ))}
      </div>
      
      {activeTab === 'posts' && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-start gap-4">
                <Avatar user={{ nickname: `用户${i}`, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`, isOnline: true, gender: 1, level: 5 }} size="md" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-heading font-semibold">用户 {i}</h3>
                    <span className="badge badge-orange text-xs">Lv.5</span>
                    <span className="text-sm text-milk-gray">2小时前</span>
                  </div>
                  <p className="mb-3">分享一个很有用的前端技巧，希望对大家有帮助！🚀</p>
                  <div className="flex gap-4 text-sm text-milk-gray">
                    <button className="hover:text-red-500 transition-colors">❤️ 12</button>
                    <button className="hover:text-milk-blue transition-colors">💬 5</button>
                    <button className="hover:text-milk-green transition-colors">🔄 3</button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      {activeTab === 'members' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="card p-4 flex items-center gap-4"
            >
              <Avatar user={{ nickname: `成员${i}`, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=member${i}`, isOnline: i % 2 === 0, gender: i % 2, level: i }} size="md" showOnline />
              <div className="flex-1">
                <h3 className="font-heading font-semibold">成员 {i}</h3>
                <p className="text-sm text-milk-gray">Lv.{i}</p>
              </div>
              <Button variant="ghost" size="sm">私聊</Button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
