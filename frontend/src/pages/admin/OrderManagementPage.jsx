import React from 'react';
import DataTable from '../../components/admin/DataTable';

const mockOrders = [
  { _id: 'ORD-1001', customer: 'Alice Cooper', date: '2023-10-15', total: 250.00, status: 'Pending' },
  { _id: 'ORD-1002', customer: 'Bob Marley', date: '2023-10-14', total: 89.99, status: 'Processing' },
  { _id: 'ORD-1003', customer: 'Charlie Chaplin', date: '2023-10-10', total: 1200.50, status: 'Delivered' },
  { _id: 'ORD-1004', customer: 'Diana Prince', date: '2023-10-08', total: 45.00, status: 'Cancelled' },
];

const OrderManagementPage = () => {
  const handleStatusChange = (id, newStatus) => {
    console.log(`Update ${id} to ${newStatus}`);
  };

  const columns = [
    { key: '_id', label: 'Order ID', render: (row) => <span className="font-mono text-sm">{row._id}</span> },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Date' },
    { key: 'total', label: 'Total', render: (row) => `$${row.total.toFixed(2)}` },
    { key: 'status', label: 'Status', render: (row) => (
      <select 
        value={row.status}
        onChange={(e) => handleStatusChange(row._id, e.target.value)}
        className={`p-1 text-sm rounded border dark:border-gray-700 bg-transparent ${
          row.status === 'Delivered' ? 'text-green-600 dark:text-green-400' :
          row.status === 'Cancelled' ? 'text-red-600 dark:text-red-400' :
          row.status === 'Processing' ? 'text-blue-600 dark:text-blue-400' :
          'text-yellow-600 dark:text-yellow-400'
        }`}
      >
        <option value="Pending">Pending</option>
        <option value="Processing">Processing</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancelled</option>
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
        <div className="flex gap-2">
          <input type="date" className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
          <input type="date" className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
          <button className="bg-gray-200 dark:bg-gray-800 px-4 py-2 rounded dark:text-white">Filter</button>
        </div>
      </div>

      <DataTable columns={columns} data={mockOrders} />
    </div>
  );
};

export default OrderManagementPage;
