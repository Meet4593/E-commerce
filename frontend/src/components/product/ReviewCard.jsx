import { useState } from 'react'
import { ThumbsUp } from 'lucide-react'
import StarRating from '../common/StarRating'
import { formatRelativeTime, getInitials } from '../../utils/formatters'
import { markHelpful } from '../../api/reviewApi'

export default function ReviewCard({ review, onDelete, canDelete = false }) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpful || 0)
  const [markedHelpful, setMarkedHelpful] = useState(false)

  const handleMarkHelpful = async () => {
    if (markedHelpful) return
    try {
      await markHelpful(review._id)
      setHelpfulCount(c => c + 1)
      setMarkedHelpful(true)
    } catch (e) {}
  }

  return (
    <div className="py-5 border-b border-slate-200 dark:border-dark-700 last:border-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {review.user?.avatar ? (
              <img src={review.user.avatar} alt={review.user.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              getInitials(review.user?.name || 'U')
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm text-slate-800 dark:text-white">
                {review.user?.name || 'Anonymous'}
              </span>
              {review.verifiedPurchase && (
                <span className="text-2xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full font-medium">
                  Verified Purchase
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={review.rating} size="sm" />
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {formatRelativeTime(review.createdAt)}
              </span>
            </div>
          </div>
        </div>

        {canDelete && (
          <button
            onClick={() => onDelete(review._id)}
            className="text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
          >
            Delete
          </button>
        )}
      </div>

      {review.title && (
        <h4 className="font-semibold text-sm text-slate-800 dark:text-white mt-3 mb-1">
          {review.title}
        </h4>
      )}

      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
        {review.comment}
      </p>

      {/* Helpful */}
      <div className="flex items-center gap-2 mt-3">
        <span className="text-xs text-slate-500 dark:text-slate-400">Helpful?</span>
        <button
          onClick={handleMarkHelpful}
          disabled={markedHelpful}
          className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-all ${
            markedHelpful
              ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-600 dark:text-primary-400'
              : 'border-slate-200 dark:border-dark-700 text-slate-500 dark:text-slate-400 hover:border-primary-300 dark:hover:border-primary-600 hover:text-primary-600'
          }`}
        >
          <ThumbsUp className="w-3 h-3" />
          <span>Yes ({helpfulCount})</span>
        </button>
      </div>
    </div>
  )
}
