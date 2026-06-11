const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const { AppError } = require('../middleware/errorHandler');

// ─── Create Stripe Payment Intent ─────────────────────────────────────────
exports.createStripePaymentIntent = async (req, res, next) => {
  const { orderId } = req.body;

  if (!orderId) {
    return next(new AppError('Order ID is required.', 400));
  }

  const order = await Order.findById(orderId);
  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  if (order.user.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to pay for this order.', 403));
  }

  if (order.isPaid) {
    return next(new AppError('Order has already been paid.', 400));
  }

  if (order.status === 'cancelled') {
    return next(new AppError('Cannot pay for a cancelled order.', 400));
  }

  // Create payment intent with Stripe
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(order.totalPrice * 100), // Convert to cents
    currency: 'usd',
    metadata: {
      orderId: order._id.toString(),
      orderNumber: order.orderNumber,
      userId: req.user._id.toString(),
    },
    description: `Payment for order ${order.orderNumber}`,
    receipt_email: req.user.email,
  });

  // Create or update payment record
  let payment = await Payment.findOne({ order: orderId });
  if (!payment) {
    payment = await Payment.create({
      order: orderId,
      user: req.user._id,
      amount: order.totalPrice,
      currency: 'usd',
      method: 'stripe',
      stripePaymentIntentId: paymentIntent.id,
      status: 'pending',
    });
  } else {
    payment.stripePaymentIntentId = paymentIntent.id;
    payment.status = 'pending';
    await payment.save();
  }

  res.status(200).json({
    success: true,
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
    amount: order.totalPrice,
    currency: 'usd',
  });
};

// ─── Confirm Payment ───────────────────────────────────────────────────────
exports.confirmPayment = async (req, res, next) => {
  const { orderId, paymentIntentId, paymentMethodId } = req.body;

  const order = await Order.findById(orderId);
  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  if (order.user.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized.', 403));
  }

  // Verify with Stripe
  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

  if (paymentIntent.status !== 'succeeded') {
    return next(new AppError(`Payment not completed. Status: ${paymentIntent.status}`, 400));
  }

  // Update order
  order.isPaid = true;
  order.paidAt = new Date();
  order.status = 'processing';
  order.paymentResult = {
    id: paymentIntent.id,
    status: paymentIntent.status,
    updateTime: new Date().toISOString(),
    emailAddress: req.user.email,
  };
  order.statusHistory.push({
    status: 'processing',
    note: 'Payment confirmed',
    updatedBy: req.user._id,
  });
  await order.save();

  // Update payment record
  await Payment.findOneAndUpdate(
    { order: orderId },
    {
      transactionId: paymentIntent.id,
      status: 'completed',
    }
  );

  res.status(200).json({
    success: true,
    message: 'Payment confirmed. Your order is being processed.',
    data: order,
  });
};

// ─── Stripe Webhook ────────────────────────────────────────────────────────
exports.stripeWebhook = async (req, res, next) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Stripe webhook signature verification failed:', err.message);
    return res.status(400).json({ error: `Webhook error: ${err.message}` });
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object;
        const { orderId } = paymentIntent.metadata;

        if (orderId) {
          const order = await Order.findById(orderId);
          if (order && !order.isPaid) {
            order.isPaid = true;
            order.paidAt = new Date();
            order.status = 'processing';
            order.paymentResult = {
              id: paymentIntent.id,
              status: 'succeeded',
              updateTime: new Date().toISOString(),
            };
            order.statusHistory.push({
              status: 'processing',
              note: 'Payment succeeded via webhook',
            });
            await order.save();

            await Payment.findOneAndUpdate(
              { stripePaymentIntentId: paymentIntent.id },
              { status: 'completed', transactionId: paymentIntent.id }
            );
          }
        }
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object;
        const { orderId } = paymentIntent.metadata;

        if (orderId) {
          await Payment.findOneAndUpdate(
            { stripePaymentIntentId: paymentIntent.id },
            {
              status: 'failed',
              failureReason: paymentIntent.last_payment_error?.message || 'Payment failed',
            }
          );
        }
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object;
        await Payment.findOneAndUpdate(
          { stripePaymentIntentId: charge.payment_intent },
          { status: 'refunded', refundedAt: new Date() }
        );
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.status(200).json({ received: true });
  } catch (err) {
    console.error('Webhook processing error:', err);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
};

// ─── Get Payment Status ────────────────────────────────────────────────────
exports.getPaymentStatus = async (req, res, next) => {
  const payment = await Payment.findOne({ order: req.params.orderId })
    .populate('order', 'orderNumber totalPrice status')
    .populate('user', 'name email');

  if (!payment) {
    return next(new AppError('Payment record not found.', 404));
  }

  if (
    payment.user._id.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    return next(new AppError('Not authorized to view this payment.', 403));
  }

  res.status(200).json({
    success: true,
    data: payment,
  });
};

// ─── Process Refund (Admin) ────────────────────────────────────────────────
exports.processRefund = async (req, res, next) => {
  const { orderId, reason, amount } = req.body;

  const order = await Order.findById(orderId);
  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  if (!order.isPaid) {
    return next(new AppError('Cannot refund an unpaid order.', 400));
  }

  const payment = await Payment.findOne({ order: orderId });
  if (!payment) {
    return next(new AppError('Payment record not found.', 404));
  }

  if (payment.status === 'refunded') {
    return next(new AppError('This payment has already been refunded.', 400));
  }

  const refundAmount = amount ? Math.round(parseFloat(amount) * 100) : undefined; // undefined = full refund

  // Process refund with Stripe
  const refund = await stripe.refunds.create({
    payment_intent: payment.stripePaymentIntentId,
    amount: refundAmount,
    reason: 'requested_by_customer',
    metadata: {
      orderId: orderId,
      adminId: req.user._id.toString(),
      reason: reason || 'Refund requested',
    },
  });

  const refundedAmt = refund.amount / 100;

  // Update payment
  payment.status = refundedAmt >= payment.amount ? 'refunded' : 'partially_refunded';
  payment.refundAmount = refundedAmt;
  payment.refundReason = reason || 'Refund requested by admin';
  payment.refundedAt = new Date();
  await payment.save();

  // Update order
  order.status = 'refunded';
  order.statusHistory.push({
    status: 'refunded',
    note: `Refund of $${refundedAmt.toFixed(2)} processed. Reason: ${reason || 'N/A'}`,
    updatedBy: req.user._id,
  });
  await order.save();

  res.status(200).json({
    success: true,
    message: `Refund of $${refundedAmt.toFixed(2)} processed successfully.`,
    data: { payment, refund },
  });
};
