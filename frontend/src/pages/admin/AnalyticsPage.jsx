import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const AnalyticsPage = () => {
  const salesByCategory = [
    { name: 'Electronics', sales: 4000 },
    { name: 'Clothing', sales: 3000 },
    { name: 'Furniture', sales: 2000 },
    { name: 'Books', sales: 2780 },
    { name: 'Beauty', sales: 1890 },
  ];

  const customerGrowth = [
    { month: 'Jan', users: 400 }, { month: 'Feb', users: 600 }, { month: 'Mar', users: 900 },
    { month: 'Apr', users: 1100 }, { month: 'May', users: 1500 }, { month: 'Jun', users: 2000 },
  ];

  return (
    <div className="p-6 space-y-6 dark:bg-gray-950 min-h-screen">
      <h1 className="text-2xl font-bold dark:text-white">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Category (Bar Chart) */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Sales by Category</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByCategory} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <RechartsTooltip cursor={{ fill: '#374151', opacity: 0.2 }} contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
                <Bar dataKey="sales" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Growth (Line Chart) */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Customer Growth</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerGrowth} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <RechartsTooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
                <Line type="monotone" dataKey="users" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Metrics */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Conversion Metrics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Visitor to Add-to-Cart</div>
              <div className="text-2xl font-bold dark:text-white">12.4%</div>
              <div className="text-sm text-green-500 mt-1">+1.2% from last week</div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Cart Abandonment Rate</div>
              <div className="text-2xl font-bold dark:text-white">68.2%</div>
              <div className="text-sm text-red-500 mt-1">+2.4% from last week</div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Overall Conversion Rate</div>
              <div className="text-2xl font-bold dark:text-white">3.8%</div>
              <div className="text-sm text-green-500 mt-1">+0.5% from last week</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
