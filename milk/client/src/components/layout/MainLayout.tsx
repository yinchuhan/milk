import { useEffect, useState } from 'react'
import { Outlet, Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Home, Compass, MessageCircle, Bell, User, Settings, Search, LogOut, Loader2 } from 'lucide-react'
import { useAuthStore } from '../../stores/authStore'
import Avatar from '../common/Avatar'
import { motion } from 'framer-motion'

const navItems = [
  { icon: Home, label: '首页', path: '/' },
  { icon: Compass, label: '发现', path: '/explore' },
  { icon: MessageCircle, label: '消息', path: '/messages' },
  { icon: Bell, label: '通知', path: '/notifications' },
]

export default function MainLayout() {
  const { user, logout } = useAuthStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  const handleLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)
    try {
      await logout()
      navigate('/login', { replace: true })
    } finally {
      setLoggingOut(false)
    }
  }

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault()
    const q = query.trim()
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search')
  }
  
  return (
    <div className="min-h-screen bg-milk-light">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-milk-border z-50">
        <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-heading font-bold gradient-text"
            >
              Milk
            </motion.div>
          </Link>
          
          <div className="flex-1 max-w-xl mx-8">
            <form onSubmit={handleSearch} className="relative" role="search">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-milk-gray pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索用户、内容、话题..."
                aria-label="搜索用户、内容、话题"
                className="w-full pl-12 pr-4 py-2.5 bg-milk-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-milk-orange"
              />
            </form>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/profile" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <Avatar user={user} size="sm" />
              <span className="font-heading font-medium text-milk-dark hidden md:block">
                {user?.nickname}
              </span>
            </Link>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="p-2 rounded-lg hover:bg-milk-border transition-colors text-milk-gray hover:text-milk-dark disabled:opacity-50"
              title="退出登录"
              aria-label="退出登录"
            >
              {loggingOut ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogOut className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>
      
      <div className="pt-16 flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-16 bottom-0 w-20 lg:w-64 bg-white border-r border-milk-border p-4 overflow-y-auto">
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-milk-orange text-white shadow-soft'
                      : 'text-milk-dark hover:bg-milk-border'
                  }`}
                >
                  <Icon className="w-6 h-6 flex-shrink-0" />
                  <span className="font-heading font-medium hidden lg:block">
                    {item.label}
                  </span>
                </Link>
              )
            })}
            
            <div className="divider" />
            
            <Link
              to="/profile"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-milk-dark hover:bg-milk-border transition-all"
            >
              <User className="w-6 h-6 flex-shrink-0" />
              <span className="font-heading font-medium hidden lg:block">个人资料</span>
            </Link>
            
            <Link
              to="/settings"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-milk-dark hover:bg-milk-border transition-all"
            >
              <Settings className="w-6 h-6 flex-shrink-0" />
              <span className="font-heading font-medium hidden lg:block">设置</span>
            </Link>
          </nav>
        </aside>
        
        {/* Main Content */}
        <main className="flex-1 lg:ml-64 xl:mr-64 min-h-[calc(100vh-4rem)]">
          <div className="max-w-2xl mx-auto p-6">
            <Outlet />
          </div>
        </main>
        
        {/* Right Sidebar - Recommendations */}
        <aside className="hidden xl:block fixed right-0 top-16 bottom-0 w-64 p-6 overflow-y-auto">
          <div className="sticky top-6">
            <h3 className="font-heading font-semibold text-lg mb-4">推荐关注</h3>
            <div className="space-y-4">
              <div className="card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=alice" alt="" className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-heading font-medium">Alice Chen</p>
                    <p className="text-sm text-milk-gray">@alice_chen</p>
                  </div>
                </div>
                <button className="btn btn-secondary w-full text-sm">关注</button>
              </div>
              
              <div className="card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=bob" alt="" className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-heading font-medium">Bob Wang</p>
                    <p className="text-sm text-milk-gray">@bob_wang</p>
                  </div>
                </div>
                <button className="btn btn-secondary w-full text-sm">关注</button>
              </div>
              
              <div className="card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=carol" alt="" className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-heading font-medium">Carol Liu</p>
                    <p className="text-sm text-milk-gray">@carol_liu</p>
                  </div>
                </div>
                <button className="btn btn-secondary w-full text-sm">关注</button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
