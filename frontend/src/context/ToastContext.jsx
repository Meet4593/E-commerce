import { createContext, useContext, useCallback } from 'react'
import toast from 'react-hot-toast'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const success = useCallback((message, options = {}) => {
    return toast.success(message, {
      duration: 4000,
      ...options,
    })
  }, [])

  const error = useCallback((message, options = {}) => {
    return toast.error(message, {
      duration: 5000,
      ...options,
    })
  }, [])

  const info = useCallback((message, options = {}) => {
    return toast(message, {
      icon: 'ℹ️',
      duration: 4000,
      ...options,
    })
  }, [])

  const warning = useCallback((message, options = {}) => {
    return toast(message, {
      icon: '⚠️',
      duration: 4000,
      style: {
        borderLeft: '4px solid #f59e0b',
      },
      ...options,
    })
  }, [])

  const loading = useCallback((message, options = {}) => {
    return toast.loading(message, {
      ...options,
    })
  }, [])

  const dismiss = useCallback((toastId) => {
    if (toastId) {
      toast.dismiss(toastId)
    } else {
      toast.dismiss()
    }
  }, [])

  const promise = useCallback((promise, messages, options = {}) => {
    return toast.promise(promise, messages, options)
  }, [])

  const value = { success, error, info, warning, loading, dismiss, promise }

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  // Fallback: return toast directly if not in provider
  if (!context) {
    return {
      success: toast.success,
      error: toast.error,
      info: (msg) => toast(msg, { icon: 'ℹ️' }),
      warning: (msg) => toast(msg, { icon: '⚠️' }),
      loading: toast.loading,
      dismiss: toast.dismiss,
      promise: toast.promise,
    }
  }
  return context
}

export default ToastContext
