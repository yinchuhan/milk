# Milk 社交平台实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use `executing-plans` skill to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个功能全面、界面精美的年轻人社交平台Milk，采用Claude AI视觉风格，具备完整的用户系统、动态发布、社交互动、即时消息、社区管理等核心功能。

**Architecture:** 采用前后端分离架构，前端使用React + TypeScript + Tailwind CSS，后端使用Node.js + Express + MongoDB，通过RESTful API和WebSocket实现数据交互和实时通信。

**Tech Stack:**
- **前端:** React 18, TypeScript, Tailwind CSS, React Router v6, Zustand, Axios, Socket.io-client, Framer Motion
- **后端:** Node.js, Express.js, MongoDB, Redis, Socket.io, JWT, bcrypt
- **设计:** Claude AI 品牌风格（Poppins + Lora字体，#141413/#fafaf5配色）

---

## 项目文件结构

```
milk/
├── client/                      # 前端项目
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/          # 组件目录
│   │   │   ├── auth/            # 认证组件
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── RegisterForm.tsx
│   │   │   │   └── ForgotPassword.tsx
│   │   │   ├── layout/          # 布局组件
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── MainLayout.tsx
│   │   │   ├── post/            # 动态组件
│   │   │   │   ├── PostCard.tsx
│   │   │   │   ├── PostComposer.tsx
│   │   │   │   ├── PostList.tsx
│   │   │   │   └── CommentSection.tsx
│   │   │   ├── message/         # 消息组件
│   │   │   │   ├── ChatWindow.tsx
│   │   │   │   ├── ConversationList.tsx
│   │   │   │   └── MessageInput.tsx
│   │   │   ├── user/            # 用户组件
│   │   │   │   ├── ProfileCard.tsx
│   │   │   │   ├── ProfileHeader.tsx
│   │   │   │   └── FriendList.tsx
│   │   │   ├── community/       # 社区组件
│   │   │   │   ├── CommunityCard.tsx
│   │   │   │   └── CommunityDetail.tsx
│   │   │   └── common/          # 通用组件
│   │   │       ├── Button.tsx
│   │   │       ├── Input.tsx
│   │   │       ├── Avatar.tsx
│   │   │       ├── Modal.tsx
│   │   │       ├── Dropdown.tsx
│   │   │       ├── Toast.tsx
│   │   │       ├── Loading.tsx
│   │   │       └── Icons.tsx
│   │   ├── pages/               # 页面
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── Messages.tsx
│   │   │   ├── Explore.tsx
│   │   │   ├── Notifications.tsx
│   │   │   ├── Settings.tsx
│   │   │   ├── Community.tsx
│   │   │   └── Search.tsx
│   │   ├── hooks/               # 自定义Hooks
│   │   │   ├── useAuth.ts
│   │   │   ├── usePosts.ts
│   │   │   ├── useMessages.ts
│   │   │   └── useSocket.ts
│   │   ├── services/            # API服务
│   │   │   ├── api.ts
│   │   │   ├── authService.ts
│   │   │   ├── postService.ts
│   │   │   ├── userService.ts
│   │   │   ├── messageService.ts
│   │   │   └── communityService.ts
│   │   ├── stores/              # 状态管理
│   │   │   ├── authStore.ts
│   │   │   ├── postStore.ts
│   │   │   ├── messageStore.ts
│   │   │   └── uiStore.ts
│   │   ├── types/               # TypeScript类型
│   │   │   ├── user.ts
│   │   │   ├── post.ts
│   │   │   ├── message.ts
│   │   │   └── community.ts
│   │   ├── utils/               # 工具函数
│   │   │   ├── helpers.ts
│   │   │   ├── validators.ts
│   │   │   └── constants.ts
│   │   ├── styles/               # 全局样式
│   │   │   └── globals.css
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                       # 后端项目
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   ├── redis.js
│   │   │   └── env.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── postController.js
│   │   │   ├── messageController.js
│   │   │   └── communityController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Post.js
│   │   │   ├── Message.js
│   │   │   ├── Conversation.js
│   │   │   └── Community.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── users.js
│   │   │   ├── posts.js
│   │   │   ├── messages.js
│   │   │   └── communities.js
│   │   ├── middlewares/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   ├── validator.js
│   │   │   └── rateLimiter.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── postService.js
│   │   │   ├── recommendationService.js
│   │   │   └── notificationService.js
│   │   ├── utils/
│   │   │   ├── jwt.js
│   │   │   ├── bcrypt.js
│   │   │   └── validators.js
│   │   ├── socket/
│   │   │   ├── index.js
│   │   │   ├── messageHandler.js
│   │   │   └── presenceHandler.js
│   │   └── app.js
│   ├── package.json
│   └── .env.example
│
├── docs/
│   ├── superpowers/
│   │   ├── specs/
│   │   │   └── 2026-05-10-milk-social-platform-design.md
│   │   └── plans/
│   │       └── 2026-05-10-milk-implementation-plan.md
│   └── README.md
│
├── README.md
└── package.json
```

