import { motion } from 'framer-motion'
import { AlertTriangle, Trash2 } from 'lucide-react'
import Modal from './Modal'
import { InlineSpinner } from './LoadingSpinner'

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
}) {
  const variants = {
    danger: {
      icon: <Trash2 className="w-6 h-6 text-red-500" />,
      iconBg: 'bg-red-100 dark:bg-red-900/30',
      confirmClass: 'btn-danger',
    },
    warning: {
      icon: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
      iconBg: 'bg-yellow-100 dark:bg-yellow-900/30',
      confirmClass: 'btn-primary',
    },
  }

  const config = variants[variant] || variants.danger

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false} closeOnBackdropClick={!loading}>
      <div className="flex flex-col items-center text-center py-2">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${config.iconBg}`}>
          {config.icon}
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{message}</p>

        <div className="flex gap-3 w-full">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 btn-ghost py-2.5 text-sm"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 ${config.confirmClass} py-2.5 text-sm`}
          >
            {loading ? <InlineSpinner size="sm" /> : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  )
}
