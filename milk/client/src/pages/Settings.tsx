import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { User, Lock, Bell, Shield, Palette, HelpCircle, Save } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { authService } from '../services/authService'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const tabs = [
  { key: 'profile', label: '个人资料', icon: User },
  { key: 'account', label: '账号安全', icon: Lock },
  { key: 'notifications', label: '通知设置', icon: Bell },
  { key: 'privacy', label: '隐私设置', icon: Shield },
  { key: 'appearance', label: '外观', icon: Palette },
  { key: 'help', label: '帮助与反馈', icon: HelpCircle }
]

export default function Settings() {
  const { user, updateUser } = useAuthStore()
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    nickname: user?.nickname || '',
    signature: user?.signature || '',
    location: user?.location || '',
    website: ''
  })
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    setFormData({
      nickname: user?.nickname || '',
      signature: user?.signature || '',
      location: user?.location || '',
      website: ''
    })
  }, [user])

  const handleSave = async () => {
    if (!user || saving) return

    const nickname = formData.nickname.trim()
    if (nickname.length < 2 || nickname.length > 20) {
      setSaveError('昵称长度需为 2-20 个字符')
      return
    }

    setSaving(true)
    setSaveError(null)
    setSaveSuccess(false)

    try {
      const updatedUser = await authService.updateProfile({
        nickname,
        signature: formData.signature.trim(),
        location: formData.location.trim()
      })
      updateUser(updatedUser)
      setSaveSuccess(true)
    } catch (error: any) {
      setSaveError(error.response?.data?.message || '资料保存失败，请稍后重试')
    } finally {
      setSaving(false)
    }
  }
  
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-heading font-bold mb-2">设置</h1>
        <p className="text-milk-gray">管理您的账户和个人偏好</p>
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-4">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-milk-border">
              <Avatar user={user} size="lg" />
              <div>
                <h3 className="font-heading font-semibold">{user?.nickname}</h3>
                <p className="text-sm text-milk-gray">@{user?.nickname?.toLowerCase()}</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === tab.key
                        ? 'bg-milk-orange text-white'
                        : 'text-milk-dark hover:bg-milk-border'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-heading font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
        
        {/* Content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card p-8"
          >
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">个人资料</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar user={user} size="xl" />
                    <div>
                      <Button variant="secondary" size="sm">更换头像</Button>
                      <p className="text-sm text-milk-gray mt-2">支持 JPG、PNG，最大 5MB</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="昵称"
                      value={formData.nickname}
                      onChange={(e) => setFormData({...formData, nickname: e.target.value})}
                    />
                    <Input
                      label="位置"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="如：上海"
                    />
                  </div>
                  
                  <div>
                    <label className="input-label">个人签名</label>
                    <textarea
                      value={formData.signature}
                      onChange={(e) => setFormData({...formData, signature: e.target.value})}
                      className="input-field min-h-[120px] resize-none"
                      placeholder="介绍一下自己..."
                      maxLength={200}
                    />
                    <p className="text-sm text-milk-gray mt-2">{formData.signature.length} / 200</p>
                  </div>
                  
                  <Input
                    label="个人网站"
                    value={formData.website}
                    onChange={(e) => setFormData({...formData, website: e.target.value})}
                    placeholder="https://yourwebsite.com"
                    helper="当前后端资料接口暂不支持保存个人网站"
                  />

                  {saveError && (
                    <p className="text-sm text-red-600" role="alert">{saveError}</p>
                  )}
                  {saveSuccess && (
                    <p className="text-sm text-milk-green" role="status">资料已保存</p>
                  )}

                  <div className="flex justify-end">
                    <Button onClick={handleSave} isLoading={saving} disabled={saving}>
                      <Save className="w-4 h-4" />
                      保存更改
                    </Button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'account' && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">账号安全</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-milk-border rounded-xl">
                    <h3 className="font-heading font-semibold mb-2">邮箱</h3>
                    <p className="text-milk-gray mb-3">{user?.email}</p>
                    <Button variant="secondary" size="sm">修改邮箱</Button>
                  </div>
                  
                  <div className="p-4 bg-milk-border rounded-xl">
                    <h3 className="font-heading font-semibold mb-2">密码</h3>
                    <p className="text-milk-gray mb-3">上次修改于 30 天前</p>
                    <Button variant="secondary" size="sm">修改密码</Button>
                  </div>
                  
                  <div className="p-4 bg-milk-border rounded-xl">
                    <h3 className="font-heading font-semibold mb-2 text-red-600">危险区域</h3>
                    <p className="text-milk-gray mb-3">注销账户后，所有数据将被永久删除</p>
                    <Button variant="secondary" size="sm" className="border-red-500 text-red-500">注销账户</Button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">通知设置</h2>
                <div className="space-y-4">
                  {[
                    { label: '新粉丝通知', desc: '有人关注你时收到通知' },
                    { label: '点赞通知', desc: '你的动态被点赞时收到通知' },
                    { label: '评论通知', desc: '有人评论你的动态时收到通知' },
                    { label: '私信通知', desc: '收到新私信时收到通知' },
                    { label: '系统通知', desc: '接收系统公告和更新' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-milk-border rounded-xl">
                      <div>
                        <h3 className="font-heading font-medium">{item.label}</h3>
                        <p className="text-sm text-milk-gray">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-milk-orange rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-milk-orange"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {['privacy', 'appearance', 'help'].includes(activeTab) && (
              <div className="text-center py-16">
                <p className="text-milk-gray text-lg">{tabs.find(t => t.key === activeTab)?.label}功能开发中...</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
