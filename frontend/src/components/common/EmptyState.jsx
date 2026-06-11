import { ShoppingBag, Heart, Package, Search, Inbox } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const iconMap = {
  cart: ShoppingBag,
  wishlist: Heart,
  orders: Package,
  search: Search,
  default: Inbox,
}

export default function EmptyState({
  type = 'default',
  title = 'Nothing here yet',
  description = '',
  actionLabel,
  actionLink,
  onAction,
  icon: CustomIcon,
  className = '',
}) {
  const Icon = CustomIcon || iconMap[type] || iconMap.default

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}
    >
      <div className="w-20 h-20 bg-slate-100 dark:bg-dark-700 rounded-3xl flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-slate-400 dark:text-slate-500" />
      </div>

      <h3 className="text-xl font-bold text-slate-700 dark:text-white mb-2">{title}</h3>

      {description && (
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-sm">
          {description}
        </p>
      )}

      {(actionLabel && actionLink) && (
        <Link to={actionLink} className="btn-primary">
          {actionLabel}
        </Link>
      )}

      {(actionLabel && onAction) && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </motion.div>
  )
}
