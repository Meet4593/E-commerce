export default function SkeletonCard({ count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-0 overflow-hidden animate-pulse">
          {/* Image */}
          <div className="bg-slate-200 dark:bg-dark-700 h-56 w-full" />

          {/* Content */}
          <div className="p-4 space-y-3">
            {/* Category */}
            <div className="h-3 bg-slate-200 dark:bg-dark-700 rounded-full w-1/3" />

            {/* Title */}
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded-full w-full" />
              <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded-full w-3/4" />
            </div>

            {/* Rating */}
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="h-3 w-3 bg-slate-200 dark:bg-dark-700 rounded-full" />
              ))}
              <div className="h-3 bg-slate-200 dark:bg-dark-700 rounded-full w-12 ml-1" />
            </div>

            {/* Price + Button */}
            <div className="flex items-center justify-between pt-1">
              <div className="h-5 bg-slate-200 dark:bg-dark-700 rounded-full w-20" />
              <div className="h-8 bg-slate-200 dark:bg-dark-700 rounded-xl w-24" />
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export function SkeletonText({ lines = 3, className = '' }) {
  return (
    <div className={`space-y-2 animate-pulse ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-slate-200 dark:bg-dark-700 rounded-full"
          style={{ width: i === lines - 1 ? '60%' : '100%' }}
        />
      ))}
    </div>
  )
}

export function SkeletonAvatar({ size = 'md' }) {
  const sizes = { sm: 'w-8 h-8', md: 'w-12 h-12', lg: 'w-16 h-16' }
  return <div className={`${sizes[size]} bg-slate-200 dark:bg-dark-700 rounded-full animate-pulse`} />
}
