import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const CategoryForm = ({ initialData, onSubmit, onClose }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: initialData || { name: '', description: '' }
  });

  useEffect(() => {
    if (initialData) reset(initialData);
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 dark:text-white">
      <div>
        <label className="block text-sm font-medium mb-1">Category Name</label>
        <input {...register('name', { required: 'Name is required' })} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" />
        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea {...register('description')} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" rows="3" />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <button type="button" onClick={onClose} className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-800">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Category</button>
      </div>
    </form>
  );
};

export default CategoryForm;
