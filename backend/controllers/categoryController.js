const Category = require('../models/Category');
const Product = require('../models/Product');
const { AppError } = require('../middleware/errorHandler');
const cloudinary = require('../config/cloudinary');

// ─── Get All Categories ────────────────────────────────────────────────────
exports.getAllCategories = async (req, res, next) => {
  const { includeInactive, parentOnly } = req.query;

  const filter = {};
  if (!includeInactive || includeInactive !== 'true') {
    filter.isActive = true;
  }
  if (parentOnly === 'true') {
    filter.parent = null;
  }

  const categories = await Category.find(filter)
    .populate('subcategories', 'name slug image isActive')
    .populate('parent', 'name slug')
    .sort('sortOrder name');

  res.status(200).json({
    success: true,
    count: categories.length,
    data: categories,
  });
};

// ─── Get Category by Slug ──────────────────────────────────────────────────
exports.getCategory = async (req, res, next) => {
  const category = await Category.findOne({ slug: req.params.slug })
    .populate('subcategories', 'name slug image isActive sortOrder')
    .populate('parent', 'name slug');

  if (!category) {
    return next(new AppError('Category not found.', 404));
  }

  // Get product count in this category
  const productCount = await Product.countDocuments({
    category: category._id,
    isActive: true,
  });

  res.status(200).json({
    success: true,
    data: { ...category.toJSON(), productCount },
  });
};

// ─── Create Category ───────────────────────────────────────────────────────
exports.createCategory = async (req, res, next) => {
  const { name, description, parent, sortOrder } = req.body;

  // Verify parent category if provided
  if (parent) {
    const parentCategory = await Category.findById(parent);
    if (!parentCategory) {
      return next(new AppError('Parent category not found.', 404));
    }
  }

  const category = await Category.create({
    name,
    description,
    parent: parent || null,
    sortOrder: sortOrder || 0,
  });

  res.status(201).json({
    success: true,
    message: 'Category created successfully.',
    data: category,
  });
};

// ─── Update Category ───────────────────────────────────────────────────────
exports.updateCategory = async (req, res, next) => {
  let category = await Category.findById(req.params.id);

  if (!category) {
    return next(new AppError('Category not found.', 404));
  }

  // Prevent category from being its own parent
  if (req.body.parent && req.body.parent === req.params.id) {
    return next(new AppError('Category cannot be its own parent.', 400));
  }

  // Verify parent category if provided
  if (req.body.parent) {
    const parentCategory = await Category.findById(req.body.parent);
    if (!parentCategory) {
      return next(new AppError('Parent category not found.', 404));
    }
  }

  category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Category updated successfully.',
    data: category,
  });
};

// ─── Delete Category ───────────────────────────────────────────────────────
exports.deleteCategory = async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new AppError('Category not found.', 404));
  }

  // Check if category has products
  const productCount = await Product.countDocuments({ category: req.params.id });
  if (productCount > 0) {
    return next(
      new AppError(
        `Cannot delete category. It has ${productCount} product(s) associated with it. Please reassign or delete those products first.`,
        400
      )
    );
  }

  // Check if category has subcategories
  const subcategoryCount = await Category.countDocuments({ parent: req.params.id });
  if (subcategoryCount > 0) {
    return next(
      new AppError(
        `Cannot delete category. It has ${subcategoryCount} subcategory(ies). Please delete them first.`,
        400
      )
    );
  }

  // Delete image from cloudinary
  if (category.image && category.image.publicId) {
    try {
      await cloudinary.uploader.destroy(category.image.publicId);
    } catch (err) {
      console.error('Failed to delete category image from Cloudinary:', err.message);
    }
  }

  await category.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Category deleted successfully.',
  });
};

// ─── Upload Category Image ─────────────────────────────────────────────────
exports.uploadCategoryImage = async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new AppError('Category not found.', 404));
  }

  if (!req.file) {
    return next(new AppError('Please upload an image.', 400));
  }

  // Delete old image from cloudinary
  if (category.image && category.image.publicId) {
    try {
      await cloudinary.uploader.destroy(category.image.publicId);
    } catch (err) {
      console.error('Failed to delete old category image:', err.message);
    }
  }

  category.image = {
    url: req.file.path,
    publicId: req.file.filename,
  };
  await category.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Category image uploaded successfully.',
    data: { image: category.image },
  });
};
