import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import DataTable from '../../components/admin/DataTable';
import ProductForm from '../../components/admin/ProductForm';
import { 
  fetchProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct, 
  selectProducts, 
  selectProductsLoading 
} from '../../features/productSlice';
import { fetchCategories, selectCategories } from '../../features/categorySlice';
import { useAuth } from '../../hooks/useAuth';

const SellerProductManagementPage = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const categories = useSelector(selectCategories);
  const loading = useSelector(selectProductsLoading);
  const { user } = useAuth();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  // Fetch only this seller's products
  const loadSellerProducts = () => {
    if (user?._id) {
      dispatch(fetchProducts({ seller: user._id, limit: 100 }));
    }
  };

  useEffect(() => {
    loadSellerProducts();
    dispatch(fetchCategories());
  }, [dispatch, user?._id]);

  const columns = [
    { key: 'name', label: 'Product Name', render: (row) => <div className="font-medium">{row.name}</div> },
    { key: 'category', label: 'Category', render: (row) => row.category?.name || 'Uncategorized' },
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
        <button onClick={() => { setEditingProduct(row); setIsModalOpen(true); }} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 font-medium">Edit</button>
        <button onClick={() => handleDelete(row._id)} className="text-red-600 hover:text-red-800 dark:text-red-400 font-medium">Delete</button>
      </div>
    )}
  ];

  const handleSave = async (data) => {
    try {
      if (editingProduct) {
        await dispatch(updateProduct({ productId: editingProduct._id, productData: data })).unwrap();
        toast.success('Product updated successfully!');
      } else {
        await dispatch(createProduct(data)).unwrap();
        toast.success('Product created successfully!');
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      loadSellerProducts(); // refresh data
    } catch (error) {
      toast.error(error || 'Failed to save product');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await dispatch(deleteProduct(id)).unwrap();
        toast.success('Product deleted successfully');
        loadSellerProducts(); // refresh data
      } catch (error) {
        toast.error(error || 'Failed to delete product');
      }
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedIds.length} products?`)) {
      selectedIds.forEach(id => dispatch(deleteProduct(id)));
      toast.success('Selected products deleted');
      setSelectedIds([]);
      setTimeout(loadSellerProducts, 500); // refresh list
    }
  };

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Manage Your Products</h1>
        <div className="space-x-2">
          {selectedIds.length > 0 && (
            <button onClick={handleBulkDelete} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-medium transition-colors">
              Bulk Delete ({selectedIds.length})
            </button>
          )}
          <button 
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 font-medium transition-colors"
          >
            + Add Product
          </button>
        </div>
      </div>

      {loading && !products.length ? (
        <div className="text-center py-10 dark:text-white">Loading products...</div>
      ) : (
        <DataTable 
          columns={columns} 
          data={products} 
          selectable={true}
          onSelectionChange={setSelectedIds}
        />
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-2xl p-6 shadow-2xl my-8">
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

export default SellerProductManagementPage;
