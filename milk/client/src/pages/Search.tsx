import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search as SearchIcon, Users, Hash, FileText, X } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'

export default function Search() {
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '')
  const [activeTab, setActiveTab] = useState<'all' | 'users' | 'posts' | 'topics'>('all')

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '')
  }, [searchParams])
  
  const tabs = [
    { key: 'all', label: '全部', icon: SearchIcon },
    { key: 'users', label: '用户', icon: Users },
    { key: 'posts', label: '帖子', icon: FileText },
    { key: 'topics', label: '话题', icon: Hash }
  ]
  
  const results = {
    users: [
      { id: '1', nickname: 'Alice Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice', isOnline: true, level: 5 },
      { id: '2', nickname: 'Bob Wang', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob', isOnline: false, level: 3 }
    ],
    posts: [
      { id: '1', content: '今天的天气真的太好了！☀️ 和朋友们一起去公园野餐...', author: 'Alice', likes: 45, comments: 12 },
      { id: '2', content: '学习新技能的感觉真的太棒了！💪 每天进步一点点...', author: 'Bob', likes: 32, comments: 8 }
    ],
    topics: [
      { id: '1', name: '#周末快乐', posts: 1234 },
      { id: '2', name: '#美食分享', posts: 892 }
    ]
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-heading font-bold mb-6 text-center">搜索</h1>
        
        <div className="relative">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-milk-gray" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索用户、帖子、话题..."
            className="w-full pl-16 pr-16 py-4 bg-white border border-milk-border rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-milk-orange shadow-soft"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-milk-border rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-milk-gray" />
            </button>
          )}
        </div>
      </motion.div>
      
      <div className="flex justify-center gap-2 mb-8">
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
      
      {searchTerm ? (
        <div className="space-y-6">
          {(activeTab === 'all' || activeTab === 'users') && results.users.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card p-6"
            >
              <h2 className="font-heading font-semibold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-milk-orange" />
                用户
              </h2>
              <div className="space-y-3">
                {results.users.map((user) => (
                  <div key={user.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-milk-border transition-colors cursor-pointer">
                    <Avatar user={user} size="md" showOnline />
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold">{user.nickname}</h3>
                      <p className="text-sm text-milk-gray">Lv.{user.level}</p>
                    </div>
                    <Button variant="secondary" size="sm">关注</Button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          
          {(activeTab === 'all' || activeTab === 'posts') && results.posts.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card p-6"
            >
              <h2 className="font-heading font-semibold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-milk-blue" />
                帖子
              </h2>
              <div className="space-y-3">
                {results.posts.map((post) => (
                  <div key={post.id} className="p-4 rounded-xl hover:bg-milk-border transition-colors cursor-pointer">
                    <p className="mb-2">{post.content}</p>
                    <div className="flex gap-4 text-sm text-milk-gray">
                      <span>❤️ {post.likes}</span>
                      <span>💬 {post.comments}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          
          {(activeTab === 'all' || activeTab === 'topics') && results.topics.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card p-6"
            >
              <h2 className="font-heading font-semibold mb-4 flex items-center gap-2">
                <Hash className="w-5 h-5 text-milk-green" />
                话题
              </h2>
              <div className="space-y-3">
                {results.topics.map((topic) => (
                  <div key={topic.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-milk-border transition-colors cursor-pointer">
                    <span className="font-heading font-semibold text-milk-orange text-lg">{topic.name}</span>
                    <span className="text-sm text-milk-gray">{topic.posts} 帖子</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <SearchIcon className="w-20 h-20 text-milk-gray mx-auto mb-6" />
          <h2 className="text-2xl font-heading font-bold mb-3">开始搜索</h2>
          <p className="text-milk-gray text-lg">输入关键词查找用户、帖子或话题</p>
        </motion.div>
      )}
    </div>
  )
}
