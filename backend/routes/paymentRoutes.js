const express = require('express');
const router = express.Router();
const {
  createStripePaymentIntent,
  confirmPayment,
  stripeWebhook,
  getPaymentStatus,
  processRefund,
} = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

// Stripe webhook (must use raw body - handled in server.js)
router.post('/webhook', stripeWebhook);

// Protected routes
router.use(protect);
router.post('/create-payment-intent', createStripePaymentIntent);
router.post('/confirm', confirmPayment);
router.get('/status/:orderId', getPaymentStatus);

// Admin only
router.post('/refund', authorize('admin'), processRefund);

module.exports = router;
