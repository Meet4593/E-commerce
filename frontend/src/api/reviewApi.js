import api from './axios'

export const getReviews = (productId, params) => api.get(`/reviews/${productId}`, { params })
export const addReview = (productId, data) => api.post(`/reviews/${productId}`, data)
export const updateReview = (reviewId, data) => api.put(`/reviews/${reviewId}`, data)
export const deleteReview = (reviewId) => api.delete(`/reviews/${reviewId}`)
export const markHelpful = (reviewId) => api.post(`/reviews/${reviewId}/helpful`)
