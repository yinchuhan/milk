import { UserSummary } from '../../types/user'

interface AvatarProps {
  user?: UserSummary | null
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showOnline?: boolean
  className?: string
}

const sizeMap = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-20 h-20',
  xl: 'w-28 h-28'
}

export default function Avatar({ user, size = 'md', showOnline = false, className = '' }: AvatarProps) {
  const sizeClass = sizeMap[size]
  const showIndicator = showOnline && user?.isOnline

  return (
    <div className={`relative inline-block ${className}`}>
      <img
        src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.nickname || 'default'}`}
        alt={user?.nickname || 'User avatar'}
        className={`${sizeClass} rounded-full object-cover border-2 border-milk-border`}
      />
      {showIndicator && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-milk-green border-2 border-white rounded-full" />
      )}
    </div>
  )
}
