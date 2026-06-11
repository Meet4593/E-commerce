import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useTheme } from './context/ThemeContext'
import AppRoutes from './routes/index.jsx'
import { checkAuth } from './features/authSlice'

function App() {
  const dispatch = useDispatch()
  const { isDark } = useTheme()

  useEffect(() => {
    // Apply dark mode class to document
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  useEffect(() => {
    // Initialize auth state on app load
    dispatch(checkAuth())
  }, [dispatch])

  return <AppRoutes />
}

export default App
