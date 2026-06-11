import { useState, useEffect, useCallback } from 'react'

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

export function useDebouncedCallback(callback, delay = 300) {
  const [timer, setTimer] = useState(null)

  const debouncedCallback = useCallback((...args) => {
    if (timer) clearTimeout(timer)
    const newTimer = setTimeout(() => {
      callback(...args)
    }, delay)
    setTimer(newTimer)
  }, [callback, delay, timer])

  return debouncedCallback
}

export default useDebounce
