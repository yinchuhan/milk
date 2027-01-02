import express from 'express'
import User from '../models/User.js'
import Post from '../models/Post.js'
import { authenticate } from '../middlewares/auth.js'
import { parsePagination } from '../utils/pagination.js'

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

    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      })
    }

    res.json({
      success: true,
      message: '资料更新成功',
      data: user
    })
  } catch (error) {
    next(error)
  }
})

router.get('/search', authenticate, async (req, res, next) => {
  try {
    const { q } = req.query

    if (typeof q !== 'string' || !q.trim()) {
      return res.status(400).json({
        success: false,
        message: '请输入搜索关键词'
      })
    }

    const { page, limit, skip } = parsePagination(req.query)
    const keyword = q.trim().replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
    const query = {
      nickname: { $regex: keyword, $options: 'i' }
    }

    const [users, count] = await Promise.all([
      User.find(query)
        .select('-password -refreshToken')
        .limit(limit)
        .skip(skip),
      User.countDocuments(query)
    ])

    res.json({
      success: true,
      data: {
        items: users,
        total: count,
        page,
        limit,
        hasMore: page * limit < count
      }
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
    
    const targetId = req.params.id
    const currentUserId = req.user._id.toString()
    const isFollowing = req.user.following.some(id => id.toString() === targetId)

    if (isFollowing) {
      await Promise.all([
        User.updateOne(
          { _id: req.user._id },
          { $pull: { following: targetId } }
        ),
        User.updateOne(
          { _id: targetId },
          { $pull: { followers: currentUserId } }
        )
      ])

      return res.json({
        success: true,
        message: '已取消关注'
      })
    }

    await Promise.all([
      User.updateOne(
        { _id: req.user._id },
        { $addToSet: { following: targetId } }
      ),
      User.updateOne(
        { _id: targetId },
        { $addToSet: { followers: currentUserId } }
      )
    ])

    return res.json({
      success: true,
      message: '关注成功'
    })
  } catch (error) {
    next(error)
  }
})

router.delete('/:id/follow', authenticate, async (req, res, next) => {
  try {
    const targetId = req.params.id
    const userToFollow = await User.findById(targetId)

    if (!userToFollow) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      })
    }

    if (targetId === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: '不能取消关注自己'
      })
    }

    await Promise.all([
      User.updateOne(
        { _id: req.user._id },
        { $pull: { following: targetId } }
      ),
      User.updateOne(
        { _id: targetId },
        { $pull: { followers: req.user._id } }
      )
    ])

    res.json({
      success: true,
      message: '已取消关注'
    })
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
