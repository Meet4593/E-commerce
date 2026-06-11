import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send } from 'lucide-react'
import { reviewSchema } from '../../utils/validators'
import { addReview } from '../../api/reviewApi'
import StarRating from '../common/StarRating'
import { InlineSpinner } from '../common/LoadingSpinner'
import toast from 'react-hot-toast'

export default function ReviewForm({ productId, onSuccess }) {
  const [rating, setRating] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 0, title: '', comment: '' },
  })

  const onSubmit = async (data) => {
    if (rating === 0) {
      toast.error('Please select a rating')
      return
    }
    setSubmitting(true)
    try {
      await addReview(productId, { ...data, rating })
      toast.success('Review submitted successfully!')
      reset()
      setRating(0)
      if (onSuccess) onSuccess()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Your Rating *
        </label>
        <StarRating
          rating={rating}
          size="lg"
          interactive
          onChange={setRating}
        />
        {rating === 0 && (
          <p className="text-xs text-slate-400 mt-1">Click to rate</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Review Title *
        </label>
        <input
          {...register('title')}
          placeholder="Summarize your experience..."
          className={`input-field ${errors.title ? 'input-error' : ''}`}
        />
        {errors.title && (
          <p className="text-xs text-error-600 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Review *
        </label>
        <textarea
          {...register('comment')}
          rows={4}
          placeholder="What did you like or dislike? What did you use this product for?"
          className={`input-field resize-none ${errors.comment ? 'input-error' : ''}`}
        />
        {errors.comment && (
          <p className="text-xs text-error-600 mt-1">{errors.comment.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary"
      >
        {submitting ? (
          <><InlineSpinner size="sm" /> Submitting...</>
        ) : (
          <><Send className="w-4 h-4" /> Submit Review</>
        )}
      </button>
    </form>
  )
}
