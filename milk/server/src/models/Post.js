import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    maxlength: [500, '评论最多500个字符']
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
    default: null
  }
}, { timestamps: true })

const postSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    maxlength: [2000, '动态内容最多2000个字符']
  },
  images: [{
    type: String
  }],
  videos: [{
    type: String
  }],
  topics: [{
    type: String,
    trim: true
  }],
  mentions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [commentSchema],
  shares: {
    type: Number,
    default: 0
  },
  visibility: {
    type: Number,
    enum: [0, 1, 2],
    default: 0
  },
  allowComment: {
    type: Boolean,
    default: true
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

postSchema.index({ author: 1, createdAt: -1 })
postSchema.index({ topics: 1 })
postSchema.index({ likes: -1 })
postSchema.index({ createdAt: -1 })

postSchema.methods.addLike = async function(userId) {
  if (!this.likes.includes(userId)) {
    this.likes.push(userId)
    await this.save()
    
    const User = mongoose.model('User')
    const author = await User.findById(this.author)
    if (author) {
      await author.addExperience(2)
    }
  }
  return this
}

postSchema.methods.removeLike = async function(userId) {
  this.likes = this.likes.filter(id => id.toString() !== userId.toString())
  await this.save()
  return this
}

export default mongoose.model('Post', postSchema)
