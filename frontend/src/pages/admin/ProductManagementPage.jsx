import React, { useState } from 'react';
import DataTable from '../../components/admin/DataTable';
import ProductForm from '../../components/admin/ProductForm';

const mockProducts = [
  { _id: '1', name: 'Premium Wireless Headphones', category: 'Electronics', price: 299.99, stock: 45, status: 'Active' },
  { _id: '2', name: 'Ergonomic Office Chair', category: 'Furniture', price: 199.50, stock: 12, status: 'Active' },
  { _id: '3', name: 'Mechanical Keyboard', category: 'Electronics', price: 129.99, stock: 3, status: 'Low Stock' },
  { _id: '4', name: 'Coffee Maker', category: 'Appliances', price: 89.99, stock: 0, status: 'Out of Stock' },
];

const categories = [{ _id: 'c1', name: 'Electronics' }, { _id: 'c2', name: 'Furniture' }, { _id: 'c3', name: 'Appliances' }];

const ProductManagementPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  const columns = [
    { key: 'name', label: 'Product Name', render: (row) => <div className="font-medium">{row.name}</div> },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price', render: (row) => `$${row.price.toFixed(2)}` },
    { key: 'stock', label: 'Stock', render: (row) => (
      <span className={row.stock < 10 ? 'text-red-500 font-bold' : ''}>{row.stock}</span>
    )},
    { key: 'status', label: 'Status', render: (row) => (
      <span className={`px-2 py-1 text-xs rounded-full ${
        row.stock > 10 ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
        row.stock > 0 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      }`}>
        {row.stock > 10 ? 'In Stock' : row.stock > 0 ? 'Low Stock' : 'Out of Stock'}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (row) => (
      <div className="space-x-2">
        <button onClick={() => { setEditingProduct(row); setIsModalOpen(true); }} className="text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
        <button className="text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
      </div>
    )}
  ];

  const handleSave = (data) => {
    console.log('Saved product', data);
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Products</h1>
        <div className="space-x-2">
          {selectedIds.length > 0 && (
            <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
              Bulk Delete ({selectedIds.length})
            </button>
          )}
          <button 
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Product
          </button>
        </div>
      </div>

      <DataTable 
        columns={columns} 
        data={mockProducts} 
        selectable={true}
        onSelectionChange={setSelectedIds}
      />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 dark:text-white">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <ProductForm 
              initialData={editingProduct} 
              categories={categories}
              onSubmit={handleSave} 
              onClose={() => { setIsModalOpen(false); setEditingProduct(null); }} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagementPage;
