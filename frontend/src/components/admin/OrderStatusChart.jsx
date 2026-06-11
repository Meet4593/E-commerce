import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { formatNumber } from '../../utils/formatters'

const DEMO_DATA = [
  { name: 'Delivered', value: 1842, color: '#22c55e' },
  { name: 'Processing', value: 347, color: '#6366f1' },
  { name: 'Shipped', value: 521, color: '#818cf8' },
  { name: 'Pending', value: 189, color: '#f59e0b' },
  { name: 'Cancelled', value: 94, color: '#ef4444' },
]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-xl p-3 shadow-xl">
        <p className="font-semibold text-slate-800 dark:text-white">{payload[0].name}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {formatNumber(payload[0].value)} orders
        </p>
        <p className="text-sm font-bold" style={{ color: payload[0].payload.color }}>
          {payload[0].payload.percent ? `${(payload[0].payload.percent * 100).toFixed(1)}%` : ''}
        </p>
      </div>
    )
  }
  return null
}

export default function OrderStatusChart({ data }) {
  const chartData = data?.length ? data : DEMO_DATA
  const total = chartData.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="card p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Order Status</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{formatNumber(total)} total orders</p>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        {chartData.map(item => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-slate-600 dark:text-slate-300 truncate">{item.name}</span>
            <span className="text-xs font-semibold text-slate-800 dark:text-white ml-auto">
              {formatNumber(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
