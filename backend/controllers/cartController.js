const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { AppError } = require('../middleware/errorHandler');

// ─── Sample Coupon Codes ───────────────────────────────────────────────────
const COUPONS = {
  WELCOME10: { discount: 10, type: 'percent', minOrder: 0 },
  SAVE20: { discount: 20, type: 'percent', minOrder: 50 },
  FLAT15: { discount: 15, type: 'flat', minOrder: 30 },
  SUMMER25: { discount: 25, type: 'percent', minOrder: 100 },
  FREESHIP: { discount: 0, type: 'shipping', minOrder: 0 },
};

// ─── Get Cart ──────────────────────────────────────────────────────────────
exports.getCart = async (req, res, next) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate({
    path: 'items.product',
    select: 'name slug images price discountPrice discountPercent stock isActive',
  });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  // Remove items for inactive/deleted products
  if (cart.items.length > 0) {
    const validItems = cart.items.filter(
      (item) => item.product && item.product.isActive && item.product.stock > 0
    );

    if (validItems.length !== cart.items.length) {
      cart.items = validItems;
      cart.calculateTotals();
      await cart.save();
    }
  }

  const totals = cart.calculateTotals();

  res.status(200).json({
    success: true,
    data: cart,
    totals,
  });
};

// ─── Add To Cart ───────────────────────────────────────────────────────────
exports.addToCart = async (req, res, next) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return next(new AppError('Product ID is required.', 400));
  }

  const qty = parseInt(quantity);
  if (qty < 1) {
    return next(new AppError('Quantity must be at least 1.', 400));
  }

  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    return next(new AppError('Product not found or unavailable.', 404));
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  // Check if product already in cart
  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  if (existingItemIndex > -1) {
    const newQuantity = cart.items[existingItemIndex].quantity + qty;

    if (newQuantity > product.stock) {
      return next(
        new AppError(`Cannot add more items. Only ${product.stock} in stock.`, 400)
      );
    }
    cart.items[existingItemIndex].quantity = newQuantity;
  } else {
    if (qty > product.stock) {
      return next(
        new AppError(`Cannot add ${qty} items. Only ${product.stock} in stock.`, 400)
      );
    }

    cart.items.push({
      product: productId,
      quantity: qty,
      price: product.price,
      discountPrice: product.discountPrice || 0,
    });
  }

  cart.calculateTotals();
  await cart.save();

  await cart.populate({
    path: 'items.product',
    select: 'name slug images price discountPrice stock',
  });

  res.status(200).json({
    success: true,
    message: 'Item added to cart.',
    data: cart,
    totals: cart.calculateTotals(),
  });
};

// ─── Update Cart Item ──────────────────────────────────────────────────────
exports.updateCartItem = async (req, res, next) => {
  const { quantity } = req.body;
  const { itemId } = req.params;

  if (!quantity || parseInt(quantity) < 1) {
    return next(new AppError('Quantity must be at least 1.', 400));
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return next(new AppError('Cart not found.', 404));
  }

  const item = cart.items.id(itemId);
  if (!item) {
    return next(new AppError('Item not found in cart.', 404));
  }

  // Check product stock
  const product = await Product.findById(item.product);
  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  if (parseInt(quantity) > product.stock) {
    return next(
      new AppError(`Cannot set quantity to ${quantity}. Only ${product.stock} in stock.`, 400)
    );
  }

  item.quantity = parseInt(quantity);
  item.price = product.price;
  item.discountPrice = product.discountPrice || 0;

  cart.calculateTotals();
  await cart.save();

  await cart.populate({
    path: 'items.product',
    select: 'name slug images price discountPrice stock',
  });

  res.status(200).json({
    success: true,
    message: 'Cart updated.',
    data: cart,
    totals: cart.calculateTotals(),
  });
};

// ─── Remove From Cart ──────────────────────────────────────────────────────
exports.removeFromCart = async (req, res, next) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return next(new AppError('Cart not found.', 404));
  }

  const item = cart.items.id(req.params.itemId);
  if (!item) {
    return next(new AppError('Item not found in cart.', 404));
  }

  item.deleteOne();
  cart.calculateTotals();
  await cart.save();

  res.status(200).json({
    success: true,
    message: 'Item removed from cart.',
    data: cart,
    totals: cart.calculateTotals(),
  });
};

// ─── Clear Cart ────────────────────────────────────────────────────────────
exports.clearCart = async (req, res, next) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return next(new AppError('Cart not found.', 404));
  }

  cart.items = [];
  cart.couponCode = undefined;
  cart.discount = 0;
  cart.calculateTotals();
  await cart.save();

  res.status(200).json({
    success: true,
    message: 'Cart cleared.',
    data: cart,
  });
};

// ─── Apply Coupon ──────────────────────────────────────────────────────────
exports.applyCoupon = async (req, res, next) => {
  const { couponCode } = req.body;

  if (!couponCode) {
    return next(new AppError('Please provide a coupon code.', 400));
  }

  const coupon = COUPONS[couponCode.toUpperCase()];
  if (!coupon) {
    return next(new AppError('Invalid coupon code.', 400));
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart || cart.items.length === 0) {
    return next(new AppError('Your cart is empty.', 400));
  }

  // Calculate current subtotal
  const subtotal = cart.items.reduce((acc, item) => {
    const price = item.discountPrice > 0 ? item.discountPrice : item.price;
    return acc + price * item.quantity;
  }, 0);

  if (subtotal < coupon.minOrder) {
    return next(
      new AppError(
        `This coupon requires a minimum order of $${coupon.minOrder.toFixed(2)}.`,
        400
      )
    );
  }

  // Apply discount
  if (coupon.type === 'percent') {
    cart.discount = parseFloat(((subtotal * coupon.discount) / 100).toFixed(2));
  } else if (coupon.type === 'flat') {
    cart.discount = Math.min(coupon.discount, subtotal);
  } else if (coupon.type === 'shipping') {
    cart.shippingCost = 0;
    cart.discount = 0;
  }

  cart.couponCode = couponCode.toUpperCase();
  cart.calculateTotals();

  if (coupon.type === 'shipping') {
    cart.shippingCost = 0;
  }

  await cart.save();

  res.status(200).json({
    success: true,
    message: `Coupon "${couponCode.toUpperCase()}" applied successfully!`,
    discount: cart.discount,
    totals: cart.calculateTotals(),
  });
};
