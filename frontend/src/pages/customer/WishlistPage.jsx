import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { fetchWishlist, removeFromWishlist, moveToCart, selectWishlist, selectWishlistLoading } from '../../features/wishlistSlice';
import { addToCart } from '../../features/cartSlice';

const WishlistPage = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(selectWishlist) || [];
  const loading = useSelector(selectWishlistLoading);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  const handleRemove = async (productId) => {
    try {
      await dispatch(removeFromWishlist(productId)).unwrap();
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error(error || 'Failed to remove from wishlist');
    }
  };

  const handleMoveToCart = async (product) => {
    try {
      // Add to cart first
      await dispatch(addToCart({ productId: product._id, quantity: 1 })).unwrap();
      // Then remove from wishlist
      await dispatch(removeFromWishlist(product._id)).unwrap();
      toast.success('Moved to cart');
    } catch (error) {
      toast.error(error || 'Failed to move to cart');
    }
  };

  const handleClearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your wishlist?')) {
      wishlistItems.forEach(item => {
        const product = item.product || item;
        dispatch(removeFromWishlist(product._id));
      });
      toast.success('Wishlist cleared');
    }
  };

  if (loading && wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16 pb-24 flex items-center justify-center dark:text-white">
        Loading wishlist...
      </div>
    );
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16 pb-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your wishlist is empty</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">Save items you love to your wishlist to easily find them later.</p>
          <Link to="/products" className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors">
            Discover Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Heart className="w-8 h-8 text-pink-500 mr-3 fill-pink-500" /> My Wishlist
          </h1>
          <button 
            onClick={handleClearWishlist}
            className="w-fit text-sm font-medium text-red-500 hover:text-red-700 flex items-center bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4 mr-2" /> Clear Wishlist
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => {
            const product = item.product || item;
            const inStock = product.stock > 0;
            return (
              <motion.div 
                layout
                key={product._id} 
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-square bg-gray-100 dark:bg-gray-700">
                  <img src={product.images?.[0]?.url || 'https://via.placeholder.com/200'} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button 
                    onClick={() => handleRemove(product._id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-800/90 text-red-500 rounded-full shadow-sm hover:bg-red-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  {!inStock && (
                    <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/60 backdrop-blur-[2px] flex items-center justify-center">
                      <span className="bg-gray-900 text-white text-sm font-bold px-3 py-1 rounded-md">Out of Stock</span>
                    </div>
                  )}
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <Link to={`/product/${product.slug}`} className="font-semibold text-gray-900 dark:text-white text-lg mb-2 hover:text-indigo-600 dark:hover:text-indigo-400 line-clamp-2">
                    {product.name}
                  </Link>
                  <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-4 mt-auto">
                    ${product.price?.toFixed(2)}
                  </div>
                  
                  <button 
                    onClick={() => handleMoveToCart(product)}
                    disabled={!inStock}
                    className={`w-full flex items-center justify-center py-3 px-4 rounded-xl font-medium transition-colors ${
                      inStock 
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {inStock ? 'Move to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
