import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as orderApi from '../api/orderApi'

// ============ Async Thunks ============

export const createOrder = createAsyncThunk('orders/createOrder', async (orderData, { rejectWithValue }) => {
  try {
    const response = await orderApi.createOrder(orderData)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to create order')
  }
})

export const fetchAllOrders = createAsyncThunk('orders/fetchAllOrders', async (params, { rejectWithValue }) => {
  try {
    const response = await orderApi.getAllOrders(params)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch all orders')
  }
})

export const updateOrderStatus = createAsyncThunk('orders/updateOrderStatus', async ({ orderId, status }, { rejectWithValue }) => {
  try {
    const response = await orderApi.updateOrderStatus(orderId, status)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update order status')
  }
})

export const fetchMyOrders = createAsyncThunk('orders/fetchMyOrders', async (params, { rejectWithValue }) => {
  try {
    const response = await orderApi.getMyOrders(params)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch orders')
  }
})

export const fetchOrder = createAsyncThunk('orders/fetchOrder', async (orderId, { rejectWithValue }) => {
  try {
    const response = await orderApi.getOrder(orderId)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch order')
  }
})

export const cancelOrder = createAsyncThunk('orders/cancelOrder', async (orderId, { rejectWithValue }) => {
  try {
    const response = await orderApi.cancelOrder(orderId)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to cancel order')
  }
})

// ============ Initial State ============

const initialState = {
  orders: [],
  order: null,
  loading: false,
  creating: false,
  error: null,
  pagination: {
    page: 1,
    total: 0,
    totalPages: 0,
  },
}

// ============ Slice ============

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearOrder: (state) => {
      state.order = null
    },
    clearOrderError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Create Order
    builder
      .addCase(createOrder.pending, (state) => { state.creating = true; state.error = null })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.creating = false
        state.order = action.payload.order || action.payload
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.creating = false
        state.error = action.payload
      })

    // Fetch My Orders
    builder
      .addCase(fetchMyOrders.pending, (state) => { state.loading = true })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false
        state.orders = action.payload.data || action.payload.orders || action.payload
        state.pagination = {
          total: action.payload.total || 0,
          totalPages: action.payload.totalPages || 0,
          page: action.payload.currentPage || 1
        }
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Fetch All Orders (Admin)
    builder
      .addCase(fetchAllOrders.pending, (state) => { state.loading = true })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false
        state.orders = action.payload.data || action.payload.orders || action.payload
        state.pagination = {
          total: action.payload.total || 0,
          totalPages: action.payload.totalPages || 0,
          page: action.payload.currentPage || 1
        }
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Update Order Status (Admin)
    builder
      .addCase(updateOrderStatus.pending, (state) => { state.loading = true })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false
        const updated = action.payload.data || action.payload.order || action.payload
        state.orders = state.orders.map(o => o._id === updated._id ? updated : o)
        if (state.order?._id === updated._id) state.order = updated
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Fetch Single Order
    builder
      .addCase(fetchOrder.pending, (state) => { state.loading = true })
      .addCase(fetchOrder.fulfilled, (state, action) => {
        state.loading = false
        state.order = action.payload.order || action.payload
      })
      .addCase(fetchOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Cancel Order
    builder
      .addCase(cancelOrder.pending, (state) => { state.loading = true })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.loading = false
        const updated = action.payload.order || action.payload
        state.orders = state.orders.map(o => o._id === updated._id ? updated : o)
        if (state.order?._id === updated._id) state.order = updated
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearOrder, clearOrderError } = orderSlice.actions

export const selectOrders = (state) => state.orders.orders
export const selectOrder = (state) => state.orders.order
export const selectOrderLoading = (state) => state.orders.loading
export const selectOrderCreating = (state) => state.orders.creating
export const selectOrderError = (state) => state.orders.error

export default orderSlice.reducer
