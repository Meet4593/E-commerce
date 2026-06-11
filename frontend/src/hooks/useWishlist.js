import { useSelector, useDispatch } from 'react-redux'
import { useCallback } from 'react'
import {
  selectWishlist,
  selectWishlistLoading,
  selectIsInWishlist,
  addToWishlist as addToWishlistAction,
  removeFromWishlist as removeFromWishlistAction,
  moveToCart as moveToCartAction,
} from '../features/wishlistSlice'

export function useWishlist() {
  const dispatch = useDispatch()
  const items = useSelector(selectWishlist)
  const loading = useSelector(selectWishlistLoading)

  const addItem = useCallback((productId) => {
    return dispatch(addToWishlistAction(productId))
  }, [dispatch])

  const removeItem = useCallback((productId) => {
    return dispatch(removeFromWishlistAction(productId))
  }, [dispatch])

  const moveToCart = useCallback((productId) => {
    return dispatch(moveToCartAction(productId))
  }, [dispatch])

  const isInWishlist = useCallback((productId) => {
    return items.some(item =>
      (item._id === productId) ||
      (item.product?._id === productId)
    )
  }, [items])

  return {
    items,
    loading,
    addItem,
    removeItem,
    moveToCart,
    isInWishlist,
    count: items.length,
  }
}

export default useWishlist
