const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const { AppError } = require('../middleware/errorHandler');
const generateOrderNumber = require('../utils/generateOrderNumber');
const { sendEmail } = require('../utils/sendEmail');

// ─── Create Order ──────────────────────────────────────────────────────────
exports.createOrder = async (req, res, next) => {
  const { shippingAddress, paymentMethod, couponCode, notes } = req.body;

  // Get user's cart
  const cart = await Cart.findOne({ user: req.user._id }).populate({
    path: 'items.product',
    select: 'name slug images price discountPrice stock isActive sku',
  });

  if (!cart || cart.items.length === 0) {
    return next(new AppError('Your cart is empty. Please add items before placing an order.', 400));
  }

  // Validate all items and check stock
  const orderItems = [];
  const stockUpdates = [];

  for (const item of cart.items) {
    const product = item.product;

    if (!product || !product.isActive) {
      return next(new AppError(`Product "${item.product?.name || 'Unknown'}" is no longer available.`, 400));
    }

    if (product.stock < item.quantity) {
      return next(
        new AppError(
          `Insufficient stock for "${product.name}". Available: ${product.stock}, Requested: ${item.quantity}`,
          400
        )
      );
    }

    const effectivePrice = item.discountPrice > 0 ? item.discountPrice : item.price;

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || '',
      price: effectivePrice,
      quantity: item.quantity,
      sku: product.sku,
    });

    stockUpdates.push({
      id: product._id,
      newStock: product.stock - item.quantity,
      qty: item.quantity,
    });
  }

  // Calculate totals
  const totals = cart.calculateTotals();

  // Create order
  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice: totals.subtotal,
    shippingPrice: totals.shippingCost,
    taxPrice: totals.tax,
    discountAmount: totals.discount,
    couponCode: cart.couponCode || couponCode,
    totalPrice: totals.totalAmount,
    notes,
    statusHistory: [{ status: 'pending', note: 'Order placed', updatedBy: req.user._id }],
  });

  // Deduct inventory
  await Promise.all(
    stockUpdates.map(({ id, newStock, qty }) =>
      Product.findByIdAndUpdate(id, {
        $inc: { stock: -qty, totalSold: qty },
      })
    )
  );

  // Clear cart
  cart.items = [];
  cart.couponCode = undefined;
  cart.discount = 0;
  cart.calculateTotals();
  await cart.save();

  // Send confirmation email (non-blocking)
  try {
    await sendEmail({
      to: req.user.email,
      template: 'orderConfirmation',
      templateData: [req.user.name, order],
    });
  } catch (emailError) {
    console.error('Order confirmation email failed:', emailError.message);
  }

  await order.populate('user', 'name email');

  res.status(201).json({
    success: true,
    message: 'Order placed successfully.',
    data: order,
  });
};

// ─── Get My Orders ─────────────────────────────────────────────────────────
exports.getMyOrders = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { user: req.user._id };
  if (req.query.status) filter.status = req.query.status;

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort('-createdAt')
      .skip(skip)
      .limit(limit)
      .select('-statusHistory'),
    Order.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: orders.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    data: orders,
  });
};

// ─── Get Order by ID ───────────────────────────────────────────────────────
exports.getOrderById = async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate('user', 'name email phone')
    .populate('items.product', 'name slug images');

  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  // Users can only view their own orders
  if (req.user.role !== 'admin' && order.user._id.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to view this order.', 403));
  }

  res.status(200).json({
    success: true,
    data: order,
  });
};

// ─── Cancel Order ──────────────────────────────────────────────────────────
exports.cancelOrder = async (req, res, next) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  if (order.user.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to cancel this order.', 403));
  }

  if (!['pending', 'processing'].includes(order.status)) {
    return next(
      new AppError(
        `Order cannot be cancelled. Current status: ${order.status}. Only pending or processing orders can be cancelled.`,
        400
      )
    );
  }

  order.status = 'cancelled';
  order.cancelReason = req.body.reason || 'Cancelled by customer';
  order.cancelledAt = new Date();
  order.statusHistory.push({
    status: 'cancelled',
    note: req.body.reason || 'Cancelled by customer',
    updatedBy: req.user._id,
  });

  await order.save();

  // Restore stock
  await Promise.all(
    order.items.map((item) =>
      Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity, totalSold: -item.quantity },
      })
    )
  );

  res.status(200).json({
    success: true,
    message: 'Order cancelled successfully.',
    data: order,
  });
};

// ─── Update Order Status (Admin) ───────────────────────────────────────────
exports.updateOrderStatus = async (req, res, next) => {
  const { status, trackingNumber, note } = req.body;

  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
  if (!validStatuses.includes(status)) {
    return next(new AppError('Invalid status.', 400));
  }

  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  order.status = status;

  if (trackingNumber) order.trackingNumber = trackingNumber;

  if (status === 'delivered') {
    order.isDelivered = true;
    order.deliveredAt = new Date();
  }

  if (status === 'processing' && !order.isPaid && order.paymentMethod === 'cod') {
    // COD orders can be processed without payment
  }

  order.statusHistory.push({
    status,
    note: note || `Status updated to ${status}`,
    updatedBy: req.user._id,
  });

  await order.save();

  // Send status update email
  try {
    await sendEmail({
      to: order.user.email,
      template: 'orderStatusUpdate',
      templateData: [order.user.name, order, status],
    });
  } catch (emailError) {
    console.error('Order status email failed:', emailError.message);
  }

  res.status(200).json({
    success: true,
    message: `Order status updated to "${status}".`,
    data: order,
  });
};

// ─── Get All Orders (Admin) ────────────────────────────────────────────────
exports.getAllOrders = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.isPaid) filter.isPaid = req.query.isPaid === 'true';
  if (req.query.paymentMethod) filter.paymentMethod = req.query.paymentMethod;

  // Date range filter
  if (req.query.startDate || req.query.endDate) {
    filter.createdAt = {};
    if (req.query.startDate) filter.createdAt.$gte = new Date(req.query.startDate);
    if (req.query.endDate) filter.createdAt.$lte = new Date(req.query.endDate);
  }

  const sortField = req.query.sort || '-createdAt';

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate('user', 'name email')
      .sort(sortField)
      .skip(skip)
      .limit(limit)
      .select('-statusHistory'),
    Order.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: orders.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    data: orders,
  });
};

// ─── Get Order Stats (Admin) ───────────────────────────────────────────────
exports.getOrderStats = async (req, res, next) => {
  const stats = await Order.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        revenue: { $sum: '$totalPrice' },
      },
    },
  ]);

  const totalRevenue = await Order.aggregate([
    { $match: { isPaid: true } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      byStatus: stats,
      totalRevenue: totalRevenue[0]?.total || 0,
    },
  });
};