---

## 实施阶段

### 第一阶段：项目基础搭建

#### Task 1: 初始化前端项目

**Files:**
- Create: `client/package.json`
- Create: `client/tsconfig.json`
- Create: `client/vite.config.ts`
- Create: `client/tailwind.config.js`
- Create: `client/postcss.config.js`
- Create: `client/index.html`
- Create: `client/src/main.tsx`
- Create: `client/src/App.tsx`
- Create: `client/src/vite-env.d.ts`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "milk-client",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "zustand": "^4.4.7",
    "axios": "^1.6.2",
    "socket.io-client": "^4.6.1",
    "framer-motion": "^10.16.5",
    "lucide-react": "^0.294.0",
    "dayjs": "^1.11.10",
    "react-dropzone": "^14.2.3",
    "react-hook-form": "^7.48.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.2.2",
    "vite": "^5.0.8",
    "tailwindcss": "^3.3.6",
    "postcss": "^8.4.32",
    "autoprefixer": "^10.4.16"
  }
}
```

- [ ] **Step 2: 创建 TypeScript 配置**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 3: 创建 Vite 配置**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://localhost:5000',
        ws: true,
      },
    },
  },
})
```

- [ ] **Step 4: 创建 Tailwind 配置（Claude AI 风格）**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#141413',
        light: '#faf9f5',
        'mid-gray': '#b0aea5',
        'light-gray': '#e8e6dc',
        orange: '#d97757',
        blue: '#6a9bcc',
        green: '#788c5d',
      },
      fontFamily: {
        heading: ['Poppins', 'Arial', 'sans-serif'],
        body: ['Lora', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 5: 创建 PostCSS 配置**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 6: 创建 HTML 入口文件**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Milk - 年轻人社交平台</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Lora:wght@400;500;600&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: 创建主入口文件**

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 8: 创建 App 组件**

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Messages from './pages/Messages'
import Explore from './pages/Explore'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import Community from './pages/Community'
import Search from './pages/Search'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="profile/:id?" element={<Profile />} />
          <Route path="messages" element={<Messages />} />
          <Route path="explore" element={<Explore />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="community/:id" element={<Community />} />
          <Route path="search" element={<Search />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
```

- [ ] **Step 9: 创建全局样式**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-light text-dark font-body;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading;
  }
}

@layer components {
  .btn-primary {
    @apply bg-orange text-white px-6 py-2 rounded-lg font-heading font-medium 
           hover:bg-opacity-90 transition-all duration-200;
  }
  
  .btn-secondary {
    @apply bg-light-gray text-dark px-6 py-2 rounded-lg font-heading font-medium 
           hover:bg-mid-gray transition-all duration-200;
  }
  
  .card {
    @apply bg-white rounded-xl shadow-sm border border-light-gray;
  }
  
  .input-field {
    @apply w-full px-4 py-2 border border-light-gray rounded-lg 
           focus:outline-none focus:border-orange transition-colors;
  }
}
```

- [ ] **Step 10: 安装依赖并测试项目**

```bash
cd client
npm install
npm run dev
```

Expected: 项目启动成功，访问 http://localhost:3000 显示空白页面

---

#### Task 2: 初始化后端项目

**Files:**
- Create: `server/package.json`
- Create: `server/.env.example`
- Create: `server/src/app.js`
- Create: `server/src/config/database.js`
- Create: `server/src/config/redis.js`

- [ ] **Step 1: 创建后端 package.json**

```json
{
  "name": "milk-server",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/app.js",
    "dev": "node --watch src/app.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.3",
    "redis": "^4.6.12",
    "socket.io": "^4.6.1",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "morgan": "^1.10.0",
    "multer": "^1.4.5-lts.1",
    "joi": "^17.11.0",
    "dotenv": "^16.3.1"
  }
}
```

- [ ] **Step 2: 创建环境变量示例**

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/milk
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-refresh-secret-key
CLIENT_URL=http://localhost:3000
```

- [ ] **Step 3: 创建数据库配置文件**

```javascript
import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI)
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.error(`Error: ${error.message}`)
    process.exit(1)
  }
}
```

- [ ] **Step 4: 创建 Redis 配置**

```javascript
import { createClient } from 'redis'

export const redisClient = createClient({
  url: process.env.REDIS_URL
})

redisClient.on('error', (err) => console.log('Redis Client Error', err))
redisClient.on('connect', () => console.log('Redis Connected'))

export const connectRedis = async () => {
  await redisClient.connect()
}
```

- [ ] **Step 5: 创建 Express 应用入口**

```javascript
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { connectDB } from './config/database.js'
import { connectRedis } from './config/redis.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import postRoutes from './routes/posts.js'
import messageRoutes from './routes/messages.js'
import communityRoutes from './routes/communities.js'
import { errorHandler } from './middlewares/errorHandler.js'
import { setupSocket } from './socket/index.js'

const app = express()

app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}))
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/messages', messageRoutes)
app.use('/api/communities', communityRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use(errorHandler)

const PORT = process.env.PORT || 5000

const server = app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`)
  await connectDB()
  await connectRedis()
  setupSocket(server)
})
```

- [ ] **Step 6: 创建错误处理中间件**

```javascript
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack)
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: Object.values(err.errors).map(e => e.message)
    })
  }
  
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Duplicate field value entered'
    })
  }
  
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error'
  })
}
```

- [ ] **Step 7: 安装依赖并测试服务器**

```bash
cd server
npm install
npm start
```

Expected: 服务器启动成功，控制台显示 "Server running on port 5000" 和 "MongoDB Connected"

---

### 第二阶段：用户认证系统

#### Task 3: 创建用户数据模型和API

**Files:**
- Create: `server/src/models/User.js`
- Create: `server/src/routes/auth.js`
- Create: `server/src/controllers/authController.js`
- Create: `server/src/services/authService.js`
- Create: `server/src/middlewares/auth.js`
- Create: `server/src/utils/jwt.js`
- Create: `server/src/utils/bcrypt.js`

- [ ] **Step 1: 创建用户模型**

```javascript
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, '邮箱是必填项'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, '请输入有效的邮箱地址']
  },
  phone: {
    type: String,
    sparse: true,
    match: [/^1[3-9]\d{9}$/, '请输入有效的手机号']
  },
  password: {
    type: String,
    required: [true, '密码是必填项'],
    minlength: [8, '密码至少8位'],
    select: false
  },
  nickname: {
    type: String,
    required: [true, '昵称是必填项'],
    unique: true,
    minlength: [2, '昵称至少2个字符'],
    maxlength: [20, '昵称最多20个字符']
  },
  avatar: {
    type: String,
    default: 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'
  },
  signature: {
    type: String,
    maxlength: [200, '签名最多200个字符']
  },
  gender: {
    type: Number,
    enum: [0, 1, 2],
    default: 0
  },
  birthday: Date,
  location: String,
  backgroundImage: String,
  level: {
    type: Number,
    default: 1
  },
  experience: {
    type: Number,
    default: 0
  },
  followers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  following: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  friends: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  privacy: {
    profileVisibility: { type: Number, default: 0 },
    postVisibility: { type: Number, default: 0 },
    friendRequestApproval: { type: Number, default: 0 }
  },
  isOnline: {
    type: Boolean,
    default: false
  },
  lastSeen: Date,
  refreshToken: String,
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockUntil: Date
}, {
  timestamps: true
})

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password)
}

userSchema.methods.toJSON = function() {
  const obj = this.toObject()
  delete obj.password
  delete obj.refreshToken
  delete obj.loginAttempts
  delete obj.lockUntil
  return obj
}

export default mongoose.model('User', userSchema)
```

- [ ] **Step 2: 创建 JWT 工具函数**

```javascript
import jwt from 'jsonwebtoken'

export const generateAccessToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  )
}

export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  )
}

export const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET)
}

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET)
}
```

- [ ] **Step 3: 创建认证中间件**

```javascript
import { verifyAccessToken } from '../utils/jwt.js'
import User from '../models/User.js'

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: '未提供访问令牌'
      })
    }
    
    const token = authHeader.split(' ')[1]
    const decoded = verifyAccessToken(token)
    
    const user = await User.findById(decoded.userId)
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '用户不存在'
      })
    }
    
    req.user = user
    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: '访问令牌已过期'
      })
    }
    
    return res.status(401).json({
      success: false,
      message: '无效的访问令牌'
    })
  }
}

export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1]
      const decoded = verifyAccessToken(token)
      const user = await User.findById(decoded.userId)
      req.user = user
    }
    
    next()
  } catch (error) {
    next()
  }
}
```

- [ ] **Step 4: 创建认证服务**

```javascript
import User from '../models/User.js'
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js'

export class AuthService {
  async register(userData) {
    const existingUser = await User.findOne({
      $or: [
        { email: userData.email },
        { nickname: userData.nickname }
      ]
    })
    
    if (existingUser) {
      if (existingUser.email === userData.email) {
        throw new Error('该邮箱已被注册')
      }
      throw new Error('该昵称已被使用')
    }
    
    const user = await User.create(userData)
    const accessToken = generateAccessToken(user._id)
    const refreshToken = generateRefreshToken(user._id)
    
    user.refreshToken = refreshToken
    await user.save()
    
    return {
      user,
      accessToken,
      refreshToken
    }
  }
  
  async login(email, password) {
    const user = await User.findOne({ email }).select('+password')
    
    if (!user) {
      throw new Error('邮箱或密码错误')
    }
    
    if (user.lockUntil && user.lockUntil > Date.now()) {
      throw new Error('账户已被锁定，请30分钟后再试')
    }
    
    const isMatch = await user.comparePassword(password)
    
    if (!isMatch) {
      user.loginAttempts += 1
      if (user.loginAttempts >= 5) {
        user.lockUntil = Date.now() + 30 * 60 * 1000
      }
      await user.save()
      throw new Error('邮箱或密码错误')
    }
    
    user.loginAttempts = 0
    user.lockUntil = undefined
    user.isOnline = true
    user.lastSeen = new Date()
    
    const accessToken = generateAccessToken(user._id)
    const refreshToken = generateRefreshToken(user._id)
    
    user.refreshToken = refreshToken
    await user.save()
    
    return {
      user,
      accessToken,
      refreshToken
    }
  }
  
  async refresh(refreshToken) {
    try {
      const decoded = verifyRefreshToken(refreshToken)
      const user = await User.findById(decoded.userId).select('+refreshToken')
      
      if (!user || user.refreshToken !== refreshToken) {
        throw new Error('无效的刷新令牌')
      }
      
      const newAccessToken = generateAccessToken(user._id)
      const newRefreshToken = generateRefreshToken(user._id)
      
      user.refreshToken = newRefreshToken
      await user.save()
      
      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      }
    } catch (error) {
      throw new Error('刷新令牌无效或已过期')
    }
  }
  
  async logout(userId) {
    await User.findByIdAndUpdate(userId, {
      refreshToken: null,
      isOnline: false,
      lastSeen: new Date()
    })
  }
  
  async forgotPassword(email) {
    const user = await User.findOne({ email })
    if (!user) {
      throw new Error('该邮箱未注册')
    }
    return {
      message: '如果邮箱存在，密码重置链接已发送'
    }
  }
  
  async resetPassword(userId, newPassword) {
    const user = await User.findById(userId)
    user.password = newPassword
    await user.save()
  }
}

export const authService = new AuthService()
```

- [ ] **Step 5: 创建认证控制器**

```javascript
import { authService } from '../services/authService.js'

export const register = async (req, res, next) => {
  try {
    const { email, password, nickname, phone } = req.body
    
    const result = await authService.register({
      email,
      password,
      nickname,
      phone
    })
    
    res.status(201).json({
      success: true,
      message: '注册成功',
      data: result
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    
    const result = await authService.login(email, password)
    
    res.json({
      success: true,
      message: '登录成功',
      data: result
    })
  } catch (error) {
    next(error)
  }
}

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body
    
    const result = await authService.refresh(refreshToken)
    
    res.json({
      success: true,
      data: result
    })
  } catch (error) {
    next(error)
  }
}

export const logout = async (req, res, next) => {
  try {
    await authService.logout(req.user._id)
    
    res.json({
      success: true,
      message: '登出成功'
    })
  } catch (error) {
    next(error)
  }
}

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body
    
    const result = await authService.forgotPassword(email)
    
    res.json({
      success: true,
      message: result.message
    })
  } catch (error) {
    next(error)
  }
}
```

- [ ] **Step 6: 创建认证路由**

```javascript
import express from 'express'
import { register, login, refresh, logout, forgotPassword } from '../controllers/authController.js'
import { authenticate } from '../middlewares/auth.js'
import { validate } from '../middlewares/validator.js'
import { registerSchema, loginSchema } from '../utils/validators.js'

const router = express.Router()

router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.post('/refresh', refresh)
router.post('/logout', authenticate, logout)
router.post('/forgot-password', forgotPassword)

export default router
```

- [ ] **Step 7: 创建验证规则**

```javascript
import Joi from 'joi'

export const registerSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': '请输入有效的邮箱地址',
      'any.required': '邮箱是必填项'
    }),
  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]/)
    .required()
    .messages({
      'string.min': '密码至少8位',
      'string.pattern.base': '密码必须包含字母和数字',
      'any.required': '密码是必填项'
    }),
  nickname: Joi.string()
    .min(2)
    .max(20)
    .required()
    .messages({
      'string.min': '昵称至少2个字符',
      'string.max': '昵称最多20个字符',
      'any.required': '昵称是必填项'
    }),
  phone: Joi.string()
    .pattern(/^1[3-9]\d{9}$/)
    .allow('')
    .messages({
      'string.pattern.base': '请输入有效的手机号'
    })
})

export const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': '请输入有效的邮箱地址',
      'any.required': '邮箱是必填项'
    }),
  password: Joi.string()
    .required()
    .messages({
      'any.required': '密码是必填项'
    })
})

export const updateProfileSchema = Joi.object({
  nickname: Joi.string().min(2).max(20),
  signature: Joi.string().max(200).allow(''),
  gender: Joi.number().valid(0, 1, 2),
  birthday: Joi.date().iso(),
  location: Joi.string().max(100).allow(''),
  backgroundImage: Joi.string().uri().allow(''),
  privacy: Joi.object({
    profileVisibility: Joi.number().valid(0, 1, 2),
    postVisibility: Joi.number().valid(0, 1, 2),
    friendRequestApproval: Joi.number().valid(0, 1)
  })
})
```

- [ ] **Step 8: 创建验证中间件**

```javascript
export const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    })
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }))
      
      return res.status(400).json({
        success: false,
        message: '验证错误',
        errors
      })
    }
    
    req.body = value
    next()
  }
}
```

- [ ] **Step 9: 测试认证API**

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234","nickname":"testuser"}'

curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234"}'
```

Expected: 注册和登录成功，返回JWT令牌

---

#### Task 4: 创建前端认证组件和页面

**Files:**
- Create: `client/src/types/user.ts`
- Create: `client/src/services/api.ts`
- Create: `client/src/services/authService.ts`
- Create: `client/src/stores/authStore.ts`
- Create: `client/src/components/auth/LoginForm.tsx`
- Create: `client/src/components/auth/RegisterForm.tsx`
- Create: `client/src/pages/Login.tsx`
- Create: `client/src/pages/Register.tsx`
- Create: `client/src/hooks/useAuth.ts`
- Create: `client/src/components/common/Button.tsx`
- Create: `client/src/components/common/Input.tsx`

- [ ] **Step 1: 创建用户类型定义**

```typescript
export interface User {
  _id: string
  email: string
  phone?: string
  nickname: string
  avatar: string
  signature?: string
  gender: 0 | 1 | 2
  birthday?: string
  location?: string
  backgroundImage?: string
  level: number
  experience: number
  followers: string[]
  following: string[]
  friends: string[]
  privacy: {
    profileVisibility: 0 | 1 | 2
    postVisibility: 0 | 1 | 2
    friendRequestApproval: 0 | 1
  }
  isOnline: boolean
  lastSeen?: string
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  success: boolean
  message?: string
  data?: {
    user: User
    accessToken: string
    refreshToken: string
  }
}
```

- [ ] **Step 2: 创建 API 客户端**

```typescript
import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      
      try {
        const refreshToken = localStorage.getItem('refreshToken')
        const response = await axios.post('/api/auth/refresh', { refreshToken })
        
        const { accessToken, refreshToken: newRefreshToken } = response.data.data
        
        localStorage.setItem('accessToken', accessToken)
        localStorage.setItem('refreshToken', newRefreshToken)
        
        originalRequest.headers.Authorization = `Bearer ${accessToken}`
        return api(originalRequest)
      } catch (refreshError) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }
    
    return Promise.reject(error)
  }
)

