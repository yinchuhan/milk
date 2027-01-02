import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'
import { createServer } from 'http'
import { Server } from 'socket.io'
import connectDB from './config/database.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import postRoutes from './routes/posts.js'
import { verifyAccessToken } from './utils/jwt.js'
import User from './models/User.js'

dotenv.config()

if (!process.env.JWT_SECRET || !process.env.JWT_REFRESH_SECRET) {
  throw new Error('启动失败：请先配置 JWT_SECRET 和 JWT_REFRESH_SECRET 环境变量')
}

const app = express()
const httpServer = createServer(app)

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
  }
})

app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: '请求过于频繁，请稍后再试'
  }
})

app.use('/api', limiter)

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/posts', postRoutes)

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Milk API Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

app.use((err, req, res, next) => {
  console.error('Error:', err)

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => ({
      field: e.path,
      message: e.message
    }))
    return res.status(400).json({
      success: false,
      message: '数据验证失败',
      errors
    })
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    return res.status(400).json({
      success: false,
      message: `${field}已存在`
    })
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: '无效的ID格式'
    })
  }

  const statusCode = err.statusCode || 500
  const message = statusCode === 500 && process.env.NODE_ENV === 'production'
    ? '服务器内部错误'
    : (err.message || '服务器内部错误')

  res.status(statusCode).json({
    success: false,
    message
  })
})

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: '接口不存在'
  })
})

io.use(async (socket, next) => {
  try {
    const headerToken = socket.handshake.headers?.authorization
      ?.replace(/^Bearer\s+/i, '')
    const token = socket.handshake.auth?.token || headerToken

    if (!token) {
      return next(new Error('未提供访问令牌'))
    }

    const decoded = verifyAccessToken(token)
    const user = await User.findById(decoded.userId).select('_id')

    if (!user) {
      return next(new Error('用户不存在'))
    }

    socket.data.userId = user._id.toString()
    next()
  } catch (error) {
    next(new Error('无效的访问令牌'))
  }
})

io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('join', (userId) => {
    if (userId !== socket.data.userId) {
      socket.emit('error', { message: '只能加入自己的用户房间' })
      return
    }

    socket.join(userId)
    console.log(`User ${userId} joined room`)
  })

  socket.on('sendMessage', (data) => {
    if (!data || typeof data !== 'object' || !data.recipientId) {
      socket.emit('error', { message: '消息接收人无效' })
      return
    }

    const message = {
      ...data,
      senderId: socket.data.userId,
      sender: socket.data.userId,
      createdAt: new Date().toISOString()
    }

    io.to(data.recipientId).emit('newMessage', message)
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()
    
    httpServer.listen(PORT, () => {
      console.log(`
╔═══════════════════════════════════════════════╗
║                                               ║
║   🐄 Milk Social Platform API Server 🐄      ║
║                                               ║
║   ✅ Server running on port ${PORT}              ║
║   🌐 Environment: ${process.env.NODE_ENV || 'development'}                ║
║   🔗 http://localhost:${PORT}                  ║
╚═══════════════════════════════════════════════╝
`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()

export { io }
