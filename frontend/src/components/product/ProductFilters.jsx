import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react'
import { getAllCategories } from '../../api/categoryApi'
import StarRating from '../common/StarRating'

const PRICE_RANGES = [
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 to $50', min: 25, max: 50 },
  { label: '$50 to $100', min: 50, max: 100 },
  { label: '$100 to $200', min: 100, max: 200 },
  { label: 'Above $200', min: 200, max: null },
]

const RATING_OPTIONS = [4, 3, 2, 1]

export default function ProductFilters({ filters, onChange, onReset }) {
  const [categories, setCategories] = useState([])
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    rating: true,
    stock: true,
  })
  const [customPrice, setCustomPrice] = useState({
    min: filters.minPrice || '',
    max: filters.maxPrice || '',
  })

  useEffect(() => {
    getAllCategories()
      .then(res => setCategories(res.data?.categories || res.data || []))
      .catch(() => {})
  }, [])

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const handleCategoryChange = (slug) => {
    onChange({ category: filters.category === slug ? '' : slug })
  }

  const handlePriceRange = (range) => {
    onChange({ minPrice: range.min, maxPrice: range.max || 100000 })
  }

  const handleCustomPrice = () => {
    onChange({
      minPrice: customPrice.min ? Number(customPrice.min) : 0,
      maxPrice: customPrice.max ? Number(customPrice.max) : 100000,
    })
  }

  const handleRating = (rating) => {
    onChange({ rating: filters.rating === rating ? 0 : rating })
  }

  const handleInStock = () => {
    onChange({ inStock: !filters.inStock })
  }

  // Active filter chips
  const activeFilters = []
  if (filters.category) activeFilters.push({ key: 'category', label: `Category: ${filters.category}` })
  if (filters.minPrice > 0 || filters.maxPrice < 100000) activeFilters.push({ key: 'price', label: `Price: $${filters.minPrice} - $${filters.maxPrice < 100000 ? filters.maxPrice : '∞'}` })
  if (filters.rating > 0) activeFilters.push({ key: 'rating', label: `${filters.rating}+ Stars` })
  if (filters.inStock) activeFilters.push({ key: 'inStock', label: 'In Stock Only' })

  const removeFilter = (key) => {
    const resets = {
      category: { category: '' },
      price: { minPrice: 0, maxPrice: 100000 },
      rating: { rating: 0 },
      inStock: { inStock: false },
    }
    onChange(resets[key])
  }

  const SectionHeader = ({ title, section }) => (
    <button
      onClick={() => toggleSection(section)}
      className="flex items-center justify-between w-full text-left py-2"
    >
      <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</h3>
      {expandedSections[section] ? (
        <ChevronUp className="w-4 h-4 text-slate-400" />
      ) : (
        <ChevronDown className="w-4 h-4 text-slate-400" />
      )}
    </button>
  )

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          <h2 className="font-semibold text-slate-800 dark:text-white text-sm">Filters</h2>
        </div>
        {activeFilters.length > 0 && (
          <button
            onClick={onReset}
            className="text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-slate-200 dark:border-dark-700">
          {activeFilters.map(f => (
            <span
              key={f.key}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-medium rounded-full"
            >
              {f.label}
              <button onClick={() => removeFilter(f.key)} className="hover:text-primary-900">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="space-y-5">
        {/* Categories */}
        {categories.length > 0 && (
          <div className="border-b border-slate-200 dark:border-dark-700 pb-4">
            <SectionHeader title="Categories" section="categories" />
            <AnimatePresence>
              {expandedSections.categories && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-1 mt-2">
                    {categories.map(cat => (
                      <label key={cat._id || cat.slug} className="flex items-center gap-2.5 cursor-pointer group py-1">
                        <input
                          type="checkbox"
                          checked={filters.category === cat.slug}
                          onChange={() => handleCategoryChange(cat.slug)}
                          className="w-4 h-4 rounded border-slate-300 dark:border-slate-500 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                          {cat.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Price Range */}
        <div className="border-b border-slate-200 dark:border-dark-700 pb-4">
          <SectionHeader title="Price Range" section="price" />
          <AnimatePresence>
            {expandedSections.price && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-1 mt-2">
                  {PRICE_RANGES.map(range => (
                    <label key={range.label} className="flex items-center gap-2.5 cursor-pointer group py-1">
                      <input
                        type="radio"
                        name="price-range"
                        checked={filters.minPrice === range.min && (range.max ? filters.maxPrice === range.max : filters.maxPrice >= 100000)}
                        onChange={() => handlePriceRange(range)}
                        className="w-4 h-4 border-slate-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>

                {/* Custom Price Input */}
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Custom range:</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={customPrice.min}
                      onChange={(e) => setCustomPrice(p => ({ ...p, min: e.target.value }))}
                      className="w-full px-2.5 py-1.5 text-xs input-field"
                    />
                    <span className="text-slate-400 text-xs">–</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={customPrice.max}
                      onChange={(e) => setCustomPrice(p => ({ ...p, max: e.target.value }))}
                      className="w-full px-2.5 py-1.5 text-xs input-field"
                    />
                  </div>
                  <button
                    onClick={handleCustomPrice}
                    className="w-full btn-outline btn-sm text-xs"
                  >
                    Apply
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Rating Filter */}
        <div className="border-b border-slate-200 dark:border-dark-700 pb-4">
          <SectionHeader title="Customer Rating" section="rating" />
          <AnimatePresence>
            {expandedSections.rating && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-1 mt-2">
                  {RATING_OPTIONS.map(rating => (
                    <label key={rating} className="flex items-center gap-2.5 cursor-pointer group py-1">
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.rating === rating}
                        onChange={() => handleRating(rating)}
                        className="w-4 h-4 border-slate-300 text-primary-600 focus:ring-primary-500"
                      />
                      <StarRating rating={rating} size="sm" />
                      <span className="text-xs text-slate-500 dark:text-slate-400">& Up</span>
                    </label>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* In Stock */}
        <div>
          <SectionHeader title="Availability" section="stock" />
          <AnimatePresence>
            {expandedSections.stock && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <label className="flex items-center gap-2.5 cursor-pointer group py-1 mt-2">
                  <input
                    type="checkbox"
                    checked={filters.inStock || false}
                    onChange={handleInStock}
                    className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">
                    In Stock Only
                  </span>
                </label>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
