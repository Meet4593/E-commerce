import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as adminApi from '../api/adminApi'

// ============ Async Thunks ============

export const fetchDashboardStats = createAsyncThunk('admin/fetchDashboardStats', async (_, { rejectWithValue }) => {
  try {
    const response = await adminApi.getDashboardStats()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch stats')
  }
})

export const fetchAllUsers = createAsyncThunk('admin/fetchAllUsers', async (params, { rejectWithValue }) => {
  try {
    const response = await adminApi.getAllUsers(params)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch users')
  }
})

export const updateUserRole = createAsyncThunk('admin/updateUserRole', async ({ userId, role }, { rejectWithValue }) => {
  try {
    const response = await adminApi.updateUserRole(userId, role)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update role')
  }
})

export const deleteUser = createAsyncThunk('admin/deleteUser', async (userId, { rejectWithValue }) => {
  try {
    await adminApi.deleteUser(userId)
    return userId
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to delete user')
  }
})

export const fetchRevenueAnalytics = createAsyncThunk('admin/fetchRevenueAnalytics', async (params, { rejectWithValue }) => {
  try {
    const response = await adminApi.getRevenueAnalytics(params)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch analytics')
  }
})

export const toggleUserActive = createAsyncThunk('admin/toggleUserActive', async (userId, { rejectWithValue }) => {
  try {
    const response = await adminApi.toggleUserActive(userId)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to toggle user status')
  }
})

// ============ Initial State ============

const initialState = {
  stats: null,
  revenueAnalytics: [],
  users: [],
  loading: false,
  error: null,
  usersPagination: {
    page: 1,
    total: 0,
    totalPages: 0,
  },
}

// ============ Slice ============

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Dashboard Stats
    builder
      .addCase(fetchDashboardStats.pending, (state) => { state.loading = true })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false
        state.stats = action.payload
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // All Users
    builder
      .addCase(fetchAllUsers.pending, (state) => { state.loading = true })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload.users || action.payload
        state.usersPagination = action.payload.pagination || state.usersPagination
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Update User Role
    builder
      .addCase(updateUserRole.fulfilled, (state, action) => {
        const updated = action.payload.user || action.payload
        state.users = state.users.map(u => u._id === updated._id ? updated : u)
      })

    // Delete User
    builder
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(u => u._id !== action.payload)
      })

    // Revenue Analytics
    builder
      .addCase(fetchRevenueAnalytics.pending, (state) => { state.loading = true })
      .addCase(fetchRevenueAnalytics.fulfilled, (state, action) => {
        state.loading = false
        state.revenueAnalytics = action.payload
      })
      .addCase(fetchRevenueAnalytics.rejected, (state) => { state.loading = false })

    // Toggle User Active
    builder
      .addCase(toggleUserActive.fulfilled, (state, action) => {
        const updated = action.payload.user || action.payload
        state.users = state.users.map(u => u._id === updated._id ? updated : u)
      })
  },
})

export const { clearAdminError } = adminSlice.actions

export const selectAdminStats = (state) => state.admin.stats
export const selectAdminUsers = (state) => state.admin.users
export const selectAdminLoading = (state) => state.admin.loading
export const selectRevenueAnalytics = (state) => state.admin.revenueAnalytics

export default adminSlice.reducer
