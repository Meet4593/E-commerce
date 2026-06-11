import api from './axios'

export const createPaymentIntent = (data) => api.post('/payments/create-intent', data)
export const confirmPayment = (data) => api.post('/payments/confirm', data)
export const getPaymentStatus = (paymentIntentId) => api.get(`/payments/status/${paymentIntentId}`)
