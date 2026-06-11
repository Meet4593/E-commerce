import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import ImageGallery from 'react-image-gallery';
import "react-image-gallery/styles/css/image-gallery.css";

const MOCK_PRODUCT = {
  id: 1,
  name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
  sku: "SNY-WH-XM5-BLK",
  price: 348.00,
  originalPrice: 399.99,
  stock: 15,
  rating: 4.8,
  reviews: 1245,
  category: "Electronics",
  description: "The WH-1000XM5 headphones rewrite the rules for distraction-free listening. 2 processors control 8 microphones for unprecedented noise cancellation and exceptional call quality. With a newly developed driver, DSEE – Extreme and Hires audio support, these headphones provide awe-inspiring audio quality.",
  images: [
    { original: 'https://picsum.photos/id/1/800/800', thumbnail: 'https://picsum.photos/id/1/250/250' },
    { original: 'https://picsum.photos/id/2/800/800', thumbnail: 'https://picsum.photos/id/2/250/250' },
    { original: 'https://picsum.photos/id/3/800/800', thumbnail: 'https://picsum.photos/id/3/250/250' },
    { original: 'https://picsum.photos/id/4/800/800', thumbnail: 'https://picsum.photos/id/4/250/250' },
  ],
  specs: [
    { label: "Form Factor", value: "Over Ear" },
    { label: "Connectivity", value: "Wireless, Bluetooth" },
    { label: "Battery Life", value: "Up to 30 hours" },
    { label: "Noise Control", value: "Active Noise Cancellation" }
  ]
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  
  const discount = Math.round(((MOCK_PRODUCT.originalPrice - MOCK_PRODUCT.price) / MOCK_PRODUCT.originalPrice) * 100);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-4 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 dark:text-gray-400 mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <Link to="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400">Products</Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <span className="text-gray-900 dark:text-gray-200">{MOCK_PRODUCT.category}</span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            
            {/* Left: Image Gallery */}
            <div className="p-8 lg:border-r border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-center items-center">
               <div className="w-full max-w-lg">
                {/* ImageGallery needs custom styling for dark mode which is complex inline, 
                    using a placeholder div for structure if the real gallery fails */}
                <ImageGallery 
                  items={MOCK_PRODUCT.images}
                  showPlayButton={false}
                  showFullscreenButton={true}
                  showNav={false}
                  thumbnailPosition="bottom"
                  additionalClass="custom-image-gallery"
                />
               </div>
            </div>

            {/* Right: Product Info */}
            <div className="p-8 lg:p-12 flex flex-col">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wider">SKU: {MOCK_PRODUCT.sku}</span>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${MOCK_PRODUCT.stock > 10 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : MOCK_PRODUCT.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                  {MOCK_PRODUCT.stock > 10 ? 'In Stock' : MOCK_PRODUCT.stock > 0 ? `Low Stock (${MOCK_PRODUCT.stock})` : 'Out of Stock'}
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                {MOCK_PRODUCT.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-yellow-400">
                  <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current opacity-50" />
                </div>
                <span className="text-gray-600 dark:text-gray-300 font-medium">{MOCK_PRODUCT.rating} Rating</span>
                <span className="text-gray-400">|</span>
                <a href="#reviews" className="text-indigo-600 dark:text-indigo-400 hover:underline">{MOCK_PRODUCT.reviews} Reviews</a>
              </div>

              <div className="mb-8 flex items-end gap-3">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">${MOCK_PRODUCT.price.toFixed(2)}</span>
                {MOCK_PRODUCT.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through mb-1">${MOCK_PRODUCT.originalPrice.toFixed(2)}</span>
                    <span className="text-sm font-bold text-white bg-red-500 px-2 py-1 rounded-md mb-1">{discount}% OFF</span>
                  </>
                )}
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-base mb-8 leading-relaxed">
                {MOCK_PRODUCT.description}
              </p>

              <div className="mt-auto border-t border-gray-100 dark:border-gray-700 pt-8">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 overflow-hidden h-14 w-full sm:w-32">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input 
                      type="number" 
                      value={quantity}
                      readOnly
                      className="w-full h-full text-center font-semibold bg-transparent text-gray-900 dark:text-white border-none focus:ring-0 p-0"
                    />
                    <button 
                      onClick={() => setQuantity(Math.min(MOCK_PRODUCT.stock, quantity + 1))}
                      className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button className="flex-1 h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-50">
                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                  </button>
                  
                  <button className="h-14 w-14 flex items-center justify-center rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-500 hover:text-red-500 hover:border-red-200 dark:hover:border-gray-600 bg-white dark:bg-gray-800 transition-all">
                    <Heart className="w-6 h-6" />
                  </button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400 pt-4">
                  <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-indigo-500" /> 1 Year Warranty</div>
                  <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-indigo-500" /> Free Delivery</div>
                  <div className="flex items-center gap-2"><RotateCcw className="w-4 h-4 text-indigo-500" /> 30 Days Return</div>
                  <div className="flex items-center gap-2 cursor-pointer hover:text-indigo-600"><Share2 className="w-4 h-4 text-indigo-500" /> Share Product</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            {['description', 'specifications', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-center font-medium capitalize transition-colors ${
                  activeTab === tab 
                    ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/10' 
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="p-8">
            {activeTab === 'description' && (
              <div className="prose prose-indigo dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                <p>Industry-leading noise cancelation optimized to you. Magnificent Sound, engineered to perfection. Crystal clear hands-free calling. Up to 30-hour battery life with quick charging. Ultra-comfortable, lightweight design.</p>
                <ul>
                  <li>Industry-leading noise cancellation</li>
                  <li>Newly developed DSEE Extreme upscaling</li>
                  <li>Speak-to-chat technology</li>
                  <li>Multipoint connection</li>
                </ul>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="max-w-2xl">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    {MOCK_PRODUCT.specs.map((spec, i) => (
                      <tr key={i} className="border-b border-gray-200 dark:border-gray-700 last:border-0">
                        <th className="py-4 font-medium text-gray-900 dark:text-white w-1/3">{spec.label}</th>
                        <td className="py-4 text-gray-600 dark:text-gray-300">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div id="reviews">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Customer Reviews</h3>
                    <div className="flex items-center mt-2">
                      <div className="flex text-yellow-400"><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current opacity-50" /></div>
                      <span className="ml-2 font-bold text-gray-900 dark:text-white">4.8 out of 5</span>
                      <span className="ml-2 text-gray-500">Based on 1245 reviews</span>
                    </div>
                  </div>
                  <button className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-6 py-2 rounded-xl font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
                    Write a Review
                  </button>
                </div>
                
                <div className="space-y-6">
                  {/* Mock Review */}
                  <div className="border-b border-gray-100 dark:border-gray-700 pb-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">JD</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">John Doe</h4>
                          <span className="text-xs text-gray-500">Verified Purchase - 2 days ago</span>
                        </div>
                      </div>
                      <div className="flex text-yellow-400"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mt-3">Absolutely fantastic headphones. The noise cancellation is the best I've ever experienced, and the sound quality is top-notch. Very comfortable for long sessions.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetailPage;
