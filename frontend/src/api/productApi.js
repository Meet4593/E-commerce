import api from './axios'

export const getAllProducts = (params) => api.get('/products', { params })
export const getProduct = (slug) => api.get(`/products/${slug}`)
export const getFeatured = () => api.get('/products/featured')
export const getTopSelling = () => api.get('/products/top-selling')
export const getRelated = (slug) => api.get(`/products/${slug}/related`)
export const searchProducts = (query) => api.get('/products/search', { params: { q: query } })

// Admin Routes
export const createProduct = (productData) => api.post('/products', productData)
export const updateProduct = (productId, productData) => api.put(`/products/${productId}`, productData)
export const deleteProduct = (productId) => api.delete(`/products/${productId}`)
export const uploadProductImages = (productId, formData) => api.post(`/products/${productId}/images`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const deleteProductImage = (productId, data) => api.delete(`/products/${productId}/images`, { data })
