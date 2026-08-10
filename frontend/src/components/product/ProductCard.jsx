import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { useWishlist } from '../../hooks/useWishlist'
import { useAuth } from '../../hooks/useAuth'
import { formatCurrency, getDiscountPercentage } from '../../utils/formatters'
import StarRating from '../common/StarRating'
import Badge from '../common/Badge'
import { InlineSpinner } from '../common/LoadingSpinner'
import toast from 'react-hot-toast'

export default function ProductCard({ product, className = '' }) {
  const { addItem, isInCart } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()
  const { isAuthenticated } = useAuth()
  const [addingToCart, setAddingToCart] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  if (!product) return null

  const {
    _id,
    name,
    slug,
    price,
    comparePrice,
    images,
    rating,
    reviewCount,
    category,
    stock,
    isFeatured,
    isNew,
  } = product

  const mainImage = images?.[0]?.url || `https://placehold.co/400x400/6366f1/white?text=${encodeURIComponent(name?.slice(0, 10) || 'Product')}`
  const discount = getDiscountPercentage(comparePrice, price)
  const inCart = isInCart(_id)
  const inWishlist = isInWishlist(_id)
  const outOfStock = stock === 0

  const handleAddToCart = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) {
      toast.error('Please login to add to cart')
      return
    }
    if (outOfStock) return
    setAddingToCart(true)
    try {
      await addItem(_id, 1)
      toast.success(`${name} added to cart!`)
    } catch (err) {
      toast.error('Failed to add to cart')
    } finally {
      setAddingToCart(false)
    }
  }

  const handleWishlistToggle = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) {
      toast.error('Please login to add to wishlist')
      return
    }
    if (inWishlist) {
      await removeFromWishlist(_id)
      toast.success('Removed from wishlist')
    } else {
      await addToWishlist(_id)
      toast.success('Added to wishlist!')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`group card card-hover overflow-hidden ${className}`}
    >
      <Link to={`/products/${slug}`} className="block">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-slate-100 dark:bg-dark-700" style={{ aspectRatio: '4/3' }}>
          {/* Skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-slate-200 dark:bg-dark-700 animate-pulse" />
          )}

          <img
            src={mainImage}
            alt={name}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              setImageLoaded(true);
              e.target.src = `https://placehold.co/400x400/6366f1/white?text=${encodeURIComponent(name?.slice(0, 10) || 'Product')}`;
            }}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {discount > 0 && (
              <Badge variant="sale" size="xs">-{discount}%</Badge>
            )}
            {isFeatured && !discount && (
              <Badge variant="new" size="xs">Featured</Badge>
            )}
            {outOfStock && (
              <Badge variant="default" size="xs">Out of Stock</Badge>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
            {/* Wishlist */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlistToggle}
              className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-all ${
                inWishlist
                  ? 'bg-rose-500 text-white'
                  : 'bg-white dark:bg-dark-700 text-slate-600 dark:text-slate-300 hover:bg-rose-500 hover:text-white'
              }`}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
            </motion.button>

            {/* Quick View */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={(e) => { e.preventDefault(); }}
              className="w-8 h-8 rounded-full bg-white dark:bg-dark-700 text-slate-600 dark:text-slate-300 hover:bg-primary-600 hover:text-white flex items-center justify-center shadow-md transition-all"
              aria-label="Quick view"
            >
              <Eye className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Add to Cart Overlay on hover */}
          {!outOfStock && (
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className={`w-full py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                  inCart
                    ? 'bg-success-600 text-white'
                    : 'bg-primary-600 hover:bg-primary-700 text-white'
                }`}
              >
                {addingToCart ? (
                  <InlineSpinner size="sm" color="white" />
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    {inCart ? 'In Cart' : 'Add to Cart'}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {category && (
            <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mb-1 uppercase tracking-wide">
              {category?.name || category}
            </p>
          )}

          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {name}
          </h3>

          {/* Rating */}
          <div className="mb-3">
            <StarRating
              rating={rating || 0}
              size="sm"
              showValue={true}
              count={reviewCount || 0}
            />
          </div>

          {/* Price + Cart Button */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {formatCurrency(price)}
              </span>
              {comparePrice > price && (
                <span className="ml-1.5 text-xs text-slate-400 line-through">
                  {formatCurrency(comparePrice)}
                </span>
              )}
            </div>

            {/* Mobile Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={addingToCart || outOfStock}
              className={`sm:hidden btn-primary btn-sm py-1.5 px-3 text-xs ${outOfStock ? 'opacity-50' : ''}`}
            >
              {addingToCart ? <InlineSpinner size="sm" /> : <ShoppingCart className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
