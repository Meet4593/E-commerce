import { Link } from 'react-router-dom'
import { ArrowRight, Truck, Shield, Tag } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/formatters'
import { FREE_SHIPPING_THRESHOLD } from '../../utils/constants'

export default function CartSummary({ showCheckoutButton = true, className = '' }) {
  const { totals, coupon } = useCart()

  const subtotal = totals?.subtotal || 0
  const discount = totals?.discount || 0
  const shipping = totals?.shipping || (subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 4.99)
  const tax = totals?.tax || subtotal * 0.08
  const total = subtotal - discount + shipping + tax

  const shippingRemaining = FREE_SHIPPING_THRESHOLD - subtotal

  return (
    <div className={`card p-6 space-y-4 ${className}`}>
      <h2 className="text-lg font-bold text-slate-800 dark:text-white">Order Summary</h2>

      {/* Free shipping progress */}
      {subtotal > 0 && shippingRemaining > 0 && (
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            <p className="text-xs font-medium text-primary-700 dark:text-primary-300">
              Add {formatCurrency(shippingRemaining)} more for FREE shipping!
            </p>
          </div>
          <div className="w-full bg-primary-200 dark:bg-primary-800/50 rounded-full h-1.5">
            <div
              className="bg-primary-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Line Items */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
          <span className="font-medium text-slate-800 dark:text-white">{formatCurrency(subtotal)}</span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1.5 text-success-600 dark:text-success-400">
              <Tag className="w-3.5 h-3.5" />
              <span>
                Discount {coupon?.code && `(${coupon.code})`}
              </span>
            </div>
            <span className="font-medium text-success-600 dark:text-success-400">-{formatCurrency(discount)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">Shipping</span>
          {shipping === 0 ? (
            <span className="font-medium text-success-600 dark:text-success-400">FREE</span>
          ) : (
            <span className="font-medium text-slate-800 dark:text-white">{formatCurrency(shipping)}</span>
          )}
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">Tax (est.)</span>
          <span className="font-medium text-slate-800 dark:text-white">{formatCurrency(tax)}</span>
        </div>
      </div>

      {/* Total */}
      <div className="border-t border-slate-200 dark:border-dark-700 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-slate-800 dark:text-white">Total</span>
          <span className="text-xl font-black text-primary-600 dark:text-primary-400">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {/* Checkout Button */}
      {showCheckoutButton && subtotal > 0 && (
        <Link to="/checkout" id="checkout-btn" className="btn-primary w-full justify-center">
          Proceed to Checkout <ArrowRight className="w-4 h-4" />
        </Link>
      )}

      {/* Security note */}
      <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
        <Shield className="w-3 h-3" />
        <span>Secure checkout with 256-bit SSL</span>
      </div>
    </div>
  )
}
