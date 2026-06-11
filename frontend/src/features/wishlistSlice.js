import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as wishlistApi from '../api/wishlistApi'

// ============ Async Thunks ============

export const fetchWishlist = createAsyncThunk('wishlist/fetchWishlist', async (_, { rejectWithValue }) => {
  try {
    const response = await wishlistApi.getWishlist()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch wishlist')
  }
})

export const addToWishlist = createAsyncThunk('wishlist/addToWishlist', async (productId, { rejectWithValue }) => {
  try {
    const response = await wishlistApi.addToWishlist(productId)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to add to wishlist')
  }
})

export const removeFromWishlist = createAsyncThunk('wishlist/removeFromWishlist', async (productId, { rejectWithValue }) => {
  try {
    const response = await wishlistApi.removeFromWishlist(productId)
    return { ...response.data, productId }
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to remove from wishlist')
  }
})

export const moveToCart = createAsyncThunk('wishlist/moveToCart', async (productId, { rejectWithValue }) => {
  try {
    const response = await wishlistApi.moveToCart(productId)
    return { ...response.data, productId }
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to move to cart')
  }
})

// ============ Initial State ============

const initialState = {
  items: [],
  loading: false,
  error: null,
}

// ============ Slice ============

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlistState: (state) => {
      state.items = []
    },
  },
  extraReducers: (builder) => {
    // Fetch Wishlist
    builder
      .addCase(fetchWishlist.pending, (state) => { state.loading = true })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || action.payload || []
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Add to Wishlist
    builder
      .addCase(addToWishlist.pending, (state) => { state.loading = true })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || action.payload || state.items
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Remove From Wishlist
    builder
      .addCase(removeFromWishlist.pending, (state) => { state.loading = true })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.loading = false
        if (action.payload.items) {
          state.items = action.payload.items
        } else {
          state.items = state.items.filter(item =>
            (item._id || item.product?._id) !== action.payload.productId
          )
        }
      })
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Move to Cart
    builder
      .addCase(moveToCart.pending, (state) => { state.loading = true })
      .addCase(moveToCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.filter(item =>
          (item._id || item.product?._id) !== action.payload.productId
        )
      })
      .addCase(moveToCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearWishlistState } = wishlistSlice.actions

export const selectWishlist = (state) => state.wishlist.items
export const selectWishlistLoading = (state) => state.wishlist.loading
export const selectIsInWishlist = (productId) => (state) =>
  state.wishlist.items.some(item =>
    (item._id === productId) || (item.product?._id === productId)
  )

export default wishlistSlice.reducer
