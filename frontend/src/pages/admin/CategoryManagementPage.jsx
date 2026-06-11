import React, { useState } from 'react';
import DataTable from '../../components/admin/DataTable';
import CategoryForm from '../../components/admin/CategoryForm';

const mockCategories = [
  { _id: '1', name: 'Electronics', description: 'Gadgets, devices, and accessories', productsCount: 145 },
  { _id: '2', name: 'Furniture', description: 'Home and office furniture', productsCount: 89 },
  { _id: '3', name: 'Clothing', description: 'Men and women apparel', productsCount: 320 },
];

const CategoryManagementPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const columns = [
    { key: 'name', label: 'Category Name', render: (row) => <span className="font-semibold">{row.name}</span> },
    { key: 'description', label: 'Description' },
    { key: 'productsCount', label: 'Products' },
    { key: 'actions', label: 'Actions', render: (row) => (
      <div className="space-x-3">
        <button onClick={() => { setEditingCategory(row); setIsModalOpen(true); }} className="text-blue-600 dark:text-blue-400 hover:underline">Edit</button>
        <button className="text-red-600 dark:text-red-400 hover:underline">Delete</button>
      </div>
    )}
  ];

  const handleSave = (data) => {
    console.log('Saved category', data);
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Categories</h1>
        <button 
          onClick={() => { setEditingCategory(null); setIsModalOpen(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 shadow-sm"
        >
          + Add Category
        </button>
      </div>

      <DataTable columns={columns} data={mockCategories} />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-md p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 dark:text-white">{editingCategory ? 'Edit Category' : 'Add Category'}</h2>
            <CategoryForm 
              initialData={editingCategory} 
              onSubmit={handleSave} 
              onClose={() => { setIsModalOpen(false); setEditingCategory(null); }} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManagementPage;
