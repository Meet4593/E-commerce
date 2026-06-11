import { AlertTriangle, Package } from 'lucide-react'
import { Link } from 'react-router-dom'

const DEMO_LOW_STOCK = [
  { _id: '1', name: 'iPhone 15 Case Premium', stock: 3, threshold: 10, sku: 'SKU-001' },
  { _id: '2', name: 'Sony WH-1000XM5 Headphones', stock: 1, threshold: 5, sku: 'SKU-002' },
  { _id: '3', name: 'Macbook Pro Sleeve', stock: 5, threshold: 15, sku: 'SKU-003' },
  { _id: '4', name: 'USB-C Hub 7-in-1', stock: 2, threshold: 10, sku: 'SKU-004' },
]

export default function LowStockAlert({ data }) {
  const items = data?.length ? data : DEMO_LOW_STOCK

  if (!items.length) return null

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-warning-100 dark:bg-warning-900/30 rounded-xl flex items-center justify-center">
          <AlertTriangle className="w-4 h-4 text-warning-600 dark:text-warning-400" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Low Stock Alert</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{items.length} products need restocking</p>
        </div>
      </div>

      <div className="space-y-3">
        {items.map(item => {
          const stockPercent = Math.min((item.stock / item.threshold) * 100, 100)
          const isOutOfStock = item.stock === 0
          return (
            <div key={item._id} className="flex items-center gap-3 py-2">
              <div className="w-8 h-8 bg-slate-100 dark:bg-dark-700 rounded-lg flex items-center justify-center flex-shrink-0">
                <Package className="w-4 h-4 text-slate-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{item.name}</p>
                  <span className={`text-xs font-bold ml-2 flex-shrink-0 ${
                    isOutOfStock ? 'text-error-600 dark:text-error-400' : 'text-warning-600 dark:text-warning-400'
                  }`}>
                    {isOutOfStock ? 'Out of Stock' : `${item.stock} left`}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-dark-700 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all ${
                      isOutOfStock ? 'bg-error-500' : stockPercent < 30 ? 'bg-warning-500' : 'bg-success-500'
                    }`}
                    style={{ width: `${stockPercent}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <Link
        to="/admin/products"
        className="mt-4 block text-center text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline"
      >
        Manage Inventory →
      </Link>
    </div>
  )
}
