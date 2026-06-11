const express = require('express');
const router = express.Router();
const cloudinary = require('../config/cloudinary');
const { protect, authorize } = require('../middleware/auth');
const { uploadProductImages, uploadAvatar, uploadCategoryImage } = require('../middleware/upload');
const { AppError } = require('../middleware/errorHandler');

// ─── Generic Upload Product Images ────────────────────────────────────────
router.post(
  '/products',
  protect,
  authorize('admin', 'seller'),
  uploadProductImages,
  async (req, res, next) => {
    if (!req.files || req.files.length === 0) {
      return next(new AppError('Please upload at least one image.', 400));
    }

    const uploadedImages = req.files.map((file) => ({
      url: file.path,
      publicId: file.filename,
    }));

    res.status(200).json({
      success: true,
      message: 'Images uploaded successfully.',
      data: uploadedImages,
    });
  }
);

// ─── Upload Avatar ─────────────────────────────────────────────────────────
router.post('/avatar', protect, uploadAvatar, async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('Please upload an image.', 400));
  }

  res.status(200).json({
    success: true,
    message: 'Avatar uploaded successfully.',
    data: {
      url: req.file.path,
      publicId: req.file.filename,
    },
  });
});

// ─── Upload Category Image ─────────────────────────────────────────────────
router.post(
  '/category',
  protect,
  authorize('admin'),
  uploadCategoryImage,
  async (req, res, next) => {
    if (!req.file) {
      return next(new AppError('Please upload an image.', 400));
    }

    res.status(200).json({
      success: true,
      message: 'Category image uploaded successfully.',
      data: {
        url: req.file.path,
        publicId: req.file.filename,
      },
    });
  }
);

// ─── Delete Image from Cloudinary ─────────────────────────────────────────
router.delete('/:publicId', protect, authorize('admin', 'seller'), async (req, res, next) => {
  const { publicId } = req.params;

  if (!publicId) {
    return next(new AppError('Please provide the public ID of the image to delete.', 400));
  }

  const decodedPublicId = decodeURIComponent(publicId);

  const result = await cloudinary.uploader.destroy(decodedPublicId);

  if (result.result !== 'ok' && result.result !== 'not found') {
    return next(new AppError('Failed to delete image from cloud storage.', 500));
  }

  res.status(200).json({
    success: true,
    message: 'Image deleted successfully.',
  });
});

module.exports = router;
