import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, ChevronRight, Clock, CheckCircle, XCircle, Filter } from 'lucide-react';

const MOCK_ORDERS = [
  {
    id: 'ORD-84729103',
    date: '2023-10-25',
    total: 375.84,
    status: 'Delivered',
    items: [
      { name: 'Sony WH-1000XM5 Wireless Headphones', image: 'https://picsum.photos/seed/1/100/100' }
    ]
  },
  {
    id: 'ORD-73619283',
    date: '2023-10-10',
    total: 129.50,
    status: 'Processing',
    items: [
      { name: 'Logitech MX Master 3S', image: 'https://picsum.photos/seed/2/100/100' },
      { name: 'Mousepad', image: 'https://picsum.photos/seed/3/100/100' }
    ]
  },
  {
    id: 'ORD-55291038',
    date: '2023-09-05',
    total: 899.00,
    status: 'Cancelled',
    items: [
      { name: 'Apple iPad Air', image: 'https://picsum.photos/seed/4/100/100' }
    ]
  }
];

const OrderHistoryPage = () => {
  const [filter, setFilter] = useState('All');

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Processing': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Shipped': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Delivered': return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'Processing': return <Clock className="w-4 h-4 mr-1" />;
      case 'Cancelled': return <XCircle className="w-4 h-4 mr-1" />;
      default: return null;
    }
  };

  const filteredOrders = filter === 'All' ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Order History</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Track, return, or buy items again</p>
          </div>
          
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <Filter className="w-4 h-4 text-gray-500 ml-2" />
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="bg-transparent border-none text-sm font-medium text-gray-700 dark:text-gray-300 focus:ring-0 cursor-pointer outline-none"
            >
              <option value="All">All Orders</option>
              <option value="Processing">Processing</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="space-y-6">
          {filteredOrders.map((order, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
              key={order.id} 
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 border-b border-gray-100 dark:border-gray-700 flex flex-wrap justify-between items-center gap-4">
                <div className="flex flex-wrap gap-8">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Order Placed</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{order.date}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Total</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">${order.total.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Order #</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{order.id}</p>
                  </div>
                </div>
                
                <div>
                  <Link to={`/profile/order/${order.id}`} className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors shadow-sm">
                    View Details
                  </Link>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-6 flex items-center">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)} {order.status}
                  </span>
                  <span className="text-sm text-gray-500 ml-4">
                    {order.status === 'Delivered' ? 'Package was delivered on Oct 28, 2023' : 'Estimated delivery: Nov 2, 2023'}
                  </span>
                </div>
                
                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex-shrink-0 w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 relative group">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      {/* Tooltip on hover */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-gray-900 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        {item.name}
                      </div>
                    </div>
                  ))}
                  {order.items.length === 1 && (
                     <div className="flex items-center ml-4">
                        <Link to={`/product/1`} className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline">Buy it again</Link>
                     </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          
          {filteredOrders.length === 0 && (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
              <Package className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">No orders found</h3>
              <p className="text-gray-500 mt-2">You don't have any orders with this status.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderHistoryPage;
