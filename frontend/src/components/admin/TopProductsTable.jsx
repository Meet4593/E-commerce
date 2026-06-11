import { TrendingUp } from 'lucide-react'
import { formatCurrency, formatNumber } from '../../utils/formatters'

const DEMO_PRODUCTS = [
  { rank: 1, name: 'iPhone 15 Pro Max', category: 'Electronics', sold: 842, revenue: 758000 },
  { rank: 2, name: 'Nike Air Max 2024', category: 'Shoes', sold: 1204, revenue: 180600 },
  { rank: 3, name: 'Samsung 4K TV 65"', category: 'Electronics', sold: 321, revenue: 384000 },
  { rank: 4, name: 'Levi\'s 501 Jeans', category: 'Clothing', sold: 2890, revenue: 202300 },
  { rank: 5, name: 'MacBook Air M3', category: 'Electronics', sold: 518, revenue: 622000 },
]

export default function TopProductsTable({ data }) {
  const products = data?.length ? data : DEMO_PRODUCTS

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Top Products</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Best performing products</p>
        </div>
        <TrendingUp className="w-5 h-5 text-primary-500" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-dark-700">
              <th className="text-left pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">#</th>
              <th className="text-left pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Product</th>
              <th className="text-right pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Sold</th>
              <th className="text-right pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-dark-700">
            {products.map((product, i) => (
              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-dark-700/50 transition-colors">
                <td className="py-3 pr-4">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    i === 0 ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400' :
                    i === 1 ? 'bg-slate-200 text-slate-600 dark:bg-dark-700 dark:text-slate-300' :
                    i === 2 ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                    'bg-slate-100 text-slate-500 dark:bg-dark-700 dark:text-slate-400'
                  }`}>
                    {i + 1}
                  </span>
                </td>
                <td className="py-3">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate max-w-[140px]">
                    {product.name}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{product.category}</p>
                </td>
                <td className="py-3 text-right text-sm font-medium text-slate-700 dark:text-slate-300">
                  {formatNumber(product.sold)}
                </td>
                <td className="py-3 text-right text-sm font-bold text-primary-600 dark:text-primary-400">
                  {formatCurrency(product.revenue)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
