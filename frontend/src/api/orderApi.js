import api from './axios'

export const createOrder = (data) => api.post('/orders', data)
export const getMyOrders = (params) => api.get('/orders/my-orders', { params })
export const getOrder = (orderId) => api.get(`/orders/${orderId}`)
export const cancelOrder = (orderId) => api.put(`/orders/${orderId}/cancel`)
export const getAllOrders = (params) => api.get('/orders/admin', { params })
export const updateOrderStatus = (orderId, status) => api.put(`/orders/${orderId}/status`, { status })
