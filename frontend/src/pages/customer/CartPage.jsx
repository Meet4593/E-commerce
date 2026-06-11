import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';

const MOCK_CART = [
  { id: 1, name: "Sony WH-1000XM5 Wireless Headphones", price: 348.00, quantity: 1, image: "https://picsum.photos/seed/1/200/200" },
  { id: 2, name: "Logitech MX Master 3S Wireless Mouse", price: 99.99, quantity: 2, image: "https://picsum.photos/seed/2/200/200" },
];

const CartPage = () => {
  const cartItems = MOCK_CART;
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16 pb-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your cart is empty</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Browse our products and find something you love!</p>
          <Link to="/products" className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors">
            Continue Shopping <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="hidden sm:grid grid-cols-6 gap-4 p-6 border-b border-gray-100 dark:border-gray-700 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <div className="col-span-3">Product</div>
                <div className="text-center">Price</div>
                <div className="text-center">Quantity</div>
                <div className="text-right">Total</div>
              </div>

              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {cartItems.map((item) => (
                  <motion.div layout key={item.id} className="p-6 sm:grid sm:grid-cols-6 gap-4 items-center flex flex-col sm:flex-row">
                    {/* Mobile: Product Info */}
                    <div className="col-span-3 flex items-center w-full sm:w-auto mb-4 sm:mb-0">
                      <img src={item.image} alt={item.name} className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-gray-100 dark:bg-gray-700" />
                      <div className="ml-4 flex-1">
                        <Link to={`/product/${item.id}`} className="font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 line-clamp-2">
                          {item.name}
                        </Link>
                        <button className="text-sm text-red-500 hover:text-red-700 flex items-center mt-2 font-medium">
                          <Trash2 className="w-4 h-4 mr-1" /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="hidden sm:block text-center font-medium text-gray-900 dark:text-gray-300">
                      ${item.price.toFixed(2)}
                    </div>

                    {/* Quantity */}
                    <div className="flex justify-between items-center w-full sm:w-auto sm:justify-center">
                      <span className="sm:hidden font-medium text-gray-500">Qty:</span>
                      <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700">
                        <button className="p-2 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400"><Minus className="w-4 h-4" /></button>
                        <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">{item.quantity}</span>
                        <button className="p-2 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400"><Plus className="w-4 h-4" /></button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center w-full sm:w-auto mt-4 sm:mt-0 sm:text-right font-bold text-gray-900 dark:text-white">
                      <span className="sm:hidden text-gray-500 font-medium">Total:</span>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="mt-6 flex justify-between items-center">
              <Link to="/products" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center">
                <ArrowRight className="w-4 h-4 mr-1 rotate-180" /> Continue Shopping
              </Link>
              <button className="text-red-500 hover:text-red-700 font-medium text-sm">Clear Cart</button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sm:p-8 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-gray-600 dark:text-gray-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-500 font-medium">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="font-medium text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
                </div>
                
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                    <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Coupon */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Discount Code</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="Enter code" className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <button className="px-4 py-2 bg-gray-900 dark:bg-gray-600 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">Apply</button>
                </div>
              </div>

              <Link to="/checkout" className="w-full flex items-center justify-center px-6 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl mb-4">
                Proceed to Checkout
              </Link>
              
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-6">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                Secure Checkout Guarantee
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
