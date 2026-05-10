import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, '邮箱是必填项'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, '请输入有效的邮箱地址']
  },
  phone: {
    type: String,
    sparse: true,
    unique: true,
    trim: true,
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
    trim: true,
    minlength: [2, '昵称至少2个字符'],
    maxlength: [20, '昵称最多20个字符']
  },
  avatar: {
    type: String,
    default: function() {
      return `https://api.dicebear.com/7.x/avataaars/svg?seed=${this.nickname}`
    }
  },
  signature: {
    type: String,
    maxlength: [200, '签名最多200个字符'],
    default: ''
  },
  gender: {
    type: Number,
    enum: [0, 1, 2],
    default: 0
  },
  birthday: Date,
  location: {
    type: String,
    maxlength: [100, '位置信息最多100个字符'],
    default: ''
  },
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
    profileVisibility: { type: Number, enum: [0, 1, 2], default: 0 },
    postVisibility: { type: Number, enum: [0, 1, 2], default: 0 },
    friendRequestApproval: { type: Number, enum: [0, 1], default: 0 }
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
  
  if (!this.password.startsWith('$2')) {
    this.password = await bcrypt.hash(this.password, 10)
  }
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
  delete obj.__v
  return obj
}

userSchema.methods.addExperience = async function(amount) {
  this.experience += amount
  
  const levelThresholds = [0, 100, 500, 2000, 5000, 10000]
  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    if (this.experience >= levelThresholds[i]) {
      this.level = i + 1
      break
    }
  }
  
  await this.save()
  return this
}

export default mongoose.model('User', userSchema)
