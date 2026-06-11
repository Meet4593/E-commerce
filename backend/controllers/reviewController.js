const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { AppError } = require('../middleware/errorHandler');

// ─── Get Product Reviews ───────────────────────────────────────────────────
exports.getProductReviews = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { product: req.params.productId, isApproved: true };
  if (req.query.rating) filter.rating = parseInt(req.query.rating);

  const sortOptions = {
    newest: '-createdAt',
    oldest: 'createdAt',
    helpful: '-helpfulVotes',
    highest: '-rating',
    lowest: 'rating',
  };
  const sortBy = sortOptions[req.query.sort] || '-createdAt';

  const [reviews, total] = await Promise.all([
    Review.find(filter)
      .populate('user', 'name avatar')
      .sort(sortBy)
      .skip(skip)
      .limit(limit),
    Review.countDocuments(filter),
  ]);

  // Rating distribution
  const ratingDistribution = await Review.aggregate([
    { $match: { product: require('mongoose').Types.ObjectId.createFromHexString(req.params.productId), isApproved: true } },
    { $group: { _id: '$rating', count: { $sum: 1 } } },
    { $sort: { _id: -1 } },
  ]);

  res.status(200).json({
    success: true,
    count: reviews.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    ratingDistribution,
    data: reviews,
  });
};

// ─── Add Review ────────────────────────────────────────────────────────────
exports.addReview = async (req, res, next) => {
  const { productId } = req.params;
  const { rating, title, comment, orderId } = req.body;

  // Verify product exists
  const product = await Product.findById(productId);
  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  // Check if already reviewed
  const existingReview = await Review.findOne({ user: req.user._id, product: productId });
  if (existingReview) {
    return next(new AppError('You have already reviewed this product.', 400));
  }

  // Verify purchase if orderId provided
  let isVerifiedPurchase = false;
  let verifiedOrderId = null;

  if (orderId) {
    const order = await Order.findOne({
      _id: orderId,
      user: req.user._id,
      'items.product': productId,
      status: 'delivered',
    });
    if (order) {
      isVerifiedPurchase = true;
      verifiedOrderId = order._id;
    }
  } else {
    // Auto-check if user has purchased this product
    const purchasedOrder = await Order.findOne({
      user: req.user._id,
      'items.product': productId,
      status: 'delivered',
    });
    if (purchasedOrder) {
      isVerifiedPurchase = true;
      verifiedOrderId = purchasedOrder._id;
    }
  }

  const review = await Review.create({
    user: req.user._id,
    product: productId,
    order: verifiedOrderId,
    rating,
    title,
    comment,
    isVerifiedPurchase,
  });

  await review.populate('user', 'name avatar');

  res.status(201).json({
    success: true,
    message: 'Review submitted successfully.',
    data: review,
  });
};

// ─── Update Review ─────────────────────────────────────────────────────────
exports.updateReview = async (req, res, next) => {
  const review = await Review.findById(req.params.reviewId);

  if (!review) {
    return next(new AppError('Review not found.', 404));
  }

  if (review.user.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to update this review.', 403));
  }

  const { rating, title, comment } = req.body;

  if (rating) review.rating = rating;
  if (title !== undefined) review.title = title;
  if (comment) review.comment = comment;

  await review.save();
  await review.populate('user', 'name avatar');

  res.status(200).json({
    success: true,
    message: 'Review updated successfully.',
    data: review,
  });
};

// ─── Delete Review ─────────────────────────────────────────────────────────
exports.deleteReview = async (req, res, next) => {
  const review = await Review.findById(req.params.reviewId);

  if (!review) {
    return next(new AppError('Review not found.', 404));
  }

  // Allow owner or admin to delete
  if (
    review.user.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    return next(new AppError('Not authorized to delete this review.', 403));
  }

  await review.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Review deleted successfully.',
  });
};

// ─── Mark Helpful ──────────────────────────────────────────────────────────
exports.markHelpful = async (req, res, next) => {
  const review = await Review.findById(req.params.reviewId);

  if (!review) {
    return next(new AppError('Review not found.', 404));
  }

  const userId = req.user._id.toString();
  const alreadyVoted = review.helpfulVotedBy.some((id) => id.toString() === userId);

  if (alreadyVoted) {
    // Remove vote
    review.helpfulVotedBy = review.helpfulVotedBy.filter((id) => id.toString() !== userId);
    review.helpfulVotes = Math.max(0, review.helpfulVotes - 1);
    await review.save();
    return res.status(200).json({ success: true, message: 'Vote removed.', helpfulVotes: review.helpfulVotes });
  } else {
    // Add vote
    review.helpfulVotedBy.push(req.user._id);
    review.helpfulVotes += 1;
    await review.save();
    return res.status(200).json({ success: true, message: 'Marked as helpful.', helpfulVotes: review.helpfulVotes });
  }
};
