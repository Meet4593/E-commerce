import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  Smartphone, 
  Laptop, 
  Headphones, 
  Camera, 
  Watch, 
  Truck, 
  RotateCcw, 
  ShieldCheck,
  ArrowRight,
  Star
} from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 1. Hero Section */}
      <section className="relative bg-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-purple-900"></div>
        {/* Animated elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-purple-600 opacity-20 blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-500 opacity-20 blur-3xl animate-blob animation-delay-2000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col lg:flex-row items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 text-center lg:text-left z-10"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
              Discover Amazing <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Products</span>
            </h1>
            <p className="mt-4 text-xl text-indigo-100 max-w-2xl mx-auto lg:mx-0 mb-10">
              Shop the latest trends in electronics, fashion, and home essentials with unbeatable prices and free shipping.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-indigo-900 bg-white hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Shop Now
              </Link>
              <Link to="/categories" className="inline-flex items-center justify-center px-8 py-4 border-2 border-indigo-300 text-base font-medium rounded-xl text-white hover:bg-indigo-800 transition-colors">
                View Categories
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 mt-12 lg:mt-0 relative z-10 hidden md:block"
          >
            {/* Placeholder for hero image/graphics */}
            <div className="relative w-full aspect-video bg-indigo-800/50 backdrop-blur-sm rounded-2xl border border-indigo-700/50 shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20"></div>
                <ShoppingBag className="w-32 h-32 text-indigo-300/50" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Find exactly what you need</p>
          </div>
          <Link to="/categories" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center">
            See All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: 'Phones', icon: Smartphone, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
            { name: 'Laptops', icon: Laptop, color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' },
            { name: 'Audio', icon: Headphones, color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400' },
            { name: 'Cameras', icon: Camera, color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' },
            { name: 'Watches', icon: Watch, color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' },
            { name: 'Accessories', icon: ShoppingBag, color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' },
          ].map((cat, idx) => (
            <Link key={idx} to={`/products?category=${cat.name.toLowerCase()}`} className="group flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${cat.color} group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-8 h-8" />
              </div>
              <span className="font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products & 5. Top Selling */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-800/50 rounded-3xl mb-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Trending Now</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Our most popular products this week</p>
          </div>
          <Link to="/products" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Mock Product Cards */}
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-shadow overflow-hidden group border border-gray-100 dark:border-gray-700">
              <div className="relative aspect-square bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <img src={`https://picsum.photos/400/400?random=${item}`} alt="Product" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                  -20%
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center mb-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">4.8 (124)</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-1 truncate">Premium Wireless Headphones</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">High-quality noise canceling headphones with 30-hour battery life.</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-gray-400 line-through text-sm">$299.99</span>
                    <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">$239.99</span>
                  </div>
                  <button className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors">
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Promo Banner */}
      <section className="mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-purple-600 to-pink-500">
            <div className="absolute inset-0 bg-grid-white/[0.1] bg-[size:20px_20px]"></div>
            <div className="relative px-8 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left md:max-w-xl mb-8 md:mb-0">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                  Summer Super Sale is Live!
                </h2>
                <p className="text-purple-100 text-lg mb-6">
                  Get up to 50% OFF on all electronics and home appliances. Limited time offer.
                </p>
                <Link to="/products?sale=true" className="inline-block bg-white text-purple-600 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                  Shop the Sale
                </Link>
              </div>
              <div className="hidden md:block text-white">
                 <span className="text-9xl font-black opacity-20">50%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Why Choose Us</h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400">We provide the best shopping experience</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mb-6">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Free Shipping</h3>
            <p className="text-gray-500 dark:text-gray-400">On all orders over $100. Fast and reliable delivery to your doorstep.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-6">
              <RotateCcw className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Easy Returns</h3>
            <p className="text-gray-500 dark:text-gray-400">30-day return policy. No questions asked for a hassle-free experience.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Secure Payment</h3>
            <p className="text-gray-500 dark:text-gray-400">Your data is safe with us. We use industry-standard encryption.</p>
          </div>
        </div>
      </section>

      {/* 7. Testimonials (simplified) */}
      <section className="py-16 bg-indigo-50 dark:bg-gray-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 relative">
              <div className="text-yellow-400 flex mb-4">
                <Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" />
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic mb-6">"Absolutely amazing experience! The products arrived earlier than expected and the quality is outstanding. Will definitely shop here again."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">Sarah Johnson</h4>
                  <span className="text-sm text-gray-500">Verified Buyer</span>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 relative">
              <div className="text-yellow-400 flex mb-4">
                <Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" />
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic mb-6">"The customer service team was so helpful when I needed to exchange a size. Highly recommend this store for their great service."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">Michael Smith</h4>
                  <span className="text-sm text-gray-500">Verified Buyer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-indigo-900 opacity-90"></div>
          <div className="relative px-6 py-16 sm:px-12 sm:py-20 md:flex md:items-center md:justify-between text-center md:text-left">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                <span className="block">Subscribe to our newsletter</span>
              </h2>
              <p className="mt-4 text-lg text-indigo-100">
                Get the latest updates on new products and upcoming sales directly to your inbox.
              </p>
            </div>
            <div className="mt-8 md:mt-0 md:w-1/2 md:pl-10">
              <form className="sm:flex">
                <label htmlFor="email-address" className="sr-only">Email address</label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full px-5 py-4 border border-transparent placeholder-gray-500 focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white focus:border-white sm:max-w-xs rounded-xl bg-white text-gray-900 outline-none"
                  placeholder="Enter your email"
                />
                <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center px-5 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-500 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
