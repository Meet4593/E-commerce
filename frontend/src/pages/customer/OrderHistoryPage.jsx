import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Package, ChevronRight, Clock, CheckCircle, XCircle, Filter } from 'lucide-react';
import { fetchMyOrders, selectOrders, selectOrderLoading } from '../../features/orderSlice';

const OrderHistoryPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders) || [];
  const loading = useSelector(selectOrderLoading);

  const [filter, setFilter] = useState('All');

  useEffect(() => {
    dispatch(fetchMyOrders({ limit: 50 }));
  }, [dispatch]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Processing': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Shipped': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'Cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Delivered': return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'Processing': 
      case 'Shipped': return <Clock className="w-4 h-4 mr-1" />;
      case 'Cancelled': return <XCircle className="w-4 h-4 mr-1" />;
      default: return <Clock className="w-4 h-4 mr-1" />;
    }
  };

  const filteredOrders = filter === 'All' ? orders : orders.filter(o => o.status === filter);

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
              <option value="All" className="text-gray-900 dark:text-white">All Orders</option>
              <option value="Processing" className="text-gray-900 dark:text-white">Processing</option>
              <option value="Shipped" className="text-gray-900 dark:text-white">Shipped</option>
              <option value="Delivered" className="text-gray-900 dark:text-white">Delivered</option>
              <option value="Cancelled" className="text-gray-900 dark:text-white">Cancelled</option>
            </select>
          </div>
        </div>

        {loading && !orders.length ? (
           <div className="text-center py-16 dark:text-white">Loading orders...</div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                key={order._id} 
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
              >
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 border-b border-gray-100 dark:border-gray-700 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex flex-wrap gap-8">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Order Placed</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Total</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">${order.totalPrice?.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Order #</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{order.orderNumber || order._id}</p>
                    </div>
                  </div>
                  
                  <div>
                    <Link to={`/profile/order/${order._id}`} className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors shadow-sm">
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
                      {order.status === 'Delivered' ? 'Package was delivered' : `Estimated delivery: ${new Date(new Date(order.createdAt).getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}`}
                    </span>
                  </div>
                  
                  <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex-shrink-0 w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 relative group">
                        <img src={item.product?.images?.[0]?.url || 'https://via.placeholder.com/100'} alt={item.product?.name || 'Product'} className="w-full h-full object-cover" />
                        {/* Tooltip on hover */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-gray-900 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          {item.product?.name || 'Unknown Product'}
                        </div>
                      </div>
                    ))}
                    {order.items?.length === 1 && order.items[0]?.product && (
                       <div className="flex items-center ml-4">
                          <Link to={`/product/${order.items[0].product.slug}`} className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline">Buy it again</Link>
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
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
