// Application-wide constants

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
]

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
}

export const ORDER_STATUS_COLORS = {
  pending: 'warning',
  processing: 'info',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'error',
  refunded: 'secondary',
}

export const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: 'CreditCard' },
  { id: 'cod', label: 'Cash on Delivery', icon: 'Banknote' },
]

export const FREE_SHIPPING_THRESHOLD = 50

export const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Australia', 'Germany',
  'France', 'India', 'Japan', 'Singapore', 'UAE', 'Other',
]

export const PAGINATION_LIMITS = [12, 24, 48]

export const DEFAULT_AVATAR = '/images/default-avatar.png'

export const MAX_CART_QUANTITY = 10

export const APP_NAME = 'ShopNest'

export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
}

export const PRODUCT_TABS = [
  { id: 'description', label: 'Description' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'shipping', label: 'Shipping & Returns' },
]