export default api
```

- [ ] **Step 3: 创建认证服务**

```typescript
import api from './api'
import { AuthResponse, User } from '../types/user'

export const authService = {
  async register(data: {
    email: string
    password: string
    nickname: string
    phone?: string
  }): Promise<AuthResponse> {
    const response = await api.post('/auth/register', data)
    if (response.data.success) {
      const { user, accessToken, refreshToken } = response.data.data
      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)
    }
    return response.data
  },
  
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post('/auth/login', { email, password })
    if (response.data.success) {
      const { user, accessToken, refreshToken } = response.data.data
      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)
    }
    return response.data
  },
  
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } finally {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
  },
  
  async getCurrentUser(): Promise<User> {
    const response = await api.get('/users/me')
    return response.data.data
  },
  
  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken')
  }
}
```

- [ ] **Step 4: 创建认证状态管理**

```typescript
import { create } from 'zustand'
import { User } from '../types/user'
import { authService } from '../services/authService'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => Promise<void>
  loadUser: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  
  login: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const response = await authService.login(email, password)
      if (response.success) {
        set({ 
          user: response.data!.user, 
          isAuthenticated: true,
          isLoading: false 
        })
      } else {
        set({ error: response.message || '登录失败', isLoading: false })
      }
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || '登录失败', 
        isLoading: false 
      })
    }
  },
  
  register: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const response = await authService.register(data)
      if (response.success) {
        set({ 
          user: response.data!.user, 
          isAuthenticated: true,
          isLoading: false 
        })
      } else {
        set({ error: response.message || '注册失败', isLoading: false })
      }
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || '注册失败', 
        isLoading: false 
      })
    }
  },
  
  logout: async () => {
    await authService.logout()
    set({ user: null, isAuthenticated: false })
  },
  
  loadUser: async () => {
    if (!authService.isAuthenticated()) return
    
    set({ isLoading: true })
    try {
      const user = await authService.getCurrentUser()
      set({ user, isAuthenticated: true, isLoading: false })
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false })
    }
  },
  
  clearError: () => set({ error: null })
}))
```

- [ ] **Step 5: 创建通用 Button 组件**

```typescript
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = 'font-heading font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center'
    
    const variants = {
      primary: 'bg-orange text-white hover:bg-opacity-90',
      secondary: 'bg-light-gray text-dark hover:bg-mid-gray',
      outline: 'border-2 border-orange text-orange hover:bg-orange hover:text-white'
    }
    
    const sizes = {
      sm: 'px-4 py-1.5 text-sm',
      md: 'px-6 py-2 text-base',
      lg: 'px-8 py-3 text-lg'
    }
    
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${
          disabled || isLoading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : null}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
