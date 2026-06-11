import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRelated, selectRelated } from '../../features/productSlice'
import ProductCard from './ProductCard'

export default function RelatedProducts({ slug, currentProductId }) {
  const dispatch = useDispatch()
  const related = useSelector(selectRelated)

  useEffect(() => {
    if (slug) {
      dispatch(fetchRelated(slug))
    }
  }, [slug, dispatch])

  const filtered = related.filter(p => p._id !== currentProductId).slice(0, 4)

  if (!filtered.length) return null

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">You May Also Like</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {filtered.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  )
}
