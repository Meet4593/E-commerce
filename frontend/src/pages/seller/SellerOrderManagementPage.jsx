import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSellerOrders, selectSellerOrders, selectSellerOrdersLoading } from '../../features/sellerSlice';
import DataTable from '../../components/admin/DataTable';

const SellerOrderManagementPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectSellerOrders) || [];
  const loading = useSelector(selectSellerOrdersLoading);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    dispatch(fetchSellerOrders({ limit: 100 }));
  }, [dispatch]);

  const columns = [
    { key: 'orderNumber', label: 'Order ID', render: (row) => <span className="font-mono text-sm font-semibold">{row.orderNumber}</span> },
    { key: 'customer', label: 'Customer', render: (row) => row.user?.name || row.shippingAddress?.fullName || 'Unknown' },
    { key: 'date', label: 'Date', render: (row) => new Date(row.createdAt).toLocaleDateString() },
    { key: 'items', label: 'Items Sold', render: (row) => <span>{row.items?.length || 0} items</span> },
    { key: 'totalPrice', label: 'Your Revenue', render: (row) => <span className="font-medium text-emerald-600 dark:text-emerald-400">${row.totalPrice?.toFixed(2)}</span> },
    { key: 'status', label: 'Order Status', render: (row) => (
      <span className={`px-2 py-1 text-xs rounded-full uppercase font-semibold ${
        row.status === 'delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
        row.status === 'cancelled' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
        row.status === 'processing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
        row.status === 'shipped' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400' :
        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      }`}>
        {row.status}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (row) => (
      <button 
        onClick={() => setSelectedOrder(row)}
        className="text-emerald-600 hover:text-emerald-800 dark:text-emerald-400 hover:underline text-sm font-medium"
      >
        View Details
      </button>
    )}
  ];

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Your Orders</h1>
      </div>

      {loading && !orders.length ? (
        <div className="text-center py-10 dark:text-white">Loading orders...</div>
      ) : (
        <DataTable columns={columns} data={orders} />
      )}

      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-2xl p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center border-b dark:border-gray-800 pb-4 mb-4">
              <h2 className="text-xl font-bold dark:text-white">Order Details ({selectedOrder.orderNumber})</h2>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 dark:text-gray-300">
              {/* Customer Info */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white border-b dark:border-gray-800 pb-1 mb-2">Customer & Shipping</h3>
                <p><span className="text-gray-500 dark:text-gray-400">Name:</span> {selectedOrder.user?.name}</p>
                <p><span className="text-gray-500 dark:text-gray-400">Email:</span> {selectedOrder.user?.email}</p>
                <p><span className="text-gray-500 dark:text-gray-400">Address:</span> {selectedOrder.shippingAddress?.street}, {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} {selectedOrder.shippingAddress?.zip}</p>
              </div>

              {/* Items Table */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white border-b dark:border-gray-800 pb-1 mb-2">Your Items In This Order</h3>
                <div className="space-y-2">
                  {selectedOrder.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                        <div>
                          <p className="font-medium text-sm text-gray-900 dark:text-white">{item.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-emerald-600 dark:text-emerald-400">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer pricing */}
              <div className="border-t dark:border-gray-800 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-900 dark:text-white">Your Earned Revenue:</span>
                <span className="font-extrabold text-lg text-emerald-600 dark:text-emerald-400">${selectedOrder.totalPrice?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerOrderManagementPage;
