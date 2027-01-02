import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Image, Smile, Send, Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import { Post } from '../types/post'
import { postService } from '../services/postService'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')

const getErrorMessage = (error: unknown, fallback: string) => {
  const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message
  return message || fallback
}

export default function Home() {
  const { user } = useAuthStore()
  const [newPost, setNewPost] = useState('')
  const [posts, setPosts] = useState<Post[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [creating, setCreating] = useState(false)
  const [likingId, setLikingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loadPosts = useCallback(async (nextPage = 1, append = false) => {
    if (append) {
      setLoadingMore(true)
    } else {
      setLoading(true)
    }
    setError(null)

    try {
      const payload = await postService.list({ page: nextPage, limit: 20 })
      setPosts((previous) => (append ? [...previous, ...payload.data.items] : payload.data.items))
      setPage(payload.data.page)
      setHasMore(payload.data.hasMore)
    } catch (loadError) {
      setError(getErrorMessage(loadError, '动态加载失败，请稍后重试'))
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }, [])

  useEffect(() => {
    loadPosts(1)
  }, [loadPosts])

  const handlePost = async () => {
    const content = newPost.trim()
    if (!content || creating || !user) return

    setCreating(true)
    setError(null)
    try {
      const createdPost = await postService.create({ content })
      setPosts((previous) => [createdPost, ...previous])
      setNewPost('')
    } catch (createError) {
      setError(getErrorMessage(createError, '发布失败，请稍后重试'))
    } finally {
      setCreating(false)
    }
  }

  const handleLike = async (postId: string) => {
    if (likingId || !user) return

    setLikingId(postId)
    try {
      const result = await postService.toggleLike(postId)
      setPosts((previous) => previous.map((post) => {
        if (post._id !== postId) return post

        const currentLikes = post.likes || []
        const nextLikes = result.liked
          ? Array.from(new Set([...currentLikes, user._id]))
          : currentLikes.filter((id) => id !== user._id)

        return { ...post, likes: nextLikes }
      }))
    } catch (likeError) {
      setError(getErrorMessage(likeError, '点赞失败，请稍后重试'))
    } finally {
      setLikingId(null)
    }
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
                <button
                  type="button"
                  className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray hover:text-milk-orange"
                  aria-label="添加图片"
                >
                  <Image className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray hover:text-milk-orange"
                  aria-label="添加表情"
                >
                  <Smile className="w-5 h-5" />
                </button>
              </div>

              <Button
                onClick={handlePost}
                isLoading={creating}
                disabled={!newPost.trim() || creating}
              >
                <Send className="w-4 h-4" />
                发布
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {error && (
        <div className="card p-4 flex items-start gap-3 text-sm text-red-600" role="alert">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p>{error}</p>
            {!loading && (
              <Button variant="secondary" size="sm" className="mt-3" onClick={() => loadPosts(1)}>
                重新加载
              </Button>
            )}
          </div>
        </div>
      )}

      {loading && (
        <div className="card p-12 text-center text-milk-gray">
          正在加载动态...
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="card p-12 text-center text-milk-gray">
          还没有动态，发布第一条吧。
        </div>
      )}

      {/* Posts Feed */}
      {!loading && posts.length > 0 && (
        <div className="space-y-6">
          {posts.map((post, index) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="card overflow-hidden"
            >
              {/* Post Header */}
              <div className="p-4 flex items-start justify-between">
                <div className="flex gap-3">
                  <Avatar user={post.author} size="md" showOnline />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading font-semibold">{post.author.nickname}</h3>
                      {post.author.level && (
                        <span className="badge badge-orange text-xs">Lv.{post.author.level}</span>
                      )}
                    </div>
                    <p className="text-sm text-milk-gray">
                      @{post.author.nickname.toLowerCase().replace(' ', '_')} · {dayjs(post.createdAt).fromNow()}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray"
                  aria-label="更多操作"
                >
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
                  type="button"
                  onClick={() => handleLike(post._id)}
                  disabled={likingId === post._id}
                  aria-busy={likingId === post._id}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all disabled:opacity-50 ${
                    post.likes.includes(user?._id || '')
                      ? 'text-red-500 bg-red-50'
                      : 'text-milk-gray hover:bg-milk-border hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${post.likes.includes(user?._id || '') ? 'fill-current' : ''}`} />
                  <span className="font-medium">{post.likes.length}</span>
                </button>

                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-milk-gray hover:bg-milk-border transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-medium">{post.comments.length}</span>
                </button>

                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-milk-gray hover:bg-milk-border transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  <span className="font-medium">{post.shares}</span>
                </button>

                <button
                  type="button"
                  className="p-2 rounded-lg text-milk-gray hover:bg-milk-border transition-colors"
                  aria-label="收藏"
                >
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Load More */}
      {!loading && hasMore && (
        <div className="text-center py-8">
          <Button
            variant="secondary"
            onClick={() => loadPosts(page + 1, true)}
            isLoading={loadingMore}
            disabled={loadingMore}
          >
            加载更多
          </Button>
        </div>
      )}
      {!loading && !hasMore && posts.length > 0 && (
        <div className="text-center py-8 text-sm text-milk-gray">没有更多动态了</div>
      )}
    </div>
  )
}
