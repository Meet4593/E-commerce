import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { formatCurrency, formatNumber } from '../../utils/formatters'

export default function StatCard({ title, value, change, changeLabel, icon: Icon, color = 'primary', format = 'number', index = 0 }) {
  const colors = {
    primary: {
      bg: 'bg-primary-50 dark:bg-primary-900/20',
      icon: 'text-primary-600 dark:text-primary-400',
      value: 'text-primary-600 dark:text-primary-400',
    },
    success: {
      bg: 'bg-success-50 dark:bg-success-900/20',
      icon: 'text-success-600 dark:text-success-400',
      value: 'text-success-600 dark:text-success-400',
    },
    warning: {
      bg: 'bg-warning-50 dark:bg-warning-900/20',
      icon: 'text-warning-600 dark:text-warning-400',
      value: 'text-warning-600 dark:text-warning-400',
    },
    error: {
      bg: 'bg-error-50 dark:bg-error-900/20',
      icon: 'text-error-600 dark:text-error-400',
      value: 'text-error-600 dark:text-error-400',
    },
    secondary: {
      bg: 'bg-secondary-50 dark:bg-secondary-900/20',
      icon: 'text-secondary-600 dark:text-secondary-400',
      value: 'text-secondary-600 dark:text-secondary-400',
    },
  }

  const palette = colors[color] || colors.primary
  const isPositive = change > 0
  const isNeutral = change === 0

  const formattedValue = format === 'currency'
    ? formatCurrency(value)
    : formatNumber(value)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card p-6 hover:shadow-card-hover transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
          <motion.p
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className={`text-2xl font-black ${palette.value}`}
          >
            {formattedValue}
          </motion.p>
          {change !== undefined && (
            <div className="flex items-center gap-1.5 mt-2">
              {isNeutral ? (
                <Minus className="w-3.5 h-3.5 text-slate-400" />
              ) : isPositive ? (
                <TrendingUp className="w-3.5 h-3.5 text-success-500" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-error-500" />
              )}
              <span className={`text-xs font-semibold ${
                isNeutral ? 'text-slate-400' : isPositive ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'
              }`}>
                {isPositive ? '+' : ''}{change}%
              </span>
              {changeLabel && (
                <span className="text-xs text-slate-400 dark:text-slate-500">{changeLabel}</span>
              )}
            </div>
          )}
        </div>

        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${palette.bg} flex-shrink-0`}>
          <Icon className={`w-6 h-6 ${palette.icon}`} />
        </div>
      </div>
    </motion.div>
  )
}
