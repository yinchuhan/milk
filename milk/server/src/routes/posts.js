import express from 'express'
import Post from '../models/Post.js'
import { authenticate } from '../middlewares/auth.js'

const router = express.Router()

router.get('/', authenticate, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, type = 'all' } = req.query
    
    let query = { isDeleted: false }
    
    if (type === 'following') {
      query.author = { $in: req.user.following }
    } else if (type === 'user') {
      query.author = req.user._id
    }
    
    const posts = await Post.find(query)
      .populate('author', '-password -refreshToken')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
    
    const count = await Post.countDocuments(query)
    
    res.json({
      success: true,
      data: {
        items: posts,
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

router.post('/', authenticate, async (req, res, next) => {
  try {
    const { content, images, videos, topics, mentions, visibility, allowComment } = req.body
    
    if (!content || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '动态内容不能为空'
      })
    }
    
    const topicMatches = content.match(/#\w+/g) || []
    
    const post = await Post.create({
      author: req.user._id,
      content,
      images: images || [],
      videos: videos || [],
      topics: topics ? [...new Set([...topics, ...topicMatches])] : topicMatches,
      mentions: mentions || [],
      visibility: visibility || 0,
      allowComment: allowComment !== false
    })
    
    await post.populate('author', '-password -refreshToken')
    
    await req.user.addExperience(10)
    
    res.status(201).json({
      success: true,
      message: '发布成功',
      data: post
    })
  } catch (error) {
    next(error)
  }
})

router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', '-password -refreshToken')
    
    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: '动态不存在'
      })
    }
    
    res.json({
      success: true,
      data: post
    })
  } catch (error) {
    next(error)
  }
})

router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
    
    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: '动态不存在'
      })
    }
    
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '没有权限修改此动态'
      })
    }
    
    const allowedUpdates = ['content', 'images', 'videos', 'topics', 'visibility', 'allowComment']
    const updates = {}
    
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key]
      }
    }
    
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate('author', '-password -refreshToken')
    
    res.json({
      success: true,
      message: '更新成功',
      data: updatedPost
    })
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
    
    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: '动态不存在'
      })
    }
    
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '没有权限删除此动态'
      })
    }
    
    post.isDeleted = true
    await post.save()
    
    res.json({
      success: true,
      message: '删除成功'
    })
  } catch (error) {
    next(error)
  }
})

router.post('/:id/like', authenticate, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
    
    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: '动态不存在'
      })
    }
    
    const isLiked = post.likes.includes(req.user._id)
    
    if (isLiked) {
      await post.removeLike(req.user._id)
      res.json({
        success: true,
        message: '已取消点赞',
        data: { liked: false, likesCount: post.likes.length }
      })
    } else {
      await post.addLike(req.user._id)
      res.json({
        success: true,
        message: '点赞成功',
        data: { liked: true, likesCount: post.likes.length }
      })
    }
  } catch (error) {
    next(error)
  }
})

router.post('/:id/comments', authenticate, async (req, res, next) => {
  try {
    const { content, parentComment } = req.body
    
    if (!content || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '评论内容不能为空'
      })
    }
    
    const post = await Post.findById(req.params.id)
    
    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: '动态不存在'
      })
    }
    
    if (!post.allowComment) {
      return res.status(403).json({
        success: false,
        message: '此动态不允许评论'
      })
    }
    
    const comment = {
      author: req.user._id,
      content,
      parentComment: parentComment || null
    }
    
    post.comments.push(comment)
    await post.save()
    
    await req.user.addExperience(3)
    
    await post.populate('comments.author', '-password -refreshToken')
    
    const newComment = post.comments[post.comments.length - 1]
    
    res.status(201).json({
      success: true,
      message: '评论成功',
      data: newComment
    })
  } catch (error) {
    next(error)
  }
})

export default router
