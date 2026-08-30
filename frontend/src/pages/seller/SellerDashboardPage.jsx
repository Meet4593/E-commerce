import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { fetchSellerDashboardStats, selectSellerStats, selectSellerLoading } from '../../features/sellerSlice';
import { useAuth } from '../../hooks/useAuth';

const SellerDashboardPage = () => {
  const dispatch = useDispatch();
  const stats = useSelector(selectSellerStats);
  const loading = useSelector(selectSellerLoading);
  const { user } = useAuth();

  useEffect(() => {
    dispatch(fetchSellerDashboardStats());
  }, [dispatch]);

  if (loading || !stats) {
    return <div className="p-6 text-center dark:text-white">Loading Seller Dashboard...</div>;
  }

  const {
    summary = {},
    lowStockProducts = [],
    topProducts = [],
    recentOrders = [],
    monthlyRevenueChart = []
  } = stats;

  // Format revenue data for the chart
  const revenueData = (monthlyRevenueChart || []).map(item => {
    const date = new Date(item._id.year, item._id.month - 1);
    return {
      name: date.toLocaleString('default', { month: 'short' }),
      revenue: item.revenue
    };
  });

  return (
    <div className="p-6 space-y-6 dark:bg-gray-950 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Welcome back, {user?.name}!</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Here's what's happening with your store today.</p>
        </div>
      </div>

      {/* StatCards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Your Revenue', value: `$${(summary.totalRevenue || 0).toLocaleString(undefined, {minimumFractionDigits: 2})}`, change: `+${summary.revenueGrowth}% from last month`, color: 'text-emerald-500' },
          { title: 'Your Orders', value: summary.totalOrders || 0, change: `+${summary.ordersGrowth}% from last month`, color: 'text-emerald-500' },
          { title: 'Active Products', value: summary.totalProducts || 0, change: '', color: 'text-teal-500' },
          { title: 'Low Stock Warnings', value: summary.lowStockCount || 0, change: '', color: 'text-amber-500' },
        ].map((stat, i) => (
          <div key={i} className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</h3>
            <div className="mt-2 text-3xl font-bold dark:text-white">{stat.value}</div>
            {stat.change && <p className={`mt-1 text-sm ${stat.color}`}>{stat.change}</p>}
          </div>
        ))}
      </div>

      {/* Sales Chart */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Your Product Sales Overview</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSellerRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <RechartsTooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" fillOpacity={1} fill="url(#colorSellerRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row: Top Products + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Products */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Your Top Selling Products</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm dark:text-gray-300">
              <thead>
                <tr className="border-b dark:border-gray-800">
                  <th className="py-2">Product</th>
                  <th className="py-2">Price</th>
                  <th className="py-2">Total Sold</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, i) => (
                  <tr key={i} className="border-b dark:border-gray-800 last:border-0">
                    <td className="py-3 flex items-center gap-3">
                      <img
                        src={product.images?.[0]?.url || 'https://placehold.co/40x40'}
                        alt={product.name}
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                      <span className="truncate max-w-[200px] font-medium">{product.name}</span>
                    </td>
                    <td className="py-3">${product.price}</td>
                    <td className="py-3 font-semibold text-emerald-600 dark:text-emerald-400">{product.totalSold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Recent Orders for Your Products</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm dark:text-gray-300">
              <thead>
                <tr className="border-b dark:border-gray-800">
                  <th className="py-2">Order ID</th>
                  <th className="py-2">Items</th>
                  <th className="py-2">Seller Subtotal</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr key={i} className="border-b dark:border-gray-800 last:border-0">
                    <td className="py-3">{order.orderNumber || order._id}</td>
                    <td className="py-3">{order.itemsCount} items</td>
                    <td className="py-3 font-semibold">${order.totalPrice?.toFixed(2)}</td>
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
      {lowStockProducts.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border border-amber-100 dark:border-amber-900/50">
          <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-400 mb-4">Low Stock Warnings</h3>
          <ul className="space-y-2">
            {lowStockProducts.map(product => (
              <li key={product._id} className="flex justify-between items-center text-amber-700 dark:text-amber-300">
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

export default SellerDashboardPage;
