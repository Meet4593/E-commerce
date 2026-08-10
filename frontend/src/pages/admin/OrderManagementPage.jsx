import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import DataTable from '../../components/admin/DataTable';
import { fetchAllOrders, updateOrderStatus, selectOrders, selectOrderLoading } from '../../features/orderSlice';

const OrderManagementPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders) || [];
  const loading = useSelector(selectOrderLoading);

  useEffect(() => {
    dispatch(fetchAllOrders({ limit: 100 })); // Fetch larger amount for table
  }, [dispatch]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await dispatch(updateOrderStatus({ orderId: id, status: newStatus })).unwrap();
      toast.success(`Order status updated to ${newStatus}`);
    } catch (error) {
      toast.error(error || 'Failed to update order status');
    }
  };

  const columns = [
    { key: '_id', label: 'Order ID', render: (row) => <span className="font-mono text-sm">{row.orderNumber || row._id}</span> },
    { key: 'customer', label: 'Customer', render: (row) => row.user?.name || row.shippingAddress?.fullName || 'Unknown' },
    { key: 'date', label: 'Date', render: (row) => new Date(row.createdAt).toLocaleDateString() },
    { key: 'total', label: 'Total', render: (row) => `$${row.totalPrice?.toFixed(2) || '0.00'}` },
    { key: 'status', label: 'Status', render: (row) => (
      <select 
        value={row.status}
        onChange={(e) => handleStatusChange(row._id, e.target.value)}
        className={`p-1 text-sm rounded border dark:border-gray-700 bg-transparent ${
          row.status === 'Delivered' ? 'text-green-600 dark:text-green-400' :
          row.status === 'Cancelled' ? 'text-red-600 dark:text-red-400' :
          row.status === 'Processing' ? 'text-blue-600 dark:text-blue-400' :
          row.status === 'Shipped' ? 'text-indigo-600 dark:text-indigo-400' :
          'text-yellow-600 dark:text-yellow-400'
        }`}
      >
        <option value="Pending" className="text-gray-900 dark:text-white">Pending</option>
        <option value="Processing" className="text-gray-900 dark:text-white">Processing</option>
        <option value="Shipped" className="text-gray-900 dark:text-white">Shipped</option>
        <option value="Delivered" className="text-gray-900 dark:text-white">Delivered</option>
        <option value="Cancelled" className="text-gray-900 dark:text-white">Cancelled</option>
      </select>
    )},
    { key: 'actions', label: 'Actions', render: () => (
      <button className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm">View Details</button>
    )}
  ];

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Orders</h1>
        {/* <div className="flex gap-2">
          <input type="date" className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
          <input type="date" className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
          <button className="bg-gray-200 dark:bg-gray-800 px-4 py-2 rounded dark:text-white">Filter</button>
        </div> */}
      </div>

      {loading && !orders.length ? (
        <div className="text-center py-10 dark:text-white">Loading orders...</div>
      ) : (
        <DataTable columns={columns} data={orders} />
      )}
    </div>
  );
};

export default OrderManagementPage;
