import { useState } from 'react'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { Lock } from 'lucide-react'
import { InlineSpinner } from '../common/LoadingSpinner'

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#0f172a',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': { color: '#94a3b8' },
    },
    invalid: {
      color: '#ef4444',
      iconColor: '#ef4444',
    },
  },
}

export default function PaymentForm({ onSuccess, onError, amount, loading: externalLoading }) {
  const stripe = useStripe()
  const elements = useElements()
  const [cardError, setCardError] = useState(null)
  const [processing, setProcessing] = useState(false)

  const handleCardChange = (event) => {
    setCardError(event.error ? event.error.message : null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setProcessing(true)
    const cardElement = elements.getElement(CardElement)

    try {
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
      })

      if (error) {
        setCardError(error.message)
        if (onError) onError(error.message)
      } else {
        if (onSuccess) await onSuccess(paymentMethod)
      }
    } catch (err) {
      setCardError(err.message)
    } finally {
      setProcessing(false)
    }
  }

  const isLoading = processing || externalLoading

  return (
    <form id="payment-form" onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Card Information *
        </label>
        <div className={`p-4 border rounded-xl transition-all ${
          cardError
            ? 'border-error-500 bg-error-50 dark:bg-error-900/10'
            : 'border-slate-300 dark:border-dark-700 bg-white dark:bg-dark-700 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-200 dark:focus-within:ring-primary-800'
        }`}>
          <CardElement options={CARD_ELEMENT_OPTIONS} onChange={handleCardChange} />
        </div>
        {cardError && (
          <p className="text-xs text-error-600 mt-1.5">{cardError}</p>
        )}
      </div>

      {/* Test Card Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 text-xs text-blue-700 dark:text-blue-300">
        <p className="font-semibold mb-1">Test Card Details:</p>
        <p>Card: 4242 4242 4242 4242</p>
        <p>Expiry: Any future date | CVC: Any 3 digits</p>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <Lock className="w-3.5 h-3.5" />
        <span>Your payment information is encrypted and secure</span>
      </div>

      <button
        type="submit"
        disabled={!stripe || isLoading}
        className="btn-primary w-full justify-center"
      >
        {isLoading ? (
          <><InlineSpinner size="sm" /> Processing...</>
        ) : (
          <><Lock className="w-4 h-4" /> Pay Now</>
        )}
      </button>
    </form>
  )
}
