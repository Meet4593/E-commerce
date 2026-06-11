const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');
const { AppError } = require('./errorHandler');

// ─── Allowed File Types ────────────────────────────────────────────────────
const ALLOWED_FORMATS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// ─── Cloudinary Storage Factory ────────────────────────────────────────────
const createCloudinaryStorage = (folder, transformation = []) => {
  return new CloudinaryStorage({
    cloudinary,
    params: async (req, file) => ({
      folder: `ecommerce/${folder}`,
      allowed_formats: ALLOWED_FORMATS,
      transformation: transformation.length > 0 ? transformation : [
        { width: 1200, height: 1200, crop: 'limit', quality: 'auto', fetch_format: 'auto' },
      ],
      resource_type: 'image',
    }),
  });
};

// ─── File Filter ───────────────────────────────────────────────────────────
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new AppError(`Invalid file type. Allowed types: ${ALLOWED_FORMATS.join(', ')}`, 400),
      false
    );
  }
};

// ─── Product Image Upload ──────────────────────────────────────────────────
const productStorage = createCloudinaryStorage('products', [
  { width: 800, height: 800, crop: 'fill', quality: 'auto', fetch_format: 'auto' },
]);

const uploadProductImages = multer({
  storage: productStorage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE, files: 10 },
}).array('images', 10);

// ─── Single Product Image Upload ───────────────────────────────────────────
const uploadProductImage = multer({
  storage: productStorage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE },
}).single('image');

// ─── Avatar Upload ─────────────────────────────────────────────────────────
const avatarStorage = createCloudinaryStorage('avatars', [
  { width: 200, height: 200, crop: 'fill', gravity: 'face', quality: 'auto', fetch_format: 'auto' },
]);

const uploadAvatar = multer({
  storage: avatarStorage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB for avatars
}).single('avatar');

// ─── Category Image Upload ─────────────────────────────────────────────────
const categoryStorage = createCloudinaryStorage('categories', [
  { width: 600, height: 400, crop: 'fill', quality: 'auto', fetch_format: 'auto' },
]);

const uploadCategoryImage = multer({
  storage: categoryStorage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE },
}).single('image');

// ─── Review Image Upload ───────────────────────────────────────────────────
const reviewStorage = createCloudinaryStorage('reviews');

const uploadReviewImages = multer({
  storage: reviewStorage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE, files: 5 },
}).array('images', 5);

// ─── Generic Upload Middleware Handler ────────────────────────────────────
const handleUploadError = (uploadFn) => {
  return (req, res, next) => {
    uploadFn(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return next(new AppError('File too large. Maximum size is 5MB.', 400));
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
          return next(new AppError('Too many files uploaded.', 400));
        }
        return next(new AppError(`Upload error: ${err.message}`, 400));
      }
      if (err) {
        return next(err);
      }
      next();
    });
  };
};

module.exports = {
  uploadProductImages: handleUploadError(uploadProductImages),
  uploadProductImage: handleUploadError(uploadProductImage),
  uploadAvatar: handleUploadError(uploadAvatar),
  uploadCategoryImage: handleUploadError(uploadCategoryImage),
  uploadReviewImages: handleUploadError(uploadReviewImages),
};
