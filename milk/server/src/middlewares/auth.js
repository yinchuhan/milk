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
    
    try {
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
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: '访问令牌已过期',
          code: 'TOKEN_EXPIRED'
        })
      }
      
      return res.status(401).json({
        success: false,
        message: '无效的访问令牌'
      })
    }
  } catch (error) {
    next(error)
  }
}

export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1]
      
      try {
        const decoded = verifyAccessToken(token)
        const user = await User.findById(decoded.userId)
        req.user = user
      } catch (err) {
      }
    }
    
    next()
  } catch (error) {
    next()
  }
}
