import api from './axios'

export const getSellerDashboardStats = () => api.get('/seller/dashboard')
export const getSellerOrders = (params) => api.get('/seller/orders', { params })
