import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package, ArrowRight, Home } from 'lucide-react';
import confetti from 'canvas-confetti';

const OrderConfirmationPage = () => {
  useEffect(() => {
    // Trigger confetti on load
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#4f46e5', '#ec4899', '#10b981']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#4f46e5', '#ec4899', '#10b981']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16 pb-24 flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden text-center"
      >
        <div className="bg-indigo-600 p-8 pt-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90"></div>
          <div className="relative z-10">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
            >
              <CheckCircle className="w-12 h-12 text-green-500" />
            </motion.div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">Order Confirmed!</h1>
            <p className="text-indigo-100">Thank you for your purchase.</p>
          </div>
        </div>

        <div className="p-8 sm:p-12">
          <div className="mb-8 pb-8 border-b border-gray-100 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400 mb-2">Order Number</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white font-mono bg-gray-100 dark:bg-gray-900 py-2 px-4 rounded-xl inline-block">
              #ORD-84729103
            </p>
          </div>

          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl mb-8 flex items-start text-left">
            <Package className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mr-4 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">What's Next?</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                You will receive an email confirmation with your order details. We will notify you again when your order ships.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/profile/orders" className="flex items-center justify-center px-8 py-4 border-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400 font-bold rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors">
              View Order <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/products" className="flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-md">
              <Home className="w-5 h-5 mr-2" /> Continue Shopping
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderConfirmationPage;
