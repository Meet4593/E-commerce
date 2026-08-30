const express = require('express');
const router = express.Router();
const { getSellerDashboardStats, getSellerOrders } = require('../controllers/sellerController');
const { protect, authorize } = require('../middleware/auth');

// Protect all seller routes and restrict to seller and admin roles
router.use(protect, authorize('seller', 'admin'));

router.get('/dashboard', getSellerDashboardStats);
router.get('/orders', getSellerOrders);

module.exports = router;
