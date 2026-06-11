import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CATEGORIES = [
  { name: 'Electronics', count: 124, image: 'https://picsum.photos/seed/elec/400/300', slug: 'electronics' },
  { name: 'Fashion', count: 356, image: 'https://picsum.photos/seed/fash/400/300', slug: 'fashion' },
  { name: 'Home & Garden', count: 89, image: 'https://picsum.photos/seed/home/400/300', slug: 'home-garden' },
  { name: 'Sports', count: 64, image: 'https://picsum.photos/seed/sport/400/300', slug: 'sports' },
  { name: 'Beauty', count: 112, image: 'https://picsum.photos/seed/beauty/400/300', slug: 'beauty' },
  { name: 'Toys', count: 45, image: 'https://picsum.photos/seed/toys/400/300', slug: 'toys' },
];

const CategoriesPage = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">All Categories</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Explore our wide range of categories to find exactly what you're looking for.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={cat.slug}
            >
              <Link 
                to={`/products?category=${cat.slug}`}
                className="group relative block h-64 rounded-3xl overflow-hidden shadow-lg"
              >
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{cat.name}</h3>
                  <p className="text-gray-300 font-medium">{cat.count} Products</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
