import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authApi from '../api/authApi'

// ============ Async Thunks ============

export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await authApi.login(credentials)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Login failed')
  }
})

export const register = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const response = await authApi.register(userData)
    return response.data
  } catch (error) {
    let errorMessage = error.response?.data?.message || 'Registration failed'
    if (error.response?.data?.errors) {
      errorMessage = error.response.data.errors.map(err => err.message).join(', ')
    }
    return rejectWithValue(errorMessage)
  }
})

export const logout = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    await authApi.logout()
    return null
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Logout failed')
  }
})

export const checkAuth = createAsyncThunk('auth/checkAuth', async (_, { rejectWithValue, getState }) => {
  try {
    const { auth } = getState()
    if (!auth.token) return rejectWithValue('No token')
    const response = await authApi.getMe()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Auth check failed')
  }
})

export const updateProfile = createAsyncThunk('auth/updateProfile', async (data, { rejectWithValue }) => {
  try {
    const response = await authApi.updateProfile(data)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Update failed')
  }
})

export const changePassword = createAsyncThunk('auth/changePassword', async (data, { rejectWithValue }) => {
  try {
    const response = await authApi.changePassword(data)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Password change failed')
  }
})

// ============ Initial State ============

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  passwordChangeSuccess: false,
}

// ============ Slice ============

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload
      state.user = user
      state.token = token
      state.isAuthenticated = true
      state.error = null
    },
    clearAuth: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
    clearPasswordSuccess: (state) => {
      state.passwordChangeSuccess = false
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        // backend sendTokenResponse returns { success, message, accessToken, user }
        state.user = action.payload.user
        state.token = action.payload.accessToken || action.payload.token
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
      })

    // Register
    builder
      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false
        // backend sendTokenResponse returns { success, message, accessToken, user }
        state.user = action.payload.user
        state.token = action.payload.accessToken || action.payload.token
        state.isAuthenticated = true
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Logout
    builder
      .addCase(logout.pending, (state) => {
        state.loading = true
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
      })
      .addCase(logout.rejected, (state) => {
        state.loading = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
      })

    // Check Auth
    builder
      .addCase(checkAuth.pending, (state) => {
        state.loading = true
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false
        // backend getMe returns { success: true, data: user }
        state.user = action.payload.data || action.payload.user || action.payload
        state.isAuthenticated = true
      })
      .addCase(checkAuth.rejected, (state) => {
        state.loading = false
        state.token = null
        state.isAuthenticated = false
        state.user = null
      })

    // Update Profile
    builder
      .addCase(updateProfile.pending, (state) => {
        state.loading = true
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false
        // backend updateProfile returns { success, message, data: user }
        state.user = action.payload.data || action.payload.user || action.payload
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Change Password
    builder
      .addCase(changePassword.pending, (state) => {
        state.loading = true
        state.passwordChangeSuccess = false
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false
        state.passwordChangeSuccess = true
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { setCredentials, clearAuth, clearError, clearPasswordSuccess } = authSlice.actions

// Selectors
export const selectAuth = (state) => state.auth
export const selectUser = (state) => state.auth.user
export const selectToken = (state) => state.auth.token
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectAuthLoading = (state) => state.auth.loading
export const selectAuthError = (state) => state.auth.error
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin'
export const selectIsSeller = (state) => state.auth.user?.role === 'seller' || state.auth.user?.role === 'admin'

export default authSlice.reducer
