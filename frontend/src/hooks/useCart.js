import { useSelector, useDispatch } from 'react-redux'
import { useCallback } from 'react'
import {
  selectCartItems,
  selectCartTotals,
  selectCartLoading,
  selectCartItemCount,
  addToCart as addToCartAction,
  removeFromCart as removeFromCartAction,
  updateQuantity as updateQuantityAction,
  fetchCart,
} from '../features/cartSlice'

export function useCart() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const totals = useSelector(selectCartTotals)
  const loading = useSelector(selectCartLoading)
  const itemCount = useSelector(selectCartItemCount)

  const addItem = useCallback((productId, quantity = 1, variant) => {
    return dispatch(addToCartAction({ productId, quantity, variant }))
  }, [dispatch])

  const removeItem = useCallback((itemId) => {
    return dispatch(removeFromCartAction(itemId))
  }, [dispatch])

  const updateQty = useCallback((itemId, quantity) => {
    return dispatch(updateQuantityAction({ itemId, quantity }))
  }, [dispatch])

  const refreshCart = useCallback(() => {
    return dispatch(fetchCart())
  }, [dispatch])

  const isInCart = useCallback((productId) => {
    return items.some(item =>
      item.product?._id === productId ||
      item.productId === productId ||
      item._id === productId
    )
  }, [items])

  return {
    items,
    totals,
    loading,
    itemCount,
    addItem,
    removeItem,
    updateQty,
    refreshCart,
    isInCart,
  }
}

export default useCart
