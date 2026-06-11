const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1'],
    default: 1,
  },
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative'],
  },
  discountPrice: {
    type: Number,
    default: 0,
  },
});

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    items: [cartItemSchema],
    couponCode: {
      type: String,
      trim: true,
      uppercase: true,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
    },
    shippingCost: {
      type: Number,
      default: 0,
      min: 0,
    },
    tax: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─── Methods: Calculate Totals ─────────────────────────────────────────────
cartSchema.methods.calculateTotals = function () {
  const TAX_RATE = 0.08; // 8% tax
  const FREE_SHIPPING_THRESHOLD = 100;
  const SHIPPING_COST = 9.99;

  // Calculate subtotal using effective prices
  const subtotal = this.items.reduce((acc, item) => {
    const effectivePrice = item.discountPrice > 0 ? item.discountPrice : item.price;
    return acc + effectivePrice * item.quantity;
  }, 0);

  // Apply coupon discount
  const discountedSubtotal = Math.max(0, subtotal - this.discount);

  // Calculate shipping
  this.shippingCost = discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;

  // Calculate tax
  this.tax = parseFloat((discountedSubtotal * TAX_RATE).toFixed(2));

  // Calculate total
  this.totalAmount = parseFloat(
    (discountedSubtotal + this.shippingCost + this.tax).toFixed(2)
  );

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    discount: this.discount,
    discountedSubtotal: parseFloat(discountedSubtotal.toFixed(2)),
    shippingCost: this.shippingCost,
    tax: this.tax,
    totalAmount: this.totalAmount,
  };
};

// ─── Virtual: Item Count ───────────────────────────────────────────────────
cartSchema.virtual('itemCount').get(function () {
  return this.items.reduce((acc, item) => acc + item.quantity, 0);
});

module.exports = mongoose.model('Cart', cartSchema);
