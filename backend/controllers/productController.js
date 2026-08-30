const Product = require('../models/Product');
const Category = require('../models/Category');
const Review = require('../models/Review');
const { AppError } = require('../middleware/errorHandler');
const APIFeatures = require('../utils/apiFeatures');
const cloudinary = require('../config/cloudinary');

// ─── Get All Products ──────────────────────────────────────────────────────
exports.getAllProducts = async (req, res, next) => {
  console.log('--- getAllProducts START ---');
  console.log('Original req.query:', req.query);
  
  let categoryFilter = {};
  if (req.query.category) {
    const category = await Category.findOne({
      $or: [
        { name: { $regex: new RegExp(`^${req.query.category}$`, 'i') } },
        { slug: req.query.category.toLowerCase() }
      ]
    });
    
    if (category) {
      categoryFilter = { category: category._id };
      req.query.category = category._id.toString(); // Update for APIFeatures
      console.log('Found category:', category.name, 'ID:', category._id);
    } else {
      console.log('Category NOT found for query:', req.query.category);
      return res.status(200).json({
        success: true,
        count: 0,
        total: 0,
        totalPages: 0,
        currentPage: 1,
        data: [],
      });
    }
  }

  console.log('Final categoryFilter:', categoryFilter);

  // Build base query with active products only
  const baseQuery = Product.find({ isActive: true, ...categoryFilter });

  const features = new APIFeatures(baseQuery, req.query)
    .filter()
    .search()
    .sort()
    .limitFields()
    .paginate();

  const [products, totalCount] = await Promise.all([
    features.query.populate('category', 'name slug').populate('seller', 'name'),
    Product.countDocuments({ isActive: true, ...categoryFilter }),
  ]);

  console.log('Returning products count:', products.length);

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;

  res.status(200).json({
    success: true,
    count: products.length,
    total: totalCount,
    totalPages: Math.ceil(totalCount / limit),
    currentPage: page,
    data: products,
  });
};

// ─── Get Product by Slug ───────────────────────────────────────────────────
exports.getProduct = async (req, res, next) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true })
    .populate('category', 'name slug parent')
    .populate('seller', 'name email');

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  // Get limited reviews for this product
  const reviews = await Review.find({ product: product._id, isApproved: true })
    .populate('user', 'name avatar')
    .sort('-createdAt')
    .limit(5);

  res.status(200).json({
    success: true,
    data: { ...product.toJSON(), recentReviews: reviews },
  });
};

// ─── Create Product ────────────────────────────────────────────────────────
exports.createProduct = async (req, res, next) => {
  // Attach seller as the current user
  req.body.seller = req.user._id;

  // Verify category exists
  const category = await Category.findById(req.body.category);
  if (!category) {
    return next(new AppError('Category not found.', 404));
  }

  const product = await Product.create(req.body);
  await product.populate('category', 'name slug');

  res.status(201).json({
    success: true,
    message: 'Product created successfully.',
    data: product,
  });
};

// ─── Update Product ────────────────────────────────────────────────────────
exports.updateProduct = async (req, res, next) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  // Sellers can only update their own products
  if (req.user.role === 'seller' && product.seller.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to update this product.', 403));
  }

  // Prevent changing seller or sku directly
  delete req.body.seller;
  delete req.body.sku;

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('category', 'name slug');

  res.status(200).json({
    success: true,
    message: 'Product updated successfully.',
    data: product,
  });
};

// ─── Delete Product ────────────────────────────────────────────────────────
exports.deleteProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  // Sellers can only delete their own products
  if (req.user.role === 'seller' && product.seller.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to delete this product.', 403));
  }

  // Delete all images from cloudinary
  if (product.images && product.images.length > 0) {
    const deletePromises = product.images.map((img) =>
      img.publicId ? cloudinary.uploader.destroy(img.publicId).catch(console.error) : Promise.resolve()
    );
    await Promise.all(deletePromises);
  }

  // Soft delete (set isActive to false)
  await Product.findByIdAndUpdate(req.params.id, { isActive: false });

  // Also delete all associated reviews
  await Review.deleteMany({ product: req.params.id });

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully.',
  });
};

// ─── Upload Product Images ─────────────────────────────────────────────────
exports.uploadProductImages = async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  if (req.user.role === 'seller' && product.seller.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to update this product.', 403));
  }

  if (!req.files || req.files.length === 0) {
    return next(new AppError('Please upload at least one image.', 400));
  }

  const newImages = req.files.map((file) => ({
    url: file.path,
    publicId: file.filename,
    alt: product.name,
  }));

  product.images.push(...newImages);

  if (product.images.length > 10) {
    return next(new AppError('Maximum 10 images allowed per product.', 400));
  }

  await product.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Images uploaded successfully.',
    data: product.images,
  });
};

// ─── Delete Product Image ──────────────────────────────────────────────────
exports.deleteProductImage = async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  if (req.user.role === 'seller' && product.seller.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to update this product.', 403));
  }

  const { publicId } = req.body;
  if (!publicId) {
    return next(new AppError('Please provide the image public ID.', 400));
  }

  // Remove from cloudinary
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error('Cloudinary delete failed:', err.message);
  }

  // Remove from product
  product.images = product.images.filter((img) => img.publicId !== publicId);
  await product.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Image deleted successfully.',
    data: product.images,
  });
};

// ─── Get Featured Products ─────────────────────────────────────────────────
exports.getFeaturedProducts = async (req, res, next) => {
  const limit = parseInt(req.query.limit) || 8;

  const products = await Product.find({ isFeatured: true, isActive: true })
    .populate('category', 'name slug')
    .sort('-createdAt')
    .limit(limit);

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
};

// ─── Get Related Products ──────────────────────────────────────────────────
exports.getRelatedProducts = async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  const limit = parseInt(req.query.limit) || 4;

  const relatedProducts = await Product.find({
    category: product.category,
    _id: { $ne: product._id },
    isActive: true,
  })
    .populate('category', 'name slug')
    .sort('-ratings')
    .limit(limit);

  res.status(200).json({
    success: true,
    count: relatedProducts.length,
    data: relatedProducts,
  });
};

// ─── Get Top Selling Products ──────────────────────────────────────────────
exports.getTopSellingProducts = async (req, res, next) => {
  const limit = parseInt(req.query.limit) || 10;

  const products = await Product.find({ isActive: true })
    .populate('category', 'name slug')
    .sort('-totalSold -ratings')
    .limit(limit);

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
};

// ─── Search Products ───────────────────────────────────────────────────────
exports.searchProducts = async (req, res, next) => {
  const { q, page = 1, limit = 12 } = req.query;

  if (!q || q.trim().length < 2) {
    return next(new AppError('Search query must be at least 2 characters.', 400));
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const searchQuery = {
    isActive: true,
    $or: [
      { $text: { $search: q } },
      { name: { $regex: q, $options: 'i' } },
      { tags: { $in: [new RegExp(q, 'i')] } },
    ],
  };

  const [products, total] = await Promise.all([
    Product.find(searchQuery)
      .populate('category', 'name slug')
      .sort({ score: { $meta: 'textScore' }, ratings: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    Product.countDocuments(searchQuery),
  ]);

  res.status(200).json({
    success: true,
    query: q,
    count: products.length,
    total,
    totalPages: Math.ceil(total / parseInt(limit)),
    currentPage: parseInt(page),
    data: products,
  });
};
