import api from './axios'

export const getDashboardStats = () => api.get('/admin/dashboard')
export const getRevenueAnalytics = (params) => api.get('/admin/analytics/revenue', { params })
export const getAllUsers = (params) => api.get('/admin/users', { params })
export const updateUserRole = (userId, role) => api.put(`/admin/users/${userId}/role`, { role })
export const toggleUserActive = (userId) => api.put(`/admin/users/${userId}/toggle-active`)
export const deleteUser = (userId) => api.delete(`/admin/users/${userId}`)
export const getAdminProducts = (params) => api.get('/admin/products', { params })
export const getSalesAnalytics = (params) => api.get('/admin/analytics/sales', { params })
export const getCustomerGrowth = (params) => api.get('/admin/analytics/customers', { params })
