import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

const ProductForm = ({ initialData, onSubmit, onClose, categories }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: initialData || { name: '', description: '', price: '', category: '', stock: '', images: [] }
  });

  const [imagePreview, setImagePreview] = useState(initialData?.images?.[0]?.url || '');

  useEffect(() => {
    if (initialData) {
      reset(initialData);
      setImagePreview(initialData.images?.[0]?.url || '');
    }
  }, [initialData, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      // Optionally handle actual file storage logic or base64 conversion
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 dark:text-white">
      <div>
        <label className="block text-sm font-medium mb-1">Product Name</label>
        <input {...register('name', { required: 'Name is required' })} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" />
        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea {...register('description', { required: 'Description is required' })} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" rows="3" />
        {errors.description && <span className="text-red-500 text-sm">{errors.description.message}</span>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Price</label>
          <input type="number" step="0.01" {...register('price', { required: 'Price is required' })} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" />
          {errors.price && <span className="text-red-500 text-sm">{errors.price.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Stock</label>
          <input type="number" {...register('stock', { required: 'Stock is required' })} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" />
          {errors.stock && <span className="text-red-500 text-sm">{errors.stock.message}</span>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Category</label>
        <select {...register('category', { required: 'Category is required' })} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700">
          <option value="">Select Category</option>
          {categories?.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        {errors.category && <span className="text-red-500 text-sm">{errors.category.message}</span>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Image</label>
        <input type="file" accept="image/*" onChange={handleImageChange} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" />
        {imagePreview && <img src={imagePreview} alt="Preview" className="mt-2 h-32 object-cover rounded" />}
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <button type="button" onClick={onClose} className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-800">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Product</button>
      </div>
    </form>
  );
};

export default ProductForm;
