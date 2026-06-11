import { formatCurrency } from '../../utils/formatters'

export default function OrderSummary({ items = [], totals = {} }) {
  const subtotal = totals.subtotal || items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  const discount = totals.discount || 0
  const shipping = totals.shipping || 0
  const tax = totals.tax || subtotal * 0.08
  const total = subtotal - discount + shipping + tax

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-slate-800 dark:text-white">Items ({items.length})</h3>

      {/* Items List */}
      <div className="space-y-3 max-h-60 overflow-y-auto scrollbar-hide">
        {items.map((item, i) => {
          const product = item.product || item
          const imageUrl = product.images?.[0]?.url || 'https://placehold.co/56x56'
          return (
            <div key={i} className="flex items-center gap-3">
              <div className="relative flex-shrink-0">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="w-14 h-14 rounded-xl object-cover bg-slate-100 dark:bg-dark-700"
                />
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary-600 text-white text-2xs font-bold rounded-full flex items-center justify-center">
                  {item.quantity}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                  {product.name}
                </p>
                {item.variant && (
                  <p className="text-xs text-slate-400">
                    {Object.entries(item.variant).map(([k, v]) => `${k}: ${v}`).join(' | ')}
                  </p>
                )}
              </div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white flex-shrink-0">
                {formatCurrency((item.price || product.price) * item.quantity)}
              </p>
            </div>
          )
        })}
      </div>

      {/* Totals */}
      <div className="border-t border-slate-200 dark:border-dark-700 pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
          <span className="text-slate-800 dark:text-white">{formatCurrency(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-success-600">Discount</span>
            <span className="text-success-600">-{formatCurrency(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">Shipping</span>
          <span className="text-slate-800 dark:text-white">{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">Tax</span>
          <span className="text-slate-800 dark:text-white">{formatCurrency(tax)}</span>
        </div>
        <div className="flex justify-between font-bold text-base border-t border-slate-200 dark:border-dark-700 pt-2">
          <span className="text-slate-800 dark:text-white">Total</span>
          <span className="text-primary-600 dark:text-primary-400">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  )
}
