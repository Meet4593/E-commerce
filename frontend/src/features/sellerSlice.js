import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as sellerApi from '../api/sellerApi'

// ============ Async Thunks ============

export const fetchSellerDashboardStats = createAsyncThunk(
  'seller/fetchDashboardStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await sellerApi.getSellerDashboardStats()
      // returns { success: true, data: { summary, topProducts, recentOrders, monthlyRevenueChart } }
      return response.data.data || response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch seller stats')
    }
  }
)

export const fetchSellerOrders = createAsyncThunk(
  'seller/fetchSellerOrders',
  async (params, { rejectWithValue }) => {
    try {
      const response = await sellerApi.getSellerOrders(params)
      // returns { success: true, data: [...orders], total, totalPages, currentPage }
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch seller orders')
    }
  }
)

// ============ Initial State ============

const initialState = {
  stats: null,
  orders: [],
  loading: false,
  ordersLoading: false,
  error: null,
  ordersPagination: {
    page: 1,
    total: 0,
    totalPages: 0,
  },
}

// ============ Slice ============

const sellerSlice = createSlice({
  name: 'seller',
  initialState,
  reducers: {
    clearSellerError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Dashboard Stats
    builder
      .addCase(fetchSellerDashboardStats.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSellerDashboardStats.fulfilled, (state, action) => {
        state.loading = false
        state.stats = action.payload
      })
      .addCase(fetchSellerDashboardStats.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Seller Orders
    builder
      .addCase(fetchSellerOrders.pending, (state) => {
        state.ordersLoading = true
        state.error = null
      })
      .addCase(fetchSellerOrders.fulfilled, (state, action) => {
        state.ordersLoading = false
        state.orders = action.payload.data || []
        state.ordersPagination = {
          page: action.payload.currentPage || 1,
          total: action.payload.total || 0,
          totalPages: action.payload.totalPages || 0,
        }
      })
      .addCase(fetchSellerOrders.rejected, (state, action) => {
        state.ordersLoading = false
        state.error = action.payload
      })
  },
})

export const { clearSellerError } = sellerSlice.actions

export const selectSellerStats = (state) => state.seller.stats
export const selectSellerOrders = (state) => state.seller.orders
export const selectSellerLoading = (state) => state.seller.loading
export const selectSellerOrdersLoading = (state) => state.seller.ordersLoading

export default sellerSlice.reducer
