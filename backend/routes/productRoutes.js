const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImages,
  deleteProductImage,
  getFeaturedProducts,
  getRelatedProducts,
  getTopSellingProducts,
  searchProducts,
} = require('../controllers/productController');
const { protect, authorize, optionalAuth } = require('../middleware/auth');
const { uploadProductImages: uploadImages } = require('../middleware/upload');
const { createProductValidation, updateProductValidation } = require('../middleware/validate');

// Public routes
router.get('/', optionalAuth, getAllProducts);
router.get('/featured', getFeaturedProducts);
router.get('/top-selling', getTopSellingProducts);
router.get('/search', searchProducts);
router.get('/:slug', getProduct);
router.get('/:id/related', getRelatedProducts);

// Protected routes (admin/seller)
router.post('/', protect, authorize('admin', 'seller'), createProductValidation, createProduct);
router.put('/:id', protect, authorize('admin', 'seller'), updateProductValidation, updateProduct);
router.delete('/:id', protect, authorize('admin', 'seller'), deleteProduct);
router.post('/:id/images', protect, authorize('admin', 'seller'), uploadImages, uploadProductImages);
router.delete('/:id/images', protect, authorize('admin', 'seller'), deleteProductImage);

module.exports = router;
