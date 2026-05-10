import express from 'express'
import User from '../models/User.js'
import Post from '../models/Post.js'
import { authenticate } from '../middlewares/auth.js'

const router = express.Router()

router.get('/me', authenticate, async (req, res) => {
  res.json({
    success: true,
    data: req.user
  })
})

router.put('/me', authenticate, async (req, res, next) => {
  try {
    const allowedUpdates = ['nickname', 'signature', 'gender', 'birthday', 'location', 'backgroundImage', 'avatar', 'privacy']
    const updates = {}
    
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key]
      }
    }
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    )
    
    res.json({
      success: true,
      message: '资料更新成功',
      data: user
    })
  } catch (error) {
    next(error)
  }
})

router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      })
    }
    
    res.json({
      success: true,
      data: user
    })
  } catch (error) {
    next(error)
  }
})

router.get('/search', authenticate, async (req, res, next) => {
  try {
    const { q, page = 1, limit = 20 } = req.query
    
    const query = {
      nickname: { $regex: q, $options: 'i' }
    }
    
    const users = await User.find(query)
      .select('-password -refreshToken')
      .limit(limit * 1)
      .skip((page - 1) * limit)
    
    const count = await User.countDocuments(query)
    
    res.json({
      success: true,
      data: {
        items: users,
        total: count,
        page: Number(page),
        limit: Number(limit),
        hasMore: (page * limit) < count
      }
    })
  } catch (error) {
    next(error)
  }
})

router.post('/:id/follow', authenticate, async (req, res, next) => {
  try {
    const userToFollow = await User.findById(req.params.id)
    
    if (!userToFollow) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      })
    }
    
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: '不能关注自己'
      })
    }
    
    const isFollowing = req.user.following.includes(req.params.id)
    
    if (isFollowing) {
      req.user.following = req.user.following.filter(id => id.toString() !== req.params.id)
      userToFollow.followers = userToFollow.followers.filter(id => id.toString() !== req.user._id.toString())
      
      await req.user.save()
      await userToFollow.save()
      
      return res.json({
        success: true,
        message: '已取消关注'
      })
    } else {
      req.user.following.push(req.params.id)
      userToFollow.followers.push(req.user._id)
      
      await req.user.save()
      await userToFollow.save()
      
      return res.json({
        success: true,
        message: '关注成功'
      })
    }
  } catch (error) {
    next(error)
  }
})

router.get('/:id/followers', authenticate, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate('followers', '-password -refreshToken')
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      })
    }
    
    res.json({
      success: true,
      data: user.followers
    })
  } catch (error) {
    next(error)
  }
})

router.get('/:id/following', authenticate, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate('following', '-password -refreshToken')
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      })
    }
    
    res.json({
      success: true,
      data: user.following
    })
  } catch (error) {
    next(error)
  }
})

export default router
