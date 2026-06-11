import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import { formatCurrency, formatDate, formatOrderStatus } from '../../utils/formatters'
import Badge from '../common/Badge'

const DEMO_ORDERS = [
  { _id: 'ORD-001', customer: { name: 'Alice Johnson', email: 'alice@example.com' }, createdAt: new Date(), total: 249.99, status: 'delivered', items: 3 },
  { _id: 'ORD-002', customer: { name: 'Bob Smith', email: 'bob@example.com' }, createdAt: new Date(Date.now() - 86400000), total: 89.50, status: 'processing', items: 1 },
  { _id: 'ORD-003', customer: { name: 'Carol White', email: 'carol@example.com' }, createdAt: new Date(Date.now() - 172800000), total: 1299.00, status: 'shipped', items: 2 },
  { _id: 'ORD-004', customer: { name: 'David Lee', email: 'david@example.com' }, createdAt: new Date(Date.now() - 259200000), total: 34.99, status: 'pending', items: 1 },
  { _id: 'ORD-005', customer: { name: 'Eva Martinez', email: 'eva@example.com' }, createdAt: new Date(Date.now() - 345600000), total: 599.95, status: 'delivered', items: 4 },
]

const STATUS_BADGE_MAP = {
  delivered: 'success',
  processing: 'info',
  shipped: 'primary',
  pending: 'warning',
  cancelled: 'error',
}

export default function RecentOrdersTable({ data }) {
  const orders = data?.length ? data : DEMO_ORDERS

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Orders</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Latest customer orders</p>
        </div>
        <Link
          to="/admin/orders"
          className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-dark-700">
              {['Order ID', 'Customer', 'Date', 'Items', 'Amount', 'Status', ''].map(h => (
                <th key={h} className={`pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide ${h ? 'text-left' : ''}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-dark-700">
            {orders.map(order => {
              const status = formatOrderStatus(order.status)
              return (
                <tr key={order._id} className="hover:bg-slate-50 dark:hover:bg-dark-700/50 transition-colors">
                  <td className="py-3 text-sm font-mono font-medium text-primary-600 dark:text-primary-400">
                    #{order._id?.slice(-6) || order._id}
                  </td>
                  <td className="py-3">
                    <p className="text-sm font-medium text-slate-800 dark:text-white">{order.customer?.name || order.user?.name}</p>
                    <p className="text-xs text-slate-400">{order.customer?.email || order.user?.email}</p>
                  </td>
                  <td className="py-3 text-sm text-slate-600 dark:text-slate-300">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="py-3 text-sm text-slate-600 dark:text-slate-300 text-center">
                    {order.items?.length || order.orderItems?.length || '-'}
                  </td>
                  <td className="py-3 text-sm font-bold text-slate-800 dark:text-white">
                    {formatCurrency(order.total || order.totalAmount)}
                  </td>
                  <td className="py-3">
                    <Badge variant={STATUS_BADGE_MAP[order.status] || 'default'} dot>
                      {status.label}
                    </Badge>
                  </td>
                  <td className="py-3">
                    <Link
                      to={`/admin/orders?id=${order._id}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all inline-flex"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
