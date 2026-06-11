import ProductCard from './ProductCard'
import SkeletonCard from '../common/SkeletonCard'

export default function ProductGrid({ products = [], loading = false, skeletonCount = 8, columns = 4 }) {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  }

  if (loading) {
    return (
      <div className={`grid ${gridCols[columns] || gridCols[4]} gap-5`}>
        <SkeletonCard count={skeletonCount} />
      </div>
    )
  }

  if (!products || products.length === 0) {
    return null
  }

  return (
    <div className={`grid ${gridCols[columns] || gridCols[4]} gap-5`}>
      {products.map(product => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
