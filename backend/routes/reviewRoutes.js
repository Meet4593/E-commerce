const express = require('express');
const router = express.Router();
const {
  getProductReviews,
  addReview,
  updateReview,
  deleteReview,
  markHelpful,
} = require('../controllers/reviewController');
const { protect, optionalAuth } = require('../middleware/auth');
const { createReviewValidation } = require('../middleware/validate');

// Public - get reviews for a product
router.get('/product/:productId', optionalAuth, getProductReviews);

// Protected
router.post('/product/:productId', protect, createReviewValidation, addReview);
router.put('/:reviewId', protect, updateReview);
router.delete('/:reviewId', protect, deleteReview);
router.post('/:reviewId/helpful', protect, markHelpful);

module.exports = router;
