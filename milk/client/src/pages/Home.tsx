import { useState } from 'react'
import { motion } from 'framer-motion'
import { Image, Smile, Send, Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import { Post } from '../types/post'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')

export default function Home() {
  const { user } = useAuthStore()
  const [newPost, setNewPost] = useState('')
  const [posts, setPosts] = useState<Post[]>([
    {
      _id: '1',
      author: {
        _id: '2',
        nickname: 'Alice Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
        isOnline: true,
        level: 3,
        gender: 2
      },
      content: '今天的天气真的太好了！☀️ 和朋友们一起去公园野餐，感觉整个人都放松了下来。强烈推荐大家多出去走走，享受阳光和大自然！🌳',
      images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
      videos: [],
      topics: ['#周末', '#野餐', '#好天气'],
      mentions: [],
      likes: ['3', '4', '5'],
      comments: [],
      shares: 12,
      visibility: 0,
      allowComment: true,
      createdAt: dayjs().subtract(2, 'hour').toISOString(),
      updatedAt: dayjs().subtract(2, 'hour').toISOString()
    },
    {
      _id: '2',
      author: {
        _id: '3',
        nickname: 'Bob Wang',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
        isOnline: false,
        level: 5,
        gender: 1
      },
      content: '刚完成了一个很有挑战性的项目，感谢团队的努力！💪 #成就感 #团队协作',
      images: [],
      videos: [],
      topics: ['#成就感', '#团队协作'],
      mentions: [],
      likes: ['1', '2'],
      comments: [],
      shares: 5,
      visibility: 0,
      allowComment: true,
      createdAt: dayjs().subtract(5, 'hour').toISOString(),
      updatedAt: dayjs().subtract(5, 'hour').toISOString()
    }
  ])
  
  const handlePost = () => {
    if (!newPost.trim()) return
    
    const post: Post = {
      _id: Date.now().toString(),
      author: user!,
      content: newPost,
      images: [],
      videos: [],
      topics: [],
      mentions: [],
      likes: [],
      comments: [],
      shares: 0,
      visibility: 0,
      allowComment: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    setPosts([post, ...posts])
    setNewPost('')
  }
  
  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post._id === postId) {
        const isLiked = post.likes.includes(user?._id || '')
        return {
          ...post,
          likes: isLiked
            ? post.likes.filter(id => id !== user?._id)
            : [...post.likes, user?._id || '']
        }
      }
      return post
    }))
  }
  
  return (
    <div className="space-y-6">
      {/* Create Post */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6"
      >
        <div className="flex gap-4">
          <Avatar user={user} size="md" />
          <div className="flex-1">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="分享你的想法..."
              className="w-full min-h-[100px] p-3 border border-milk-border rounded-xl resize-none focus:outline-none focus:border-milk-orange transition-colors"
              maxLength={2000}
            />
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-milk-border">
              <div className="flex gap-2">
                <button className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray hover:text-milk-orange">
                  <Image className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray hover:text-milk-orange">
                  <Smile className="w-5 h-5" />
                </button>
              </div>
              
              <Button onClick={handlePost} disabled={!newPost.trim()}>
                <Send className="w-4 h-4" />
                发布
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Posts Feed */}
      <div className="space-y-6">
        {posts.map((post, index) => (
          <motion.div
            key={post._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card overflow-hidden"
          >
            {/* Post Header */}
            <div className="p-4 flex items-start justify-between">
              <div className="flex gap-3">
                <Avatar user={post.author} size="md" showOnline />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-semibold">{post.author.nickname}</h3>
                    <span className="badge badge-orange text-xs">Lv.{post.author.level}</span>
                  </div>
                  <p className="text-sm text-milk-gray">
                    @{post.author.nickname.toLowerCase().replace(' ', '_')} · {dayjs(post.createdAt).fromNow()}
                  </p>
                </div>
              </div>
              
              <button className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            
            {/* Post Content */}
            <div className="px-4 pb-4">
              <p className="whitespace-pre-wrap text-base leading-relaxed">{post.content}</p>
              
              {/* Topics */}
              {post.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {post.topics.map((topic) => (
                    <span key={topic} className="text-milk-orange text-sm font-medium hover:underline cursor-pointer">
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            {/* Post Images */}
            {post.images.length > 0 && (
              <div className="px-4 pb-4">
                <div className="rounded-xl overflow-hidden">
                  <img src={post.images[0]} alt="" className="w-full h-auto" />
                </div>
              </div>
            )}
            
            {/* Post Actions */}
            <div className="px-4 py-3 border-t border-milk-border flex items-center justify-between">
              <button
                onClick={() => handleLike(post._id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  post.likes.includes(user?._id || '')
                    ? 'text-red-500 bg-red-50'
                    : 'text-milk-gray hover:bg-milk-border hover:text-red-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${post.likes.includes(user?._id || '') ? 'fill-current' : ''}`} />
                <span className="font-medium">{post.likes.length}</span>
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-milk-gray hover:bg-milk-border transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">{post.comments.length}</span>
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-milk-gray hover:bg-milk-border transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="font-medium">{post.shares}</span>
              </button>
              
              <button className="p-2 rounded-lg text-milk-gray hover:bg-milk-border transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Load More */}
      <div className="text-center py-8">
        <Button variant="secondary">加载更多</Button>
      </div>
    </div>
  )
}
