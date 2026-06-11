const express = require('express');
const router = express.Router();
const {
  getAllCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
} = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');
const { uploadCategoryImage: uploadImg } = require('../middleware/upload');
const { createCategoryValidation } = require('../middleware/validate');

// Public routes
router.get('/', getAllCategories);
router.get('/:slug', getCategory);

// Admin only routes
router.post('/', protect, authorize('admin'), createCategoryValidation, createCategory);
router.put('/:id', protect, authorize('admin'), updateCategory);
router.delete('/:id', protect, authorize('admin'), deleteCategory);
router.post('/:id/image', protect, authorize('admin'), uploadImg, uploadCategoryImage);

module.exports = router;
