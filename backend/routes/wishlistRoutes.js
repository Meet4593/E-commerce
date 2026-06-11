const express = require('express');
const router = express.Router();
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  moveToCart,
  clearWishlist,
} = require('../controllers/wishlistController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getWishlist);
router.post('/add', addToWishlist);
router.delete('/item/:productId', removeFromWishlist);
router.post('/move-to-cart/:productId', moveToCart);
router.delete('/clear', clearWishlist);

module.exports = router;
