const mongoose = require('mongoose');
const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Review = require('../models/Review');
const { AppError } = require('../middleware/errorHandler');

// ─── Get Dashboard Stats ───────────────────────────────────────────────────
exports.getDashboardStats = async (req, res, next) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  const [
    totalOrders,
    totalCustomers,
    totalProducts,
    totalRevenue,
    monthlyOrders,
    lastMonthOrders,
    monthlyRevenue,
    lastMonthRevenue,
    orderStatusDistribution,
    recentOrders,
    lowStockProducts,
    topProducts,
    monthlyRevenueChart,
  ] = await Promise.all([
    Order.countDocuments(),
    User.countDocuments({ role: 'customer' }),
    Product.countDocuments({ isActive: true }),
    Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]),
    Order.countDocuments({ createdAt: { $gte: startOfMonth } }),
    Order.countDocuments({ createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),
    Order.aggregate([
      { $match: { isPaid: true, createdAt: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]),
    Order.aggregate([
      { $match: { isPaid: true, createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]),
    Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Order.find()
      .populate('user', 'name email')
      .sort('-createdAt')
      .limit(5)
      .select('orderNumber user totalPrice status createdAt paymentMethod'),
    Product.find({ isActive: true, stock: { $lt: 10 } })
      .select('name sku stock images price')
      .sort('stock')
      .limit(10),
    Product.find({ isActive: true })
      .sort('-totalSold')
      .limit(5)
      .select('name images price totalSold ratings'),
    Order.aggregate([
      {
        $match: {
          isPaid: true,
          createdAt: { $gte: new Date(now.getFullYear(), now.getMonth() - 11, 1) },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          revenue: { $sum: '$totalPrice' },
          orders: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]),
  ]);

  const totalRevenueAmount = totalRevenue[0]?.total || 0;
  const monthlyRevenueAmount = monthlyRevenue[0]?.total || 0;
  const lastMonthRevenueAmount = lastMonthRevenue[0]?.total || 0;

  // Calculate growth percentages
  const revenueGrowth =
    lastMonthRevenueAmount > 0
      ? (((monthlyRevenueAmount - lastMonthRevenueAmount) / lastMonthRevenueAmount) * 100).toFixed(1)
      : monthlyRevenueAmount > 0
      ? 100
      : 0;

  const ordersGrowth =
    lastMonthOrders > 0
      ? (((monthlyOrders - lastMonthOrders) / lastMonthOrders) * 100).toFixed(1)
      : monthlyOrders > 0
      ? 100
      : 0;

  res.status(200).json({
    success: true,
    data: {
      summary: {
        totalOrders,
        totalCustomers,
        totalProducts,
        totalRevenue: totalRevenueAmount,
        monthlyOrders,
        monthlyRevenue: monthlyRevenueAmount,
        revenueGrowth: parseFloat(revenueGrowth),
        ordersGrowth: parseFloat(ordersGrowth),
      },
      orderStatusDistribution,
      recentOrders,
      lowStockProducts,
      topProducts,
      monthlyRevenueChart,
    },
  });
};

// ─── Get Revenue Analytics ─────────────────────────────────────────────────
exports.getRevenueAnalytics = async (req, res, next) => {
  const { period = 'monthly', year = new Date().getFullYear() } = req.query;

  let groupBy, dateMatch;

  if (period === 'daily') {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    dateMatch = { $gte: startDate };
    groupBy = {
      year: { $year: '$createdAt' },
      month: { $month: '$createdAt' },
      day: { $dayOfMonth: '$createdAt' },
    };
  } else if (period === 'weekly') {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 84); // 12 weeks
    dateMatch = { $gte: startDate };
    groupBy = {
      year: { $year: '$createdAt' },
      week: { $week: '$createdAt' },
    };
  } else {
    // Monthly - default
    dateMatch = {
      $gte: new Date(parseInt(year), 0, 1),
      $lte: new Date(parseInt(year), 11, 31),
    };
    groupBy = {
      year: { $year: '$createdAt' },
      month: { $month: '$createdAt' },
    };
  }

  const analytics = await Order.aggregate([
    { $match: { isPaid: true, createdAt: dateMatch } },
    {
      $group: {
        _id: groupBy,
        revenue: { $sum: '$totalPrice' },
        orders: { $sum: 1 },
        avgOrderValue: { $avg: '$totalPrice' },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1, '_id.week': 1 } },
  ]);

  res.status(200).json({
    success: true,
    period,
    data: analytics,
  });
};

// ─── Get All Users (Admin) ─────────────────────────────────────────────────
exports.getAllUsers = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';
  if (req.query.search) {
    filter.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { email: { $regex: req.query.search, $options: 'i' } },
    ];
  }

  const [users, total] = await Promise.all([
    User.find(filter)
      .sort('-createdAt')
      .skip(skip)
      .limit(limit)
      .select('-password -refreshToken -passwordResetToken -passwordResetExpire'),
    User.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    data: users,
  });
};

// ─── Update User Role ──────────────────────────────────────────────────────
exports.updateUserRole = async (req, res, next) => {
  const { role } = req.body;

  if (!['customer', 'admin', 'seller'].includes(role)) {
    return next(new AppError('Invalid role. Must be customer, admin, or seller.', 400));
  }

  // Prevent removing the last admin
  if (role !== 'admin') {
    const adminCount = await User.countDocuments({ role: 'admin' });
    const targetUser = await User.findById(req.params.id);
    if (targetUser.role === 'admin' && adminCount <= 1) {
      return next(new AppError('Cannot change role. This is the last admin account.', 400));
    }
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true, runValidators: true }
  ).select('-password -refreshToken');

  if (!user) {
    return next(new AppError('User not found.', 404));
  }

  res.status(200).json({
    success: true,
    message: `User role updated to "${role}".`,
    data: user,
  });
};

// ─── Toggle User Active Status ─────────────────────────────────────────────
exports.toggleUserActive = async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new AppError('User not found.', 404));
  }

  // Prevent deactivating yourself
  if (user._id.toString() === req.user._id.toString()) {
    return next(new AppError('Cannot deactivate your own account.', 400));
  }

  user.isActive = !user.isActive;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: `User account ${user.isActive ? 'activated' : 'deactivated'} successfully.`,
    data: { isActive: user.isActive },
  });
};

// ─── Delete User ───────────────────────────────────────────────────────────
exports.deleteUser = async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new AppError('User not found.', 404));
  }

  if (user._id.toString() === req.user._id.toString()) {
    return next(new AppError('Cannot delete your own account.', 400));
  }

  if (user.role === 'admin') {
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount <= 1) {
      return next(new AppError('Cannot delete the last admin account.', 400));
    }
  }

  await user.deleteOne();

  res.status(200).json({
    success: true,
    message: 'User deleted successfully.',
  });
};

// ─── Get Admin Products with Stock Alerts ─────────────────────────────────
exports.getAdminProducts = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) {
    filter.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { sku: { $regex: req.query.search, $options: 'i' } },
    ];
  }
  if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';
  if (req.query.lowStock === 'true') filter.stock = { $lt: 10 };

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .populate('seller', 'name email')
      .sort(req.query.sort || '-createdAt')
      .skip(skip)
      .limit(limit),
    Product.countDocuments(filter),
  ]);

  // Add stock alert levels
  const productsWithAlerts = products.map((p) => ({
    ...p.toJSON(),
    stockAlert: p.stock === 0 ? 'out_of_stock' : p.stock < 5 ? 'critical' : p.stock < 10 ? 'low' : 'ok',
  }));

  res.status(200).json({
    success: true,
    count: productsWithAlerts.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    data: productsWithAlerts,
  });
};
