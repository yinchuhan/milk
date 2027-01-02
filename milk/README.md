# Milk - 年轻人社交平台 🐄

<p align="center">
  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=milk" width="120" alt="Milk Logo">
</p>

<p align="center">
  <strong>一个功能全面、界面精美的年轻人社交平台</strong>
  <br>
  采用 Claude AI 风格的现代简约设计
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-blue" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.2-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node.js-Express-green" alt="Node.js">
  <img src="https://img.shields.io/badge/MongoDB-8.0-green" alt="MongoDB">
  <img src="https://img.shields.io/badge/Socket.io-4.6-yellow" alt="Socket.io">
</p>

---

## ✨ 特性

### 🎨 视觉设计
- **Claude AI 风格**: 现代简约、优雅干净
- **精选配色**: 深色 (#141413)、浅色 (#faf9f5)、橙色强调 (#d97757)
- **优质字体**: Poppins (标题) + Lora (正文)
- **流畅动画**: Framer Motion 驱动的精致交互

### 👥 用户系统
- 邮箱/手机号注册登录
- JWT Token 双令牌认证
- 个人资料管理
- 用户等级和经验值系统
- 隐私设置控制

### 📱 动态系统
- 发布文字、图片动态
- 点赞、评论、收藏、分享
- 话题标签 (#话题)
- @提及功能
- 内容可见性控制

### 💬 社交互动
- 关注/粉丝机制
- 好友系统
- 即时消息 (单聊/群聊)
- WebSocket 实时通信
- 消息已读/未读状态

### 🌐 社区功能
- 创建和加入社区
- 社区动态和成员管理
- 社区角色权限

### 🔍 内容发现
- 个性化推荐
- 热门内容排行
- 全局搜索功能
- 话题广场

### 🚀 技术亮点
- **前后端分离架构**
- **RESTful API 设计**
- **实时 WebSocket 通信**
- **响应式设计**
- **完善的错误处理**
- **请求限流保护**

---

## 🛠️ 技术栈

### 前端
- **React 18** - UI 框架
- **TypeScript 5** - 类型安全
- **Tailwind CSS 3** - 样式设计
- **React Router 6** - 路由管理
- **Zustand** - 状态管理
- **Axios** - HTTP 客户端
- **Socket.io-client** - 实时通信
- **Framer Motion** - 动画效果
- **Lucide React** - 图标库

### 后端
- **Node.js** - 运行时
- **Express.js** - Web 框架
- **MongoDB** - 数据库
- **Socket.io** - WebSocket
- **JWT** - 身份认证
- **bcryptjs** - 密码加密
- **Helmet** - 安全防护
- **express-rate-limit** - 请求限流

---

## 📦 安装

### 环境要求
- Node.js >= 16.0.0
- MongoDB >= 5.0
- npm >= 8.0

### 克隆项目
```bash
git clone https://github.com/yourusername/milk.git
cd milk
```

### 安装依赖

**前端**
```bash
cd client
npm install
```

**后端**
```bash
cd server
npm install
```

### 配置环境

**后端**
```bash
cd server
cp .env.example .env
```

编辑 `.env` 文件：
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/milk
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-refresh-secret-key
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### 启动服务

**开发模式**

终端 1 - 后端：
```bash
cd server
npm run dev
```

终端 2 - 前端：
```bash
cd client
npm run dev
```

访问 `http://localhost:3000`

---

## 🎯 项目结构

```
milk/
├── client/                      # 前端项目
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/        # React 组件
│   │   │   ├── auth/          # 认证组件
│   │   │   ├── layout/        # 布局组件
│   │   │   ├── post/          # 动态组件
│   │   │   ├── message/       # 消息组件
│   │   │   ├── user/          # 用户组件
│   │   │   ├── community/     # 社区组件
│   │   │   └── common/        # 通用组件
│   │   ├── pages/             # 页面组件
│   │   ├── hooks/             # 自定义 Hooks
│   │   ├── services/          # API 服务
│   │   ├── stores/            # 状态管理
│   │   ├── types/             # TypeScript 类型
│   │   ├── utils/              # 工具函数
│   │   ├── styles/             # 全局样式
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── server/                      # 后端项目
│   ├── src/
│   │   ├── config/             # 配置文件
│   │   ├── models/             # 数据模型
│   │   ├── routes/             # 路由
│   │   ├── middlewares/        # 中间件
│   │   ├── utils/              # 工具函数
│   │   └── app.js
│   └── package.json
│
├── docs/                        # 文档
├── PRD.md                      # 需求文档
└── README.md
```

---

## 🔌 API 接口

### 认证接口
```
POST /api/auth/register    # 用户注册
POST /api/auth/login       # 用户登录
POST /api/auth/logout      # 用户登出
POST /api/auth/refresh     # 刷新令牌
```

### 用户接口
```
GET    /api/users/me              # 获取当前用户
PUT    /api/users/me              # 更新个人资料
GET    /api/users/:id             # 获取用户信息
GET    /api/users/search          # 搜索用户
POST   /api/users/:id/follow     # 关注用户
DELETE /api/users/:id/follow     # 取消关注
```

### 动态接口
```
GET    /api/posts                 # 获取动态列表
POST   /api/posts                 # 发布动态
GET    /api/posts/:id             # 获取动态详情
PUT    /api/posts/:id             # 编辑动态
DELETE /api/posts/:id             # 删除动态
POST   /api/posts/:id/like        # 点赞
POST   /api/posts/:id/comments    # 添加评论
```

---

## 🎨 配色方案

| 用途 | 颜色代码 | 说明 |
|------|----------|------|
| 深色 | `#141413` | 主要文字、深色背景 |
| 浅色 | `#faf9f5` | 浅色背景、深色文字 |
| 中性灰 | `#b0aea5` | 次要元素、图标 |
| 柔和背景 | `#e8e6dc` | 卡片背景、分割线 |
| 橙色强调 | `#d97757` | 主要按钮、链接、强调 |
| 蓝色强调 | `#6a9bcc` | 次要按钮、提示信息 |
| 绿色点缀 | `#788c5d` | 成功状态、在线标识 |

---

## 🔒 安全特性

- ✅ JWT 双令牌认证 (Access 15min + Refresh 7d)
- ✅ 密码 bcrypt 加密 (盐值轮数: 10)
- ✅ 账户锁定保护 (5次失败锁定30分钟)
- ✅ 请求限流 (100次/分钟)
- ✅ CORS 跨域保护
- ✅ Helmet 安全头
- ✅ 输入验证和过滤

---

## 📱 页面预览

### 登录页面
- 现代简约的登录表单
- 邮箱 + 密码认证
- 密码可见性切换
- 记住登录状态

### 首页动态
- 动态发布器
- 动态信息流
- 点赞、评论、分享
- 用户卡片展示

### 个人资料
- 背景图和个人头像
- 经验值进度条
- 粉丝/关注/好友统计
- 动态/赞过/相册 Tab

### 即时消息
- 会话列表
- 实时聊天
- 消息状态显示
- 搜索功能

---

## 🧪 测试

### 手动测试

1. **注册用户**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234","nickname":"testuser"}'
```

2. **登录**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234"}'
```

3. **发布动态**
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"content":"Hello Milk! #firstpost"}'
```

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

## 📬 联系方式

- 项目主页: https://github.com/yourusername/milk
- 问题反馈: https://github.com/yourusername/milk/issues

---

<p align="center">
  <strong>Made with ❤️ by Milk Team</strong>
  <br>
  <sub>一个属于年轻人的社交平台</sub>
</p>