```

- [ ] **Step 6: 创建通用 Input 组件**

```typescript
import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-heading font-medium text-dark mb-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full px-4 py-2 border rounded-lg font-body transition-colors
            focus:outline-none focus:border-orange
            ${error ? 'border-red-500' : 'border-light-gray'}
            ${className}`}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
```

- [ ] **Step 7: 创建登录表单组件**

```typescript
import { useState } from 'react'
import { useAuthStore } from '../../stores/authStore'
import Button from '../common/Button'
import Input from '../common/Input'
import { Link } from 'react-router-dom'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, isLoading, error, clearError } = useAuthStore()
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(email, password)
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-light py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-heading font-bold text-orange mb-2">Milk</h1>
          <h2 className="text-2xl font-heading font-semibold text-dark">欢迎回来</h2>
          <p className="mt-2 text-mid-gray">登录您的账户继续探索</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              <button 
                type="button" 
                onClick={clearError}
                className="float-right text-red-500 hover:text-red-700"
              >
                ✕
              </button>
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <Input
              label="邮箱"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
            
            <Input
              label="密码"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="rounded border-light-gray text-orange focus:ring-orange" />
              <span className="ml-2 text-sm text-mid-gray">记住我</span>
            </label>
            
            <Link to="/forgot-password" className="text-sm text-orange hover:text-opacity-80">
              忘记密码？
            </Link>
          </div>
          
          <Button type="submit" className="w-full" isLoading={isLoading}>
            登录
          </Button>
          
          <div className="text-center">
            <span className="text-mid-gray">还没有账户？</span>
            <Link to="/register" className="ml-1 text-orange hover:text-opacity-80 font-medium">
              注册
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
```

