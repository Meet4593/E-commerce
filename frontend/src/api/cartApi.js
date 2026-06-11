import api from './axios'

export const getCart = () => api.get('/cart')
export const addToCart = (data) => api.post('/cart/add', data)
export const updateItem = (itemId, data) => api.put(`/cart/items/${itemId}`, data)
export const removeItem = (itemId) => api.delete(`/cart/items/${itemId}`)
export const clearCart = () => api.delete('/cart/clear')
export const applyCoupon = (code) => api.post('/cart/coupon', { code })
export const removeCoupon = () => api.delete('/cart/coupon')
