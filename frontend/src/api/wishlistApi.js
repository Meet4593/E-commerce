import api from './axios'

export const getWishlist = () => api.get('/wishlist')
export const addToWishlist = (productId) => api.post('/wishlist/add', { productId })
export const removeFromWishlist = (productId) => api.delete(`/wishlist/${productId}`)
export const moveToCart = (productId) => api.post(`/wishlist/${productId}/move-to-cart`)
export const clearWishlist = () => api.delete('/wishlist/clear')
