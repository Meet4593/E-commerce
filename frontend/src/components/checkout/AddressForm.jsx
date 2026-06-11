import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { MapPin } from 'lucide-react'
import { addressSchema } from '../../utils/validators'
import { COUNTRIES } from '../../utils/constants'

export default function AddressForm({ defaultValues = {}, onSubmit, loading = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues,
  })

  return (
    <form id="address-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            First Name *
          </label>
          <input
            {...register('firstName')}
            placeholder="John"
            className={`input-field ${errors.firstName ? 'input-error' : ''}`}
          />
          {errors.firstName && <p className="text-xs text-error-600 mt-1">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Last Name *
          </label>
          <input
            {...register('lastName')}
            placeholder="Doe"
            className={`input-field ${errors.lastName ? 'input-error' : ''}`}
          />
          {errors.lastName && <p className="text-xs text-error-600 mt-1">{errors.lastName.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Email
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="john@example.com"
            className={`input-field ${errors.email ? 'input-error' : ''}`}
          />
          {errors.email && <p className="text-xs text-error-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Phone *
          </label>
          <input
            {...register('phone')}
            type="tel"
            placeholder="+1 (555) 000-0000"
            className={`input-field ${errors.phone ? 'input-error' : ''}`}
          />
          {errors.phone && <p className="text-xs text-error-600 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Street Address *
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            {...register('address')}
            placeholder="123 Main Street, Apt 4B"
            className={`input-field pl-10 ${errors.address ? 'input-error' : ''}`}
          />
        </div>
        {errors.address && <p className="text-xs text-error-600 mt-1">{errors.address.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            City *
          </label>
          <input
            {...register('city')}
            placeholder="San Francisco"
            className={`input-field ${errors.city ? 'input-error' : ''}`}
          />
          {errors.city && <p className="text-xs text-error-600 mt-1">{errors.city.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            State / Province *
          </label>
          <input
            {...register('state')}
            placeholder="CA"
            className={`input-field ${errors.state ? 'input-error' : ''}`}
          />
          {errors.state && <p className="text-xs text-error-600 mt-1">{errors.state.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Postal Code *
          </label>
          <input
            {...register('postalCode')}
            placeholder="94102"
            className={`input-field ${errors.postalCode ? 'input-error' : ''}`}
          />
          {errors.postalCode && <p className="text-xs text-error-600 mt-1">{errors.postalCode.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Country *
          </label>
          <select
            {...register('country')}
            className={`input-field ${errors.country ? 'input-error' : ''}`}
          >
            <option value="">Select country</option>
            {COUNTRIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.country && <p className="text-xs text-error-600 mt-1">{errors.country.message}</p>}
        </div>
      </div>

      <label className="flex items-center gap-2.5 cursor-pointer">
        <input
          {...register('isDefault')}
          type="checkbox"
          className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
        />
        <span className="text-sm text-slate-600 dark:text-slate-300">Set as default address</span>
      </label>
    </form>
  )
}
