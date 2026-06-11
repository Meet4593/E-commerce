const Wishlist = require('../models/Wishlist');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { AppError } = require('../middleware/errorHandler');

// ─── Get Wishlist ──────────────────────────────────────────────────────────
exports.getWishlist = async (req, res, next) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id }).populate({
    path: 'products.product',
    select: 'name slug images price discountPrice discountPercent ratings numReviews stock isActive',
  });

  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user._id, products: [] });
  }

  // Filter out deleted/inactive products
  wishlist.products = wishlist.products.filter(
    (item) => item.product && item.product.isActive
  );

  res.status(200).json({
    success: true,
    count: wishlist.products.length,
    data: wishlist,
  });
};

// ─── Add To Wishlist ───────────────────────────────────────────────────────
exports.addToWishlist = async (req, res, next) => {
  const { productId } = req.body;

  if (!productId) {
    return next(new AppError('Product ID is required.', 400));
  }

  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    return next(new AppError('Product not found.', 404));
  }

  let wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user._id, products: [] });
  }

  // Check if already in wishlist
  const alreadyInWishlist = wishlist.products.some(
    (item) => item.product.toString() === productId
  );

  if (alreadyInWishlist) {
    return res.status(200).json({
      success: true,
      message: 'Product is already in your wishlist.',
      data: wishlist,
    });
  }

  wishlist.products.push({ product: productId });
  await wishlist.save();

  await wishlist.populate({
    path: 'products.product',
    select: 'name slug images price discountPrice ratings stock',
  });

  res.status(200).json({
    success: true,
    message: 'Product added to wishlist.',
    data: wishlist,
  });
};

// ─── Remove From Wishlist ──────────────────────────────────────────────────
exports.removeFromWishlist = async (req, res, next) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id });

  if (!wishlist) {
    return next(new AppError('Wishlist not found.', 404));
  }

  const productIndex = wishlist.products.findIndex(
    (item) => item.product.toString() === req.params.productId
  );

  if (productIndex === -1) {
    return next(new AppError('Product not found in wishlist.', 404));
  }

  wishlist.products.splice(productIndex, 1);
  await wishlist.save();

  res.status(200).json({
    success: true,
    message: 'Product removed from wishlist.',
    data: wishlist,
  });
};

// ─── Move To Cart ──────────────────────────────────────────────────────────
exports.moveToCart = async (req, res, next) => {
  const { productId } = req.params;

  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    return next(new AppError('Product not found or unavailable.', 404));
  }

  if (product.stock === 0) {
    return next(new AppError('Product is out of stock.', 400));
  }

  // Remove from wishlist
  const wishlist = await Wishlist.findOne({ user: req.user._id });
  if (wishlist) {
    wishlist.products = wishlist.products.filter(
      (item) => item.product.toString() !== productId
    );
    await wishlist.save();
  }

  // Add to cart
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  const existingItem = cart.items.find((item) => item.product.toString() === productId);
  if (existingItem) {
    if (existingItem.quantity < product.stock) {
      existingItem.quantity += 1;
    }
  } else {
    cart.items.push({
      product: productId,
      quantity: 1,
      price: product.price,
      discountPrice: product.discountPrice || 0,
    });
  }

  cart.calculateTotals();
  await cart.save();

  res.status(200).json({
    success: true,
    message: 'Product moved to cart.',
    data: { wishlist, cart },
  });
};

// ─── Clear Wishlist ────────────────────────────────────────────────────────
exports.clearWishlist = async (req, res, next) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id });

  if (!wishlist) {
    return next(new AppError('Wishlist not found.', 404));
  }

  wishlist.products = [];
  await wishlist.save();

  res.status(200).json({
    success: true,
    message: 'Wishlist cleared.',
    data: wishlist,
  });
};
