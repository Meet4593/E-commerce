import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Grid, List, ChevronDown, Star, ShoppingCart, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
const MOCK_PRODUCTS = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  name: `Premium Product ${i + 1}`,
  price: 99.99 + (i * 10),
  originalPrice: i % 3 === 0 ? 149.99 + (i * 10) : null,
  rating: 4.5,
  reviews: 120 + i,
  image: `https://picsum.photos/seed/${i + 1}/400/400`,
  category: i % 2 === 0 ? 'electronics' : 'fashion',
  inStock: i !== 5
}));

const ProductListingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  // Read URL params
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';
  const sortParam = searchParams.get('sort') || 'newest';
  
  useEffect(() => {
    // Simulate API fetch
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [categoryParam, searchParam, sortParam]);

  const handleSortChange = (e) => {
    searchParams.set('sort', e.target.value);
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white capitalize">
            {categoryParam ? `${categoryParam} Products` : searchParam ? `Search: "${searchParam}"` : 'All Products'}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Showing 1-12 of 36 results
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center text-gray-700 dark:text-gray-300 font-medium"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </button>
            <div className="flex gap-2">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' : 'text-gray-500'}`}>
                <Grid className="w-5 h-5" />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' : 'text-gray-500'}`}>
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sidebar Filters */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 1024) && (
              <motion.aside 
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                className={`w-full lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sticky top-24">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Filter className="w-5 h-5 mr-2" /> Filters
                  </h3>
                  
                  {/* Category Filter */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Categories</h4>
                    <ul className="space-y-2">
                      {['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports'].map(cat => (
                        <li key={cat}>
                          <label className="flex items-center cursor-pointer">
                            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 bg-gray-100 dark:bg-gray-700 dark:border-gray-600" />
                            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">{cat}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price Range Filter */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Price Range</h4>
                    <div className="flex items-center gap-2">
                      <input type="number" placeholder="Min" className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
                      <span className="text-gray-500">-</span>
                      <input type="number" placeholder="Max" className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>
                  </div>

                  {/* Rating Filter */}
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Rating</h4>
                    <ul className="space-y-2">
                      {[4, 3, 2, 1].map(rating => (
                        <li key={rating}>
                          <label className="flex items-center cursor-pointer">
                            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 bg-gray-100 dark:bg-gray-700 dark:border-gray-600" />
                            <span className="ml-2 flex items-center">
                              {Array.from({length: 5}).map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                              ))}
                              <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">& Up</span>
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="hidden lg:flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center">
                <span className="text-gray-600 dark:text-gray-400 mr-2 text-sm">Sort By:</span>
                <div className="relative">
                  <select 
                    value={sortParam} 
                    onChange={handleSortChange}
                    className="appearance-none bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  >
                    <option value="newest">Newest Arrivals</option>
                    <option value="price_low">Price: Low to High</option>
                    <option value="price_high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

              <div className="flex gap-2">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                  <Grid className="w-5 h-5" />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Product Grid */}
            {loading ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className={`bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 animate-pulse ${viewMode === 'list' ? 'flex gap-6' : ''}`}>
                    <div className={`bg-gray-200 dark:bg-gray-700 rounded-xl ${viewMode === 'list' ? 'w-48 h-48 flex-shrink-0' : 'w-full aspect-square mb-4'}`}></div>
                    <div className="flex-1 space-y-3 py-2">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mt-4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                  {MOCK_PRODUCTS.map((product) => (
                    <motion.div 
                      key={product.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 dark:border-gray-700 ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''}`}
                    >
                      {/* Image */}
                      <Link to={`/product/${product.id}`} className={`relative block overflow-hidden bg-gray-100 dark:bg-gray-700 ${viewMode === 'list' ? 'sm:w-64 flex-shrink-0' : 'aspect-square'}`}>
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" 
                        />
                        {product.originalPrice && (
                          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                            Sale
                          </div>
                        )}
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm flex items-center justify-center">
                            <span className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium">Out of Stock</span>
                          </div>
                        )}
                        <button className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-full text-gray-500 hover:text-red-500 hover:bg-white transition-colors opacity-0 group-hover:opacity-100 shadow-sm">
                          <Heart className="w-5 h-5" />
                        </button>
                      </Link>

                      {/* Content */}
                      <div className={`p-5 flex flex-col flex-1 ${viewMode === 'list' ? 'justify-center' : ''}`}>
                        <div className="flex items-center mb-2">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">{product.rating} ({product.reviews})</span>
                        </div>
                        
                        <Link to={`/product/${product.id}`}>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>
                        
                        {viewMode === 'list' && (
                          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 mb-4 line-clamp-2">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                          </p>
                        )}
                        
                        <div className={`mt-auto pt-4 flex items-center justify-between ${viewMode === 'list' ? 'max-w-md' : ''}`}>
                          <div className="flex flex-col">
                            {product.originalPrice && (
                              <span className="text-gray-400 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
                            )}
                            <span className="text-xl font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                          </div>
                          
                          <button 
                            disabled={!product.inStock}
                            className={`flex items-center justify-center p-3 rounded-xl transition-colors ${
                              product.inStock 
                                ? 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-600 dark:hover:text-white' 
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600'
                            }`}
                          >
                            <ShoppingCart className="w-5 h-5" />
                            {viewMode === 'list' && <span className="ml-2 font-medium">Add to Cart</span>}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-12 flex justify-center">
                  <nav className="flex items-center gap-2">
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50">
                      Previous
                    </button>
                    <button className="w-10 h-10 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-medium shadow-md">1</button>
                    <button className="w-10 h-10 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg flex items-center justify-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
                    <button className="w-10 h-10 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg flex items-center justify-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800">3</button>
                    <span className="text-gray-500">...</span>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">
                      Next
                    </button>
                  </nav>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListingPage;
