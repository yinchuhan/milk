import jwt from 'jsonwebtoken'

const getRequiredSecret = (name) => {
  const secret = process.env[name]

  if (!secret) {
    throw new Error(`缺少必需的环境变量 ${name}`)
  }

  return secret
}

export const generateAccessToken = (userId) => {
  return jwt.sign(
    { userId },
    getRequiredSecret('JWT_SECRET'),
    { expiresIn: '15m' }
  )
}

export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId },
    getRequiredSecret('JWT_REFRESH_SECRET'),
    { expiresIn: '7d' }
  )
}

export const verifyAccessToken = (token) => {
  return jwt.verify(token, getRequiredSecret('JWT_SECRET'))
}

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, getRequiredSecret('JWT_REFRESH_SECRET'))
}