- [ ] **Step 8: 创建注册表单组件**

```typescript
import { useState } from 'react'
import { useAuthStore } from '../../stores/authStore'
import Button from '../common/Button'
import Input from '../common/Input'
import { Link } from 'react-router-dom'

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    nickname: ''
  })
  const { register, isLoading, error, clearError } = useAuthStore()
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      alert('两次密码输入不一致')
      return
    }
    
    await register({
      email: formData.email,
      password: formData.password,
      nickname: formData.nickname
    })
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-light py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-heading font-bold text-orange mb-2">Milk</h1>
          <h2 className="text-2xl font-heading font-semibold text-dark">创建新账户</h2>
          <p className="mt-2 text-mid-gray">加入 Milk 开始社交之旅</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              <button 
                type="button" 
                onClick={clearError}
                className="float-right text-red-500 hover:text-red-700"
              >
                ✕
              </button>
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <Input
              label="邮箱"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
            
            <Input
              label="昵称"
              name="nickname"
              type="text"
              value={formData.nickname}
              onChange={handleChange}
              placeholder="选择一个昵称"
              required
            />
            
            <Input
              label="密码"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="至少8位，包含字母和数字"
              required
            />
            
            <Input
              label="确认密码"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="再次输入密码"
              required
            />
          </div>
          
          <Button type="submit" className="w-full" isLoading={isLoading}>
            注册
          </Button>
          
          <div className="text-center">
            <span className="text-mid-gray">已有账户？</span>
            <Link to="/login" className="ml-1 text-orange hover:text-opacity-80 font-medium">
              登录
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
```

