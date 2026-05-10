# Milk - 年轻人社交平台需求文档

**版本**: 1.0  
**日期**: 2026-05-10  
**项目类型**: 全栈社交平台

---

## 1. 项目概述

Milk 是一个专为年轻人设计的社交平台，主打强大的社交互动功能和现代化的用户体验。采用 Claude AI 风格的简洁优雅设计，为用户提供流畅、直观的社交体验。

### 核心价值
- **内容为王**: 简洁优雅的界面，让内容成为焦点
- **社交为本**: 强大的好友、关注、消息系统
- **体验至上**: 流畅的动画、精致的细节
- **年轻活力**: 充满活力的视觉风格和交互体验

---

## 2. 目标用户

**主要用户群**: 18-35岁的年轻人
**用户特征**:
- 追求新鲜事物和社交互动
- 重视内容质量和视觉体验
- 活跃于各类社交媒体平台
- 喜欢分享生活、表达自我

---

## 3. 功能需求

### 3.1 用户系统
- 邮箱/手机号注册和登录
- JWT Token 认证机制
- 个人资料管理（头像、昵称、签名等）
- 隐私设置（公开/好友可见/私密）
- 用户等级和经验值系统
- 在线状态和最后活跃时间

### 3.2 动态系统
- 发布动态（文字、图片、视频）
- 点赞、评论、收藏、分享功能
- @提及和话题标签
- 内容可见性控制
- 草稿箱管理

### 3.3 社交互动
- 好友关系管理（关注/粉丝/黑名单）
- 即时消息（单聊/群聊）
- WebSocket 实时通信
- 消息已读/未读状态
- 消息撤回功能

### 3.4 社区系统
- 创建和加入社区
- 社区动态和成员管理
- 社区角色（群主/管理员/成员）
- 社区公告和设置

### 3.5 内容发现
- 个性化推荐算法
- 热门内容排行榜
- 话题广场
- 全局搜索功能

### 3.6 高级功能
- AI 聊天助手
- 虚拟礼物系统
- 投票和问答
- 内置小游戏

---

## 4. 视觉设计规范

### 4.1 配色方案（Claude AI 风格）
```
主色（深色）: #141413 - 主要文字、深色背景
辅助（浅色）: #faf9f5 - 浅色背景、深色文字
中性色: #b0aea5 - 次要元素、图标
柔和背景: #e8e6dc - 卡片背景、分割线
主强调色: #d97757 - 主要按钮、链接、强调（Orange）
次强调色: #6a9bcc - 次要按钮、提示信息（Blue）
点缀色: #788c5d - 成功状态、在线标识（Green）
```

### 4.2 字体规范
```
标题字体: Poppins (Arial fallback)
正文字体: Lora (Georgia fallback)

使用规则:
- 标题（24pt+）: Poppins 字体，加粗
- 正文内容: Lora 字体，常规
- 按钮文字: Poppins 字体，中等粗细
```

### 4.3 设计原则
- 现代简约、优雅干净
- 大量留白，注重内容
- 清晰的视觉层次
- 流畅的动画过渡
- 响应式设计
- 内容优先原则

---

## 5. 技术架构

### 5.1 前端技术栈
```
框架: React 18
语言: TypeScript
UI: Tailwind CSS
路由: React Router v6
状态管理: Zustand
HTTP: Axios
WebSocket: Socket.io-client
动画: Framer Motion
图标: Lucide React
```

### 5.2 后端技术栈
```
运行时: Node.js
框架: Express.js
数据库: MongoDB
缓存: Redis
WebSocket: Socket.io
认证: JWT + bcrypt
文件上传: Multer
验证: Joi
```

### 5.3 系统架构
```
┌─────────────┐
│   Client    │  React + TypeScript
│   (Browser) │
└──────┬──────┘
       │ HTTP/WebSocket
┌──────▼──────┐
│   API       │  Express.js + Socket.io
│   Gateway   │
└──────┬──────┘
       │
┌──────▼──────┐
│  Services   │  Business Logic
└──────┬──────┘
       │
┌──────▼──────┐
│  Database   │  MongoDB + Redis
└─────────────┘
```

---

## 6. 项目结构

