import { ChevronDown } from 'lucide-react'
import { SORT_OPTIONS } from '../../utils/constants'

export default function SortDropdown({ value, onChange, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <select
        id="sort-dropdown"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full sm:w-auto px-4 py-2 pr-10 bg-white dark:bg-dark-700 border border-slate-300 dark:border-dark-700 rounded-xl text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 cursor-pointer transition-all"
        aria-label="Sort products"
      >
        {SORT_OPTIONS.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
    </div>
  )
}
