import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Address', short: 'Ship' },
  { id: 2, label: 'Payment', short: 'Pay' },
  { id: 3, label: 'Review', short: 'Review' },
  { id: 4, label: 'Confirmation', short: 'Done' },
]

export default function CheckoutSteps({ currentStep }) {
  return (
    <div className="flex items-center justify-center w-full">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.id
        const isActive = currentStep === step.id

        return (
          <div key={step.id} className="flex items-center">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  isCompleted
                    ? 'bg-success-500 text-white shadow-md'
                    : isActive
                    ? 'bg-primary-600 text-white shadow-glow-primary'
                    : 'bg-slate-200 dark:bg-dark-700 text-slate-400 dark:text-slate-500'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.id}
              </div>
              <span
                className={`mt-1.5 text-xs font-medium hidden sm:block ${
                  isActive
                    ? 'text-primary-600 dark:text-primary-400'
                    : isCompleted
                    ? 'text-success-600 dark:text-success-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {step.label}
              </span>
              <span
                className={`mt-1.5 text-xs font-medium sm:hidden ${
                  isActive
                    ? 'text-primary-600 dark:text-primary-400'
                    : isCompleted
                    ? 'text-success-600 dark:text-success-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {step.short}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 rounded-full transition-all ${
                  currentStep > step.id
                    ? 'bg-success-400'
                    : 'bg-slate-200 dark:bg-dark-700'
                }`}
                style={{ minWidth: '2rem' }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
