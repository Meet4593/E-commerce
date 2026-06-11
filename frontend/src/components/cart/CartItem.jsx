import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/formatters'
import { InlineSpinner } from '../common/LoadingSpinner'
import { useState } from 'react'

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart()
  const [updating, setUpdating] = useState(false)
  const [removing, setRemoving] = useState(false)

  const product = item.product || item
  const itemId = item._id
  const quantity = item.quantity
  const price = item.price || product.price
  const imageUrl = product.images?.[0]?.url || `https://placehold.co/80x80/6366f1/white?text=P`

  const handleQuantityChange = async (newQty) => {
    if (newQty < 1 || newQty > 10) return
    setUpdating(true)
    try {
      await updateQty(itemId, newQty)
    } finally {
      setUpdating(false)
    }
  }

  const handleRemove = async () => {
    setRemoving(true)
    try {
      await removeItem(itemId)
    } finally {
      setRemoving(false)
    }
  }

  return (
    <div className="flex items-start gap-4 py-5 border-b border-slate-200 dark:border-dark-700 last:border-0">
      {/* Image */}
      <Link to={`/products/${product.slug}`} className="flex-shrink-0">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-20 h-20 rounded-xl object-cover bg-slate-100 dark:bg-dark-700"
        />
      </Link>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <Link
          to={`/products/${product.slug}`}
          className="text-sm font-semibold text-slate-800 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-2"
        >
          {product.name}
        </Link>

        {item.variant && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {Object.entries(item.variant).map(([k, v]) => `${k}: ${v}`).join(' | ')}
          </p>
        )}

        <div className="flex items-center justify-between mt-3 gap-3 flex-wrap">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={updating || quantity <= 1}
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-dark-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-dark-700 disabled:opacity-40 transition-all"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>

            <span className="w-8 text-center text-sm font-semibold text-slate-800 dark:text-white">
              {updating ? <InlineSpinner size="sm" color="primary" /> : quantity}
            </span>

            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={updating || quantity >= 10}
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-dark-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-dark-700 disabled:opacity-40 transition-all"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-base font-bold text-slate-900 dark:text-white">
              {formatCurrency(price * quantity)}
            </p>
            {quantity > 1 && (
              <p className="text-xs text-slate-400">{formatCurrency(price)} each</p>
            )}
          </div>
        </div>
      </div>

      {/* Remove */}
      <button
        onClick={handleRemove}
        disabled={removing}
        className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all flex-shrink-0"
        aria-label="Remove item"
      >
        {removing ? <InlineSpinner size="sm" color="primary" /> : <Trash2 className="w-4 h-4" />}
      </button>
    </div>
  )
}
