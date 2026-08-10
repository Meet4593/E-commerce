import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, MapPin, CreditCard, Package, CheckCircle, Clock } from 'lucide-react';
import { fetchOrder, cancelOrder, selectOrder, selectOrderLoading } from '../../features/orderSlice';
import toast from 'react-hot-toast';

const OrderDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const order = useSelector(selectOrder);
  const loading = useSelector(selectOrderLoading);

  useEffect(() => {
    if (id) {
      dispatch(fetchOrder(id));
    }
  }, [id, dispatch]);

  const handleCancelOrder = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await dispatch(cancelOrder(id)).unwrap();
        toast.success('Order cancelled successfully');
      } catch (error) {
        toast.error(error || 'Failed to cancel order');
      }
    }
  };

  if (loading || !order) {
    return <div className="min-h-screen py-12 flex justify-center items-center dark:text-white">Loading order details...</div>;
  }

  // Generate a basic timeline based on order status and timestamps
  const timeline = [
    { status: 'Order Placed', date: new Date(order.createdAt).toLocaleString(), completed: true },
    { status: 'Processing', date: order.updatedAt ? new Date(order.updatedAt).toLocaleString() : '', completed: ['Processing', 'Shipped', 'Delivered'].includes(order.status) },
    { status: 'Shipped', date: '', completed: ['Shipped', 'Delivered'].includes(order.status) },
    { status: 'Delivered', date: order.deliveredAt ? new Date(order.deliveredAt).toLocaleString() : '', completed: order.status === 'Delivered' }
  ];

  if (order.status === 'Cancelled') {
    timeline.push({ status: 'Cancelled', date: new Date(order.updatedAt).toLocaleString(), completed: true, isError: true });
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center">
            <Link to="/profile/orders" className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 mr-4 transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Order Details</h1>
              <p className="text-sm text-gray-500 mt-1">Order #{order.orderNumber || order._id} • {new Date(order.createdAt).toLocaleString()}</p>
            </div>
          </div>
          <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold ${
            order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
            order.status === 'Cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
            order.status === 'Processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
          }`}>
            {order.status === 'Cancelled' ? <XCircle className="w-4 h-4 mr-2" /> : <CheckCircle className="w-4 h-4 mr-2" />} 
            {order.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content (Items & Timeline) */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Tracking Timeline */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Tracking</h2>
              <div className="relative">
                {timeline.map((step, idx) => {
                   if (step.status === 'Cancelled' && order.status !== 'Cancelled') return null;
                   return (
                    <div key={idx} className="flex mb-8 last:mb-0 relative">
                      {/* Line connector */}
                      {idx < timeline.length - 1 && (
                        <div className={`absolute left-[11px] top-6 bottom-[-24px] w-0.5 ${step.completed ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
                      )}
                      
                      <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full mt-0.5 mr-4 flex-shrink-0 bg-white dark:bg-gray-800">
                         <div className={`w-3 h-3 rounded-full ${step.completed ? (step.isError ? 'bg-red-600' : 'bg-indigo-600 shadow-[0_0_0_4px_rgba(79,70,229,0.2)]') : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                      </div>
                      <div>
                        <h4 className={`font-semibold ${step.completed ? (step.isError ? 'text-red-600' : 'text-gray-900 dark:text-white') : 'text-gray-500'}`}>{step.status}</h4>
                        <p className="text-sm text-gray-500">{step.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Items */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                  <Package className="w-5 h-5 mr-2" /> Items Ordered
                </h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {order.items?.map((item) => (
                  <div key={item._id} className="p-6 flex flex-col sm:flex-row sm:items-center">
                    <img src={item.product?.images?.[0]?.url || 'https://via.placeholder.com/100'} alt={item.product?.name || 'Product'} className="w-20 h-20 object-cover rounded-xl bg-gray-100 mb-4 sm:mb-0" />
                    <div className="sm:ml-4 flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white">{item.product?.name || 'Unknown Product'}</h4>
                      <p className="text-sm text-gray-500 mt-1">Qty: {item.quantity}</p>
                    </div>
                    <div className="font-bold text-gray-900 dark:text-white mt-2 sm:mt-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Action Buttons */}
            {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
               <div className="flex justify-end">
                  <button onClick={handleCancelOrder} className="px-6 py-3 border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl font-medium transition-colors">
                    Cancel Order
                  </button>
               </div>
            )}
            {order.status === 'Delivered' && (
               <div className="flex justify-end">
                  <button className="px-6 py-3 border border-indigo-200 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl font-medium transition-colors">
                    Return Items
                  </button>
               </div>
            )}
          </div>

          {/* Sidebar (Summary, Address, Payment) */}
          <div className="space-y-8">
            
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex justify-between"><span>Subtotal</span><span>${(order.totalPrice - (order.taxPrice || 0) - (order.shippingPrice || 0)).toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>${(order.shippingPrice || 0).toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>${(order.taxPrice || 0).toFixed(2)}</span></div>
                <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between font-bold text-gray-900 dark:text-white text-base">
                  <span>Total</span><span>${order.totalPrice?.toFixed(2)}</span>
                </div>
              </div>
              <button className="mt-6 w-full py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                Download Invoice
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-indigo-500" /> Shipping Address
              </h3>
              <div className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                <p className="font-medium text-gray-900 dark:text-white">{order.shippingAddress?.fullName || 'N/A'}</p>
                <p>{order.shippingAddress?.address}</p>
                <p>{order.shippingAddress?.city}, {order.shippingAddress?.postalCode}</p>
                <p>{order.shippingAddress?.country}</p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <CreditCard className="w-5 h-5 mr-2 text-indigo-500" /> Payment Method
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {order.paymentMethod} {order.isPaid ? '(Paid)' : '(Not Paid)'}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
