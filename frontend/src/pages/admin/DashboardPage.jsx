import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { fetchDashboardStats, selectAdminStats, selectAdminLoading } from '../../features/adminSlice';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

const DashboardPage = () => {
  const dispatch = useDispatch();
  const stats = useSelector(selectAdminStats);
  const loading = useSelector(selectAdminLoading);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (loading || !stats) {
    return <div className="p-6 text-center dark:text-white">Loading dashboard...</div>;
  }

  const {
    summary = {},
    orderStatusDistribution = [],
    recentOrders = [],
    lowStockProducts = [],
    topProducts = [],
    monthlyRevenueChart = []
  } = stats || {};

  // Format revenue data for the chart
  const revenueData = (monthlyRevenueChart || []).map(item => {
    const date = new Date(item._id.year, item._id.month - 1);
    return {
      name: date.toLocaleString('default', { month: 'short' }),
      revenue: item.revenue
    };
  });

  // Format order status data for the pie chart
  const orderStatusData = (orderStatusDistribution || []).map((item, index) => ({
    name: item._id,
    value: item.count,
    color: COLORS[index % COLORS.length]
  }));

  return (
    <div className="p-6 space-y-6 dark:bg-gray-950 min-h-screen">
      <h1 className="text-2xl font-bold dark:text-white">Admin Dashboard</h1>

      {/* StatCards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Revenue', value: `$${(summary.totalRevenue || 0).toLocaleString(undefined, {minimumFractionDigits: 2})}`, change: `${summary.revenueGrowth >= 0 ? '+' : ''}${summary.revenueGrowth}% from last month`, color: summary.revenueGrowth >= 0 ? 'text-green-500' : 'text-red-500' },
          { title: 'Total Orders', value: summary.totalOrders, change: `${summary.ordersGrowth >= 0 ? '+' : ''}${summary.ordersGrowth}% from last month`, color: summary.ordersGrowth >= 0 ? 'text-green-500' : 'text-red-500' },
          { title: 'Total Customers', value: summary.totalCustomers, change: '', color: 'text-indigo-500' },
          { title: 'Total Products', value: summary.totalProducts, change: '', color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</h3>
            <div className="mt-2 text-3xl font-bold dark:text-white">{stat.value}</div>
            {stat.change && <p className={`mt-1 text-sm ${stat.color}`}>{stat.change}</p>}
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
                {recentOrders?.map((order, i) => (
                  <tr key={i} className="border-b dark:border-gray-800 last:border-0">
                    <td className="py-3">{order.orderNumber || order._id}</td>
                    <td className="py-3">{order.user?.name || 'Unknown'}</td>
                    <td className="py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 font-medium">${order.totalPrice?.toFixed(2)}</td>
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
      {lowStockProducts?.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border border-red-100 dark:border-red-900/50">
          <h3 className="text-lg font-semibold text-red-800 dark:text-red-400 mb-4">Low Stock Alerts</h3>
          <ul className="space-y-2">
            {lowStockProducts.map(product => (
              <li key={product._id} className="flex justify-between items-center text-red-700 dark:text-red-300">
                <span>{product.name} (SKU: {product.sku})</span>
                <span className="font-bold">{product.stock} left</span>
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
};

export default DashboardPage;
