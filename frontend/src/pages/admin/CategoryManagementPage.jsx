import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import DataTable from '../../components/admin/DataTable';
import CategoryForm from '../../components/admin/CategoryForm';
import { 
  fetchCategories, 
  createCategory, 
  updateCategory, 
  deleteCategory, 
  selectCategories, 
  selectCategoryLoading 
} from '../../features/categorySlice';

const CategoryManagementPage = () => {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories) || [];
  const loading = useSelector(selectCategoryLoading);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const columns = [
    { key: 'name', label: 'Category Name', render: (row) => <span className="font-semibold">{row.name}</span> },
    { key: 'description', label: 'Description', render: (row) => row.description || '-' },
    { key: 'productsCount', label: 'Products', render: (row) => row.productsCount || 0 }, // May need to aggregate if backend doesn't return count
    { key: 'actions', label: 'Actions', render: (row) => (
      <div className="space-x-3">
        <button onClick={() => { setEditingCategory(row); setIsModalOpen(true); }} className="text-blue-600 dark:text-blue-400 hover:underline">Edit</button>
        <button onClick={() => handleDelete(row._id)} className="text-red-600 dark:text-red-400 hover:underline">Delete</button>
      </div>
    )}
  ];

  const handleSave = async (data) => {
    try {
      if (editingCategory) {
        await dispatch(updateCategory({ id: editingCategory._id, data })).unwrap();
        toast.success('Category updated successfully!');
      } else {
        await dispatch(createCategory(data)).unwrap();
        toast.success('Category created successfully!');
      }
      setIsModalOpen(false);
      setEditingCategory(null);
      dispatch(fetchCategories()); // Refresh list
    } catch (error) {
      toast.error(error || 'Failed to save category');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category? This might orphan related products.')) {
      try {
        await dispatch(deleteCategory(id)).unwrap();
        toast.success('Category deleted successfully');
      } catch (error) {
        toast.error(error || 'Failed to delete category');
      }
    }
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

      {loading && !categories.length ? (
        <div className="text-center py-10 dark:text-white">Loading categories...</div>
      ) : (
        <DataTable columns={columns} data={categories} />
      )}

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
