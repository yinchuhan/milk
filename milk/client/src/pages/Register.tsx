import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    nickname: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [localError, setLocalError] = useState('')
  const { register, isLoading, error, clearError, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, isLoading, navigate])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setLocalError('')
    clearError()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isLoading) return

    setLocalError('')

    const email = formData.email.trim()
    const nickname = formData.nickname.trim()

    if (!EMAIL_PATTERN.test(email)) {
      setLocalError('请输入有效的邮箱地址')
      return
    }

    if (nickname.length < 2 || nickname.length > 20) {
      setLocalError('昵称长度需为 2-20 个字符')
      return
    }

    if (formData.password.length < 8) {
      setLocalError('密码至少8位')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setLocalError('两次密码输入不一致')
      return
    }

    const success = await register({
      email,
      nickname,
      password: formData.password
    })

    if (success) {
      navigate('/', { replace: true })
    }
  }

  const displayError = localError || error

  return (
    <div className="min-h-screen bg-milk-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-heading font-bold gradient-text mb-3">Milk</h1>
          <p className="text-milk-gray font-body">加入 Milk，开启社交新体验</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card p-8"
        >
          <h2 className="text-2xl font-heading font-semibold mb-6 text-center">注册</h2>

          {displayError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm"
            >
              <button onClick={() => { setLocalError(''); clearError(); }} className="float-right text-red-500 hover:text-red-700 font-bold">×</button>
              {displayError}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-milk-gray z-10" />
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="pl-12"
                autoComplete="email"
                required
              />
            </div>

            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-milk-gray z-10" />
              <Input
                type="text"
                name="nickname"
                value={formData.nickname}
                onChange={handleChange}
                placeholder="选择您的昵称"
                className="pl-12"
                maxLength={20}
                autoComplete="nickname"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-milk-gray z-10" />
              <Input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="至少8位"
                className="pl-12 pr-12"
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-milk-gray hover:text-milk-dark"
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-milk-gray z-10" />
              <Input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="再次输入密码"
                className="pl-12"
                autoComplete="new-password"
                required
              />
            </div>

            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              注册
            </Button>
          </form>

          <div className="divider" />

          <p className="text-center text-milk-gray">
            已有账户？{' '}
            <Link to="/login" className="text-milk-orange font-medium hover:underline">
              立即登录
            </Link>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-center text-sm text-milk-gray"
        >
          <p>注册即表示您同意我们的</p>
          <p>
            <Link to="/terms" className="text-milk-orange hover:underline">服务条款</Link>
            {' '}和{' '}
            <Link to="/privacy" className="text-milk-orange hover:underline">隐私政策</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
