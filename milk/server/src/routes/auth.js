import express from 'express'
import User from '../models/User.js'
import { authenticate } from '../middlewares/auth.js'
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js'

const router = express.Router()

router.post('/register', async (req, res, next) => {
  try {
    const rawEmail = req.body.email
    const rawPhone = req.body.phone
    const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : rawEmail
    const normalizedPhone = typeof rawPhone === 'string' ? rawPhone.trim() : ''
    const phone = normalizedPhone || undefined
    const { password, nickname } = req.body

    const existingUser = await User.findOne({
      $or: [
        { email: email },
        { nickname: nickname }
      ]
    })
    
    if (existingUser) {
      if (existingUser.email === email) {
        return res.status(400).json({
          success: false,
          message: '该邮箱已被注册'
        })
      }
      return res.status(400).json({
        success: false,
        message: '该昵称已被使用'
      })
    }
    
    const user = await User.create({
      email,
      password,
      nickname,
      phone
    })
    
    const accessToken = generateAccessToken(user._id)
    const refreshToken = generateRefreshToken(user._id)
    
    user.refreshToken = refreshToken
    await user.save()
    
    res.status(201).json({
      success: true,
      message: '注册成功',
      data: {
        user,
        accessToken,
        refreshToken
      }
    })
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const { email, phone, password } = req.body
    const identifier = typeof email === 'string'
      ? email.trim().toLowerCase()
      : (typeof phone === 'string' ? phone.trim() : '')

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: '请输入邮箱/手机号和密码'
      })
    }

    const loginQuery = /^1[3-9]\d{9}$/.test(identifier)
      ? { phone: identifier }
      : { email: identifier }

    const user = await User.findOne(loginQuery).select('+password')
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '邮箱或密码错误'
      })
    }
    
    if (user.lockUntil && user.lockUntil > Date.now()) {
      return res.status(423).json({
        success: false,
        message: '账户已被锁定，请30分钟后再试'
      })
    }
    
    const isMatch = await user.comparePassword(password)
    
    if (!isMatch) {
      user.loginAttempts += 1
      if (user.loginAttempts >= 5) {
        user.lockUntil = Date.now() + 30 * 60 * 1000
      }
      await user.save()
      
      return res.status(401).json({
        success: false,
        message: '邮箱或密码错误'
      })
    }
    
    user.loginAttempts = 0
    user.lockUntil = undefined
    user.isOnline = true
    user.lastSeen = new Date()
    
    const accessToken = generateAccessToken(user._id)
    const refreshToken = generateRefreshToken(user._id)
    
    user.refreshToken = refreshToken
    await user.save()
    
    res.json({
      success: true,
      message: '登录成功',
      data: {
        user,
        accessToken,
        refreshToken
      }
    })
  } catch (error) {
    next(error)
  }
})

router.post('/refresh', async (req, res, next) => {
  try {
    const { refreshToken } = req.body
    
    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: '未提供刷新令牌'
      })
    }
    
    const decoded = verifyRefreshToken(refreshToken)
    const user = await User.findById(decoded.userId).select('+refreshToken')
    
    if (!user || user.refreshToken !== refreshToken) {
      return res.status(401).json({
        success: false,
        message: '无效的刷新令牌'
      })
    }

    const newAccessToken = generateAccessToken(user._id)
    const newRefreshToken = generateRefreshToken(user._id)
    
    user.refreshToken = newRefreshToken
    await user.save()
    
    res.json({
      success: true,
      data: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      }
    })
  } catch (error) {
    res.status(401).json({
      success: false,
      message: '刷新令牌无效或已过期'
    })
  }
})

router.post('/logout', authenticate, async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user._id, {
      refreshToken: null,
      isOnline: false,
      lastSeen: new Date()
    })
    
    res.json({
      success: true,
      message: '登出成功'
    })
  } catch (error) {
    next(error)
  }
})

export default router
