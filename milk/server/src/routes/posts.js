import express from 'express'
import mongoose from 'mongoose'
import Post from '../models/Post.js'
import { authenticate } from '../middlewares/auth.js'
import { parsePagination } from '../utils/pagination.js'

const router = express.Router()

router.get('/', authenticate, async (req, res, next) => {
  try {
    const { type = 'all' } = req.query
    const { page, limit, skip } = parsePagination(req.query)

    let query = { isDeleted: false }
    
    if (type === 'following') {
      query.author = { $in: req.user.following }
    } else if (type === 'user') {
      query.author = req.user._id
    }

    const posts = await Post.find(query)
      .populate('author', '-password -refreshToken')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
    
    const count = await Post.countDocuments(query)
    
    res.json({
      success: true,
      data: {
        items: posts,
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

router.post('/', authenticate, async (req, res, next) => {
  try {
    const { content, images, videos, topics, mentions, visibility, allowComment } = req.body

    for (const field of ['images', 'videos', 'topics', 'mentions']) {
      if (req.body[field] !== undefined && !Array.isArray(req.body[field])) {
        return res.status(400).json({
          success: false,
          message: `${field}必须是数组`
        })
      }
    }

    if (typeof content !== 'string' || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '动态内容不能为空'
      })
    }

    const normalizedContent = content.trim()
    const topicMatches = normalizedContent.match(/#[\p{L}\p{N}_]+/gu) || []
    const extractedTopics = topicMatches.map(tag => tag.slice(1))

    const post = await Post.create({
      author: req.user._id,
      content: normalizedContent,
      images: images || [],
      videos: videos || [],
      topics: topics ? [...new Set([...topics, ...extractedTopics])] : extractedTopics,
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

router.get('/:id/comments', authenticate, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .select('comments isDeleted')
      .populate('comments.author', '-password -refreshToken')

    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: '动态不存在'
      })
    }

    res.json({
      success: true,
      data: post.comments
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

router.delete('/:id/like', authenticate, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: '动态不存在'
      })
    }

    await post.removeLike(req.user._id)

    res.json({
      success: true,
      message: '已取消点赞',
      data: {
        liked: false,
        likesCount: post.likes.length
      }
    })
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

    const normalizedParentComment = parentComment || null

    if (normalizedParentComment) {
      if (!mongoose.Types.ObjectId.isValid(normalizedParentComment)) {
        return res.status(400).json({
          success: false,
          message: '父评论ID无效'
        })
      }

      const parentExists = post.comments.some(
        comment => comment._id.toString() === normalizedParentComment
      )

      if (!parentExists) {
        return res.status(404).json({
          success: false,
          message: '父评论不存在'
        })
      }
    }

    const comment = {
      author: req.user._id,
      content,
      parentComment: normalizedParentComment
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
