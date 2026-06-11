import { Search, X } from 'lucide-react'

export default function SearchInput({
  value,
  onChange,
  onClear,
  onSubmit,
  placeholder = 'Search...',
  className = '',
  id,
  autoFocus = false,
  size = 'md',
}) {
  const sizes = {
    sm: 'py-1.5 text-sm pl-8 pr-8',
    md: 'py-2.5 text-sm pl-10 pr-10',
    lg: 'py-3 text-base pl-12 pr-12',
  }

  const iconSizes = {
    sm: 'w-3.5 h-3.5 left-2',
    md: 'w-4 h-4 left-3',
    lg: 'w-5 h-5 left-3.5',
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onSubmit) {
      onSubmit(e)
    }
    if (e.key === 'Escape' && onClear) {
      onClear()
    }
  }

  return (
    <div className={`relative ${className}`}>
      <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none ${iconSizes[size]}`} />
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={`
          w-full input-field ${sizes[size]}
          bg-slate-100 dark:bg-dark-700
          border-transparent focus:border-primary-400 dark:focus:border-primary-500
          focus:bg-white dark:focus:bg-dark-700
        `}
        aria-label={placeholder}
      />
      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-dark-700 transition-all"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
