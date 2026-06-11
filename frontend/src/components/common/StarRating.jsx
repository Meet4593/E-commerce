import { Star } from 'lucide-react'

export default function StarRating({
  rating = 0,
  maxRating = 5,
  size = 'md',
  interactive = false,
  onChange,
  showValue = false,
  count = 0,
  className = '',
}) {
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6',
  }

  const handleClick = (value) => {
    if (interactive && onChange) {
      onChange(value)
    }
  }

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxRating }).map((_, i) => {
          const value = i + 1
          const filled = rating >= value
          const halfFilled = !filled && rating >= value - 0.5

          return (
            <button
              key={i}
              type="button"
              onClick={() => handleClick(value)}
              disabled={!interactive}
              className={`relative transition-transform ${
                interactive ? 'cursor-pointer hover:scale-125' : 'cursor-default'
              }`}
              aria-label={`${value} star${value !== 1 ? 's' : ''}`}
            >
              <Star
                className={`${sizes[size]} ${
                  filled
                    ? 'fill-accent-400 text-accent-400'
                    : halfFilled
                    ? 'fill-accent-200 text-accent-400'
                    : 'fill-slate-200 text-slate-300 dark:fill-dark-700 dark:text-slate-500'
                } transition-colors`}
              />
            </button>
          )
        })}
      </div>

      {showValue && (
        <div className="flex items-center gap-1 ml-0.5">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            {rating.toFixed(1)}
          </span>
          {count > 0 && (
            <span className="text-xs text-slate-400 dark:text-slate-500">
              ({count.toLocaleString()})
            </span>
          )}
        </div>
      )}
    </div>
  )
}
