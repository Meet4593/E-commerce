import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DashboardPage = () => {
  const revenueData = [
    { name: 'Jan', revenue: 4000 }, { name: 'Feb', revenue: 3000 }, { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4500 }, { name: 'May', revenue: 6000 }, { name: 'Jun', revenue: 5500 },
    { name: 'Jul', revenue: 7000 }, { name: 'Aug', revenue: 8000 }, { name: 'Sep', revenue: 7500 },
    { name: 'Oct', revenue: 9000 }, { name: 'Nov', revenue: 8500 }, { name: 'Dec', revenue: 10000 },
  ];

  const orderStatusData = [
    { name: 'Delivered', value: 400, color: '#10B981' },
    { name: 'Processing', value: 300, color: '#3B82F6' },
    { name: 'Pending', value: 300, color: '#F59E0B' },
    { name: 'Cancelled', value: 200, color: '#EF4444' },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', date: '2023-10-01', total: '$120.00', status: 'Delivered' },
    { id: '#ORD-002', customer: 'Jane Smith', date: '2023-10-02', total: '$85.50', status: 'Processing' },
    { id: '#ORD-003', customer: 'Bob Johnson', date: '2023-10-02', total: '$240.00', status: 'Pending' },
  ];

  const lowStockProducts = [
    { id: 1, name: 'Wireless Headphones', stock: 5 },
    { id: 2, name: 'Bluetooth Speaker', stock: 2 },
    { id: 3, name: 'Gaming Mouse', stock: 0 },
  ];

  return (
    <div className="p-6 space-y-6 dark:bg-gray-950 min-h-screen">
      <h1 className="text-2xl font-bold dark:text-white">Admin Dashboard</h1>

      {/* StatCards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Revenue', value: '$45,231.89', change: '+20.1% from last month', color: 'text-green-500' },
          { title: 'Total Orders', value: '+2350', change: '+180.1% from last month', color: 'text-blue-500' },
          { title: 'Total Customers', value: '12,234', change: '+19% from last month', color: 'text-indigo-500' },
          { title: 'Total Products', value: '432', change: '+201 since last week', color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</h3>
            <div className="mt-2 text-3xl font-bold dark:text-white">{stat.value}</div>
            <p className={`mt-1 text-sm ${stat.color}`}>{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Revenue Overview</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <RechartsTooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
              <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row: OrderStatusChart + TopProductsTable / LowStock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Order Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {orderStatusData.map(s => (
              <div key={s.name} className="flex items-center text-sm dark:text-gray-300">
                <span className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: s.color }}></span>
                {s.name}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm dark:text-gray-300">
              <thead>
                <tr className="border-b dark:border-gray-800">
                  <th className="py-2">Order ID</th>
                  <th className="py-2">Customer</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Total</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr key={i} className="border-b dark:border-gray-800 last:border-0">
                    <td className="py-3">{order.id}</td>
                    <td className="py-3">{order.customer}</td>
                    <td className="py-3">{order.date}</td>
                    <td className="py-3 font-medium">{order.total}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border border-red-100 dark:border-red-900/50">
        <h3 className="text-lg font-semibold text-red-800 dark:text-red-400 mb-4">Low Stock Alerts</h3>
        <ul className="space-y-2">
          {lowStockProducts.map(product => (
            <li key={product.id} className="flex justify-between items-center text-red-700 dark:text-red-300">
              <span>{product.name}</span>
              <span className="font-bold">{product.stock} left</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default DashboardPage;
