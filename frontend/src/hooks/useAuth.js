import { useSelector, useDispatch } from 'react-redux'
import { useCallback } from 'react'
import {
  selectUser,
  selectIsAuthenticated,
  selectIsAdmin,
  selectIsSeller,
  selectAuthLoading,
  selectAuthError,
  login as loginAction,
  logout as logoutAction,
  register as registerAction,
} from '../features/authSlice'

export function useAuth() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isAdmin = useSelector(selectIsAdmin)
  const isSeller = useSelector(selectIsSeller)
  const loading = useSelector(selectAuthLoading)
  const error = useSelector(selectAuthError)

  const login = useCallback((credentials) => dispatch(loginAction(credentials)), [dispatch])
  const logout = useCallback(() => dispatch(logoutAction()), [dispatch])
  const register = useCallback((data) => dispatch(registerAction(data)), [dispatch])

  return {
    user,
    isAuthenticated,
    isAdmin,
    isSeller,
    loading,
    error,
    login,
    logout,
    register,
  }
}

export default useAuth
