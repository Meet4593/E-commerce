import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

export default function ProductImageGallery({ images = [], productName = '' }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 })

  const normalizedImages = images.length > 0
    ? images.map(img => typeof img === 'string' ? { url: img } : img)
    : [{ url: `https://placehold.co/600x600/6366f1/white?text=${encodeURIComponent(productName.slice(0, 10))}` }]

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  const goNext = () => setActiveIndex(i => (i + 1) % normalizedImages.length)
  const goPrev = () => setActiveIndex(i => (i - 1 + normalizedImages.length) % normalizedImages.length)

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div
        className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-dark-700 cursor-zoom-in group"
        style={{ aspectRatio: '1' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={normalizedImages[activeIndex]?.url}
            alt={`${productName} - Image ${activeIndex + 1}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full object-cover"
            style={isZoomed ? {
              transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              transform: 'scale(1.5)',
              transition: 'none',
            } : { transition: 'transform 0.3s ease' }}
          />
        </AnimatePresence>

        {/* Zoom indicator */}
        <div className="absolute top-3 right-3 w-8 h-8 bg-white/80 dark:bg-dark-800/80 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="w-4 h-4 text-slate-600" />
        </div>

        {/* Navigation Arrows */}
        {normalizedImages.length > 1 && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 dark:bg-dark-800/90 rounded-xl flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-dark-700"
            >
              <ChevronLeft className="w-5 h-5 text-slate-700 dark:text-white" />
            </button>
            <button
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 dark:bg-dark-800/90 rounded-xl flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-dark-700"
            >
              <ChevronRight className="w-5 h-5 text-slate-700 dark:text-white" />
            </button>
          </>
        )}

        {/* Image Counter */}
        {normalizedImages.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
            {activeIndex + 1} / {normalizedImages.length}
          </div>
        )}
      </div>

      {/* Thumbnail Strip */}
      {normalizedImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
          {normalizedImages.map((img, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveIndex(i)}
              className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                i === activeIndex
                  ? 'border-primary-500 shadow-glow-primary'
                  : 'border-transparent hover:border-slate-300 dark:hover:border-slate-500'
              }`}
            >
              <img
                src={img.url}
                alt={`${productName} thumbnail ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}
