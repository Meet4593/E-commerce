import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Tag, X, ChevronRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { applyCoupon, removeCoupon } from '../../features/cartSlice'
import { useCart } from '../../hooks/useCart'
import { InlineSpinner } from '../common/LoadingSpinner'
import toast from 'react-hot-toast'

export default function CouponInput() {
  const dispatch = useDispatch()
  const { coupon, loading } = useCart()
  const [applying, setApplying] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onApply = async ({ code }) => {
    if (!code.trim()) return
    setApplying(true)
    try {
      const result = await dispatch(applyCoupon(code.trim().toUpperCase()))
      if (applyCoupon.fulfilled.match(result)) {
        toast.success('Coupon applied successfully!')
        reset()
      } else {
        toast.error(result.payload || 'Invalid or expired coupon')
      }
    } finally {
      setApplying(false)
    }
  }

  const handleRemove = () => {
    dispatch(removeCoupon())
    toast.success('Coupon removed')
  }

  if (coupon) {
    return (
      <div className="flex items-center justify-between bg-success-50 dark:bg-success-900/20 rounded-xl px-4 py-3 border border-success-200 dark:border-success-800">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-success-600 dark:text-success-400" />
          <div>
            <p className="text-sm font-semibold text-success-700 dark:text-success-400">
              {coupon.code}
            </p>
            <p className="text-xs text-success-600 dark:text-success-500">
              {coupon.type === 'percentage'
                ? `${coupon.value}% off applied`
                : `$${coupon.value} off applied`}
            </p>
          </div>
        </div>
        <button
          onClick={handleRemove}
          className="p-1 rounded-lg text-success-600 dark:text-success-400 hover:bg-success-100 dark:hover:bg-success-900/30 transition-all"
          aria-label="Remove coupon"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onApply)} className="flex gap-2">
      <div className="relative flex-1">
        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          {...register('code', { required: 'Enter a coupon code' })}
          type="text"
          placeholder="Enter coupon code"
          className="w-full pl-9 pr-3 py-2.5 input-field text-sm uppercase tracking-wider"
          style={{ letterSpacing: '0.05em' }}
        />
      </div>
      <button
        type="submit"
        disabled={applying}
        className="btn-outline px-4 py-2.5 text-sm whitespace-nowrap"
      >
        {applying ? <InlineSpinner size="sm" color="primary" /> : <>Apply <ChevronRight className="w-3 h-3" /></>}
      </button>
    </form>
  )
}
