import React from 'react';
import DataTable from '../../components/admin/DataTable';

const mockUsers = [
  { _id: 'u1', name: 'John Doe', email: 'john@example.com', role: 'admin', active: true },
  { _id: 'u2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', active: true },
  { _id: 'u3', name: 'Mike Ross', email: 'mike@example.com', role: 'user', active: false },
];

const UserManagementPage = () => {
  const toggleActive = (id, currentStatus) => {
    console.log(`Toggle user ${id} active status to ${!currentStatus}`);
  };

  const changeRole = (id, newRole) => {
    console.log(`Change user ${id} role to ${newRole}`);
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
        onChange={(e) => changeRole(row._id, e.target.value)}
        className={`p-1 text-xs rounded border dark:border-gray-700 bg-transparent uppercase font-bold tracking-wider ${
          row.role === 'admin' ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400'
        }`}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
    )},
    { key: 'active', label: 'Status', render: (row) => (
      <button 
        onClick={() => toggleActive(row._id, row.active)}
        className={`px-3 py-1 rounded-full text-xs font-medium ${
          row.active ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }`}
      >
        {row.active ? 'Active' : 'Inactive'}
      </button>
    )},
    { key: 'actions', label: 'Actions', render: () => (
      <button className="text-red-600 dark:text-red-400 hover:underline text-sm" onClick={() => window.confirm('Are you sure?')}>Delete</button>
    )}
  ];

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Users</h1>
      </div>

      <DataTable columns={columns} data={mockUsers} />
    </div>
  );
};

export default UserManagementPage;
