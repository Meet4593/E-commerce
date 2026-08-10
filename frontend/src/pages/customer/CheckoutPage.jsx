import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CreditCard, CheckCircle, ChevronRight, ShieldCheck } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { createOrder, selectOrderCreating } from '../../features/orderSlice';
import { selectCartItems, selectCartTotals, clearCartState } from '../../features/cartSlice';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod'); // Default to COD for now

  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const cartItems = useSelector(selectCartItems) || [];
  const totals = useSelector(selectCartTotals) || {};
  const creating = useSelector(selectOrderCreating);

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const onSubmitAddress = (data) => {
    // Map form data to backend expected format
    const address = {
      fullName: `${data.firstName} ${data.lastName}`,
      street: data.address,
      city: data.city,
      state: data.state,
      zip: data.zip,
      country: 'US', // Default or add field
    };
    setShippingAddress(address);
    handleNext();
  };

  const onSubmitOrder = async () => {
    if (!shippingAddress) {
      toast.error('Shipping address is missing');
      return;
    }

    try {
      await dispatch(createOrder({
        shippingAddress,
        paymentMethod,
      })).unwrap();
      
      toast.success('Order placed successfully!');
      dispatch(clearCartState());
      navigate('/products'); // Or navigate to an order success page if you have one
    } catch (err) {
      toast.error(err || 'Failed to place order');
    }
  };

  const steps = [
    { id: 1, name: 'Shipping', icon: MapPin },
    { id: 2, name: 'Payment', icon: CreditCard },
    { id: 3, name: 'Review', icon: CheckCircle },
  ];

  if (cartItems.length === 0 && step === 1) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-16 pb-24 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your cart is empty</h2>
        <button onClick={() => navigate('/products')} className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg">Browse Products</button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Checkout</h1>

        {/* Stepper */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full z-0"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 transition-all duration-500 z-0" 
              style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
            
            {steps.map((s, i) => (
              <div key={s.id} className="relative z-10 flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${step >= s.id ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'} shadow-md`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <span className={`absolute -bottom-8 w-24 text-center text-sm font-medium ${step >= s.id ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto mt-16">
          
          {/* Main Content */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Shipping Address</h2>
                  <form onSubmit={handleSubmit(onSubmitAddress)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name</label>
                        <input type="text" {...register('firstName', { required: true })} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
                        <input type="text" {...register('lastName', { required: true })} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
                      <input type="text" {...register('address', { required: true })} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
                        <input type="text" {...register('city', { required: true })} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State/Province</label>
                        <input type="text" {...register('state', { required: true })} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ZIP / Postal Code</label>
                        <input type="text" {...register('zip', { required: true })} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                    </div>
                    <div className="flex justify-end pt-4">
                      <button type="submit" className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-md">
                        Continue to Payment
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>
                  
                  <div className="mb-8 p-6 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl cursor-pointer" onClick={() => setPaymentMethod('cod')}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <input type="radio" checked={paymentMethod === 'cod'} readOnly className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                        <label className="ml-3 block font-medium text-gray-900 dark:text-white">Cash on Delivery (COD)</label>
                      </div>
                      <div className="flex gap-2 text-2xl">💵</div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button onClick={handlePrev} className="px-6 py-3 text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-white">
                      Back
                    </button>
                    <button onClick={handleNext} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-md">
                      Review Order
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Review Your Order</h2>
                  
                  <div className="space-y-6 mb-8">
                    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex justify-between">
                        Shipping Address
                        <button onClick={() => setStep(1)} className="text-indigo-600 text-sm font-medium hover:underline">Edit</button>
                      </h3>
                      {shippingAddress && (
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {shippingAddress.fullName}<br/>
                          {shippingAddress.street}<br/>
                          {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zip}
                        </p>
                      )}
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex justify-between">
                        Payment Method
                        <button onClick={() => setStep(2)} className="text-indigo-600 text-sm font-medium hover:underline">Edit</button>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center uppercase">
                        <CreditCard className="w-4 h-4 mr-2" /> {paymentMethod}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button onClick={handlePrev} className="px-6 py-3 text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-white">
                      Back
                    </button>
                    <button onClick={onSubmitOrder} disabled={creating} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-50">
                      {creating ? 'Placing Order...' : 'Place Order'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sm:p-8 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">Order Summary</h2>
              
              {/* Items Summary (compact) */}
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                 {cartItems.map(item => {
                   const product = item.product || {};
                   const price = item.discountPrice > 0 ? item.discountPrice : item.price;
                   return (
                     <div key={item._id} className="flex items-center gap-3">
                       <img src={product.images?.[0]?.url || 'https://via.placeholder.com/100'} className="w-12 h-12 rounded bg-gray-100 object-cover" alt={product.name} />
                       <div className="flex-1 text-sm">
                         <p className="text-gray-900 dark:text-white font-medium line-clamp-1">{product.name}</p>
                         <p className="text-gray-500">Qty: {item.quantity}</p>
                       </div>
                       <div className="font-medium dark:text-white">${(price * item.quantity).toFixed(2)}</div>
                     </div>
                   )
                 })}
              </div>
              
              <div className="space-y-3 mb-6 text-sm text-gray-600 dark:text-gray-300 pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">${(totals.subtotal || 0).toFixed(2)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-green-500">
                    <span>Discount</span>
                    <span className="font-medium">-${totals.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  {totals.shippingCost === 0 ? (
                    <span className="text-green-500 font-medium">Free</span>
                  ) : (
                    <span className="font-medium text-gray-900 dark:text-white">${totals.shippingCost?.toFixed(2) || '0.00'}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="font-medium text-gray-900 dark:text-white">${(totals.tax || 0).toFixed(2)}</span>
                </div>
                
                <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-bold text-gray-900 dark:text-white">Total</span>
                    <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">${(totals.totalAmount || totals.total || 0).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-6 bg-gray-50 dark:bg-gray-900 p-3 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                Payments are secure and encrypted
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
