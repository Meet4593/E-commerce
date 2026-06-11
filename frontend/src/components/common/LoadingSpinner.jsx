import { motion } from 'framer-motion'

export default function LoadingSpinner({
  size = 'md',
  color = 'primary',
  className = '',
  label = 'Loading...'
}) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
    xl: 'w-16 h-16 border-4',
  }

  const colors = {
    primary: 'border-primary-600 border-t-transparent',
    white: 'border-white border-t-transparent',
    gray: 'border-slate-400 border-t-transparent',
  }

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`} role="status" aria-label={label}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        className={`rounded-full border-solid ${sizes[size]} ${colors[color]}`}
      />
      {label && <span className="sr-only">{label}</span>}
    </div>
  )
}

export function InlineSpinner({ size = 'sm', color = 'white' }) {
  const sizes = { sm: 'w-4 h-4 border-2', md: 'w-5 h-5 border-2' }
  const colors = {
    white: 'border-white border-t-transparent',
    primary: 'border-primary-600 border-t-transparent',
  }

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      className={`inline-block rounded-full border-solid ${sizes[size]} ${colors[color]}`}
    />
  )
}