```
milk/
├── client/                      # 前端项目
│   ├── public/
│   ├── src/
│   │   ├── components/          # React 组件
│   │   ├── pages/              # 页面组件
│   │   ├── hooks/              # 自定义 Hooks
│   │   ├── services/           # API 服务
│   │   ├── stores/             # 状态管理
│   │   ├── types/              # TypeScript 类型
│   │   ├── utils/              # 工具函数
│   │   └── styles/             # 全局样式
│   └── package.json
│
├── server/                      # 后端项目
│   ├── src/
│   │   ├── config/             # 配置文件
│   │   ├── controllers/        # 控制器
│   │   ├── models/             # 数据模型
│   │   ├── routes/             # 路由
│   │   ├── middlewares/        # 中间件
│   │   ├── services/          # 业务逻辑
│   │   ├── utils/              # 工具函数
│   │   └── socket/             # WebSocket 处理
│   └── package.json
│
└── README.md
```

---

## 7. API 设计

### 7.1 认证接口
```
POST /api/auth/register    - 用户注册
POST /api/auth/login       - 用户登录
POST /api/auth/logout      - 用户登出
POST /api/auth/refresh     - 刷新令牌
```

### 7.2 用户接口
```
GET    /api/users/me              - 获取当前用户
PUT    /api/users/me              - 更新个人资料
GET    /api/users/:id             - 获取用户信息
GET    /api/users/search          - 搜索用户
POST   /api/users/:id/follow      - 关注用户
DELETE /api/users/:id/follow       - 取消关注
POST   /api/users/:id/friend       - 添加好友
DELETE /api/users/:id/friend       - 删除好友
```

### 7.3 动态接口
```
GET    /api/posts                 - 获取动态列表
POST   /api/posts                 - 发布动态
GET    /api/posts/:id             - 获取动态详情
PUT    /api/posts/:id             - 编辑动态
DELETE /api/posts/:id             - 删除动态
POST   /api/posts/:id/like        - 点赞
DELETE /api/posts/:id/like        - 取消点赞
GET    /api/posts/:id/comments    - 获取评论
POST   /api/posts/:id/comments    - 添加评论
```

### 7.4 消息接口
```
GET    /api/conversations         - 获取会话列表
GET    /api/conversations/:id     - 获取会话详情
POST   /api/messages              - 发送消息
PUT    /api/messages/:id/read     - 标记已读
DELETE /api/messages/:id          - 删除消息
```

### 7.5 社区接口
```
GET    /api/communities           - 获取社区列表
POST   /api/communities           - 创建社区
GET    /api/communities/:id       - 获取社区详情
PUT    /api/communities/:id       - 更新社区
DELETE /api/communities/:id       - 删除社区
POST   /api/communities/:id/join  - 加入社区
POST   /api/communities/:id/leave - 退出社区
```

---

## 8. 数据模型

### 8.1 用户模型 (User)
```javascript
{
  _id: ObjectId,
  email: String,
  phone: String,
  password: String (加密),
  nickname: String,
  avatar: String,
  signature: String,
  gender: Number,
  birthday: Date,
  location: String,
  backgroundImage: String,
  level: Number,
  experience: Number,
  followers: [ObjectId],
  following: [ObjectId],
  friends: [ObjectId],
  privacy: Object,
  isOnline: Boolean,
  lastSeen: Date,
  refreshToken: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 8.2 动态模型 (Post)
```javascript
{
  _id: ObjectId,
  author: ObjectId,
  content: String,
  images: [String],
  videos: [String],
  topics: [String],
  mentions: [ObjectId],
  likes: [ObjectId],
  comments: [ObjectId],
  shares: Number,
  visibility: Number,
  allowComment: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 8.3 消息模型 (Message)
```javascript
{
  _id: ObjectId,
  conversation: ObjectId,
  sender: ObjectId,
  type: String,
  content: String,
  status: Number,
  createdAt: Date
}
```

---

## 9. 安全机制

- JWT Token 认证（Access Token 15分钟，Refresh Token 7天）
- 密码 bcrypt 加密（盐值轮数：10）
- 请求限流（100次/分钟）
- CORS 配置
- 输入验证和过滤
- SQL/NoSQL 注入防护

---

## 10. 成功标准

### 功能完整性
- ✅ 所有核心功能正常运行
- ✅ 用户体验流畅
- ✅ 界面美观一致
- ✅ 响应式适配良好

### 性能指标
- 页面加载时间 < 2秒
- API 响应时间 < 500ms
- 实时消息延迟 < 100ms
- 系统可用性 99.9%

### 用户体验
- 清晰的视觉层次
- 直观的操作流程
- 友好的错误提示
- 完善的帮助文档

---

## 11. 未来扩展

- 会员系统（付费功能、专属特权）
- 直播功能（实时视频直播）
- 电商功能（商品展示、交易）
- 小程序适配（微信、抖音）
- 国际化（多语言支持）
- CDN 加速和性能优化

---

**文档状态**: 已完成  
**下一步**: 开始实施开发
