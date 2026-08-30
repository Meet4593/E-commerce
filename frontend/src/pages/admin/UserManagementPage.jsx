import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import DataTable from '../../components/admin/DataTable';
import { 
  fetchAllUsers, 
  updateUserRole, 
  toggleUserActive, 
  deleteUser, 
  selectAdminUsers, 
  selectAdminLoading 
} from '../../features/adminSlice';

const UserManagementPage = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectAdminUsers) || [];
  const loading = useSelector(selectAdminLoading);

  useEffect(() => {
    dispatch(fetchAllUsers({ limit: 100 }));
  }, [dispatch]);

  const handleToggleActive = async (id, currentStatus) => {
    try {
      await dispatch(toggleUserActive(id)).unwrap();
      toast.success(`User ${currentStatus ? 'deactivated' : 'activated'} successfully`);
      // Re-fetch to get updated data since backend only returns isActive
      dispatch(fetchAllUsers({ limit: 100 }));
    } catch (error) {
      toast.error(error || 'Failed to toggle user status');
    }
  };

  const handleChangeRole = async (id, newRole) => {
    try {
      await dispatch(updateUserRole({ userId: id, role: newRole })).unwrap();
      toast.success(`User role updated to ${newRole}`);
    } catch (error) {
      toast.error(error || 'Failed to update user role');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user? This cannot be undone.')) {
      try {
        await dispatch(deleteUser(id)).unwrap();
        toast.success('User deleted successfully');
      } catch (error) {
        toast.error(error || 'Failed to delete user');
      }
    }
  };

  const columns = [
    { key: 'name', label: 'Name', render: (row) => (
      <div>
        <div className="font-semibold">{row.name}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">{row.email}</div>
      </div>
    )},
    { key: 'role', label: 'Role', render: (row) => (
      <select 
        value={row.role}
        onChange={(e) => handleChangeRole(row._id, e.target.value)}
        className={`p-1 text-xs rounded border dark:border-gray-700 bg-transparent uppercase font-bold tracking-wider ${
          row.role === 'admin' ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400'
        }`}
      >
        <option value="customer" className="text-gray-900 dark:text-white">Customer</option>
        <option value="admin" className="text-gray-900 dark:text-white">Admin</option>
        <option value="seller" className="text-gray-900 dark:text-white">Seller</option>
      </select>
    )},
    { key: 'active', label: 'Status', render: (row) => (
      <button 
        onClick={() => handleToggleActive(row._id, row.isActive)}
        className={`px-3 py-1 rounded-full text-xs font-medium ${
          row.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }`}
      >
        {row.isActive ? 'Active' : 'Inactive'}
      </button>
    )},
    { key: 'actions', label: 'Actions', render: (row) => (
      <button 
        className="text-red-600 dark:text-red-400 hover:underline text-sm" 
        onClick={() => handleDelete(row._id)}
      >
        Delete
      </button>
    )}
  ];

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Users</h1>
      </div>

      {loading && !users.length ? (
        <div className="text-center py-10 dark:text-white">Loading users...</div>
      ) : (
        <DataTable columns={columns} data={users} />
      )}
    </div>
  );
};

export default UserManagementPage;
