import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as cartApi from '../api/cartApi'

// ============ Async Thunks ============

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const response = await cartApi.getCart()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart')
  }
})

export const addToCart = createAsyncThunk('cart/addToCart', async ({ productId, quantity = 1, variant }, { rejectWithValue }) => {
  try {
    const response = await cartApi.addToCart({ productId, quantity, variant })
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to add to cart')
  }
})

export const updateQuantity = createAsyncThunk('cart/updateQuantity', async ({ itemId, quantity }, { rejectWithValue, getState }) => {
  try {
    const response = await cartApi.updateItem(itemId, { quantity })
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update quantity')
  }
})

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (itemId, { rejectWithValue }) => {
  try {
    const response = await cartApi.removeItem(itemId)
    return { ...response.data, itemId }
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to remove item')
  }
})

export const clearCart = createAsyncThunk('cart/clearCart', async (_, { rejectWithValue }) => {
  try {
    const response = await cartApi.clearCart()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to clear cart')
  }
})

export const applyCoupon = createAsyncThunk('cart/applyCoupon', async (code, { rejectWithValue }) => {
  try {
    const response = await cartApi.applyCoupon(code)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Invalid coupon code')
  }
})

// ============ Helpers ============

const calculateTotals = (items) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)
  return { subtotal, itemCount }
}

// ============ Initial State ============

const initialState = {
  items: [],
  totals: {
    subtotal: 0,
    discount: 0,
    shipping: 0,
    tax: 0,
    total: 0,
    itemCount: 0,
  },
  coupon: null,
  loading: false,
  error: null,
}

// ============ Slice ============

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartLocally: (state, action) => {
      state.items = action.payload
      const { subtotal, itemCount } = calculateTotals(action.payload)
      state.totals.subtotal = subtotal
      state.totals.itemCount = itemCount
    },
    clearCartState: (state) => {
      state.items = []
      state.totals = initialState.totals
      state.coupon = null
    },
    removeCoupon: (state) => {
      state.coupon = null
      state.totals.discount = 0
    },
  },
  extraReducers: (builder) => {
    // Fetch Cart
    builder
      .addCase(fetchCart.pending, (state) => { state.loading = true })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.data?.items || []
        state.totals = action.payload.totals || initialState.totals
        state.coupon = action.payload.data?.couponCode || null
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Add to Cart
    builder
      .addCase(addToCart.pending, (state) => { state.loading = true })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.data?.items || state.items
        state.totals = action.payload.totals || state.totals
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Update Quantity
    builder
      .addCase(updateQuantity.pending, (state) => { state.loading = true })
      .addCase(updateQuantity.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.data?.items || state.items
        state.totals = action.payload.totals || state.totals
      })
      .addCase(updateQuantity.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Remove From Cart
    builder
      .addCase(removeFromCart.pending, (state) => { state.loading = true })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false
        if (action.payload.data?.items) {
          state.items = action.payload.data.items
          state.totals = action.payload.totals || state.totals
        } else {
          state.items = state.items.filter(item => item._id !== action.payload.itemId)
          const { subtotal, itemCount } = calculateTotals(state.items)
          state.totals.subtotal = subtotal
          state.totals.itemCount = itemCount
        }
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Clear Cart
    builder
      .addCase(clearCart.fulfilled, (state) => {
        state.items = []
        state.totals = initialState.totals
        state.coupon = null
      })

    // Apply Coupon
    builder
      .addCase(applyCoupon.pending, (state) => { state.loading = true })
      .addCase(applyCoupon.fulfilled, (state, action) => {
        state.loading = false
        // applyCoupon just returns discount and totals
        // The coupon code isn't explicitly returned so we might need to rely on the thunk arg if we wanted it
        state.totals = action.payload.totals || state.totals
      })
      .addCase(applyCoupon.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { setCartLocally, clearCartState, removeCoupon } = cartSlice.actions

// Selectors
export const selectCart = (state) => state.cart
export const selectCartItems = (state) => state.cart.items
export const selectCartTotals = (state) => state.cart.totals
export const selectCartLoading = (state) => state.cart.loading
export const selectCartItemCount = (state) => state.cart.totals?.itemCount || state.cart.items?.length || 0
export const selectCartCoupon = (state) => state.cart.coupon
export const selectIsInCart = (productId) => (state) =>
  state.cart.items.some(item => item.product?._id === productId || item.productId === productId)

export default cartSlice.reducer