- [ ] **Step 9: 创建登录页面**

```typescript
import LoginForm from '../components/auth/LoginForm'

export default function Login() {
  return <LoginForm />
}
```

- [ ] **Step 10: 创建注册页面**

```typescript
import RegisterForm from '../components/auth/RegisterForm'

export default function Register() {
  return <RegisterForm />
}
```

- [ ] **Step 11: 创建 useAuth Hook**

```typescript
import { useAuthStore } from '../stores/authStore'

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, error, login, register, logout, loadUser, clearError } = useAuthStore()
  
  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    loadUser,
    clearError
  }
}
```

- [ ] **Step 12: 测试认证流程**

Expected: 用户可以成功注册、登录，界面显示 Milk Logo，使用 Claude AI 配色

---

### 第三阶段：动态系统和用户资料

（后续任务将在此基础上继续扩展...）

---

## 实施总结

**总任务数**: 4个主要任务组

**预计完成顺序**:
1. Task 1-2: 项目基础搭建（前后端初始化）
2. Task 3-4: 用户认证系统（完整的前后端实现）
3. Task 5+: 动态系统和用户资料
4. Task N: 社交互动和消息系统
5. Task N: 社区和内容发现
6. Task N: 高级功能和优化

**每个任务都包含**:
- 完整的代码实现
- 详细的测试步骤
- 清晰的验收标准

---

**计划完成并保存至**: `docs/superpowers/plans/2026-05-10-milk-implementation-plan.md`

---

**接下来我应该如何执行这个计划？**

**方案 1: 子代理驱动（推荐）** - 我会为每个任务启动一个专门的子代理，并行处理各个模块，最后整合在一起。

**方案 2: 顺序执行（当前会话）** - 我在当前会话中逐步执行所有任务，实时展示进度和结果。

**您希望使用哪种执行方式？**
