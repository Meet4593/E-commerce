import api from './axios'

export const getAllProducts = (params) => api.get('/products', { params })
export const getProduct = (slug) => api.get(`/products/${slug}`)
export const getFeatured = () => api.get('/products/featured')
export const getTopSelling = () => api.get('/products/top-selling')
export const getRelated = (slug) => api.get(`/products/${slug}/related`)
export const searchProducts = (query) => api.get('/products/search', { params: { q: query } })
