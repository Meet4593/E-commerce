import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as categoryApi from '../api/categoryApi'

// ============ Async Thunks ============

export const fetchCategories = createAsyncThunk('categories/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const response = await categoryApi.getAllCategories()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories')
  }
})

export const fetchCategory = createAsyncThunk('categories/fetchCategory', async (slug, { rejectWithValue }) => {
  try {
    const response = await categoryApi.getCategory(slug)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch category')
  }
})

export const createCategory = createAsyncThunk('categories/createCategory', async (data, { rejectWithValue }) => {
  try {
    const response = await categoryApi.createCategory(data)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to create category')
  }
})

export const updateCategory = createAsyncThunk('categories/updateCategory', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await categoryApi.updateCategory(id, data)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update category')
  }
})

export const deleteCategory = createAsyncThunk('categories/deleteCategory', async (id, { rejectWithValue }) => {
  try {
    await categoryApi.deleteCategory(id)
    return id
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to delete category')
  }
})

// ============ Initial State ============

const initialState = {
  categories: [],
  category: null,
  loading: false,
  error: null,
}

// ============ Slice ============

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearCategoryError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch Categories
    builder
      .addCase(fetchCategories.pending, (state) => { state.loading = true })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        state.categories = action.payload.data || action.payload
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Fetch Single Category
    builder
      .addCase(fetchCategory.pending, (state) => { state.loading = true })
      .addCase(fetchCategory.fulfilled, (state, action) => {
        state.loading = false
        state.category = action.payload.data || action.payload
      })
      .addCase(fetchCategory.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Create Category (Admin)
    builder
      .addCase(createCategory.pending, (state) => { state.loading = true })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false
        const newCat = action.payload.data || action.payload.category || action.payload
        state.categories.push(newCat)
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Update Category (Admin)
    builder
      .addCase(updateCategory.pending, (state) => { state.loading = true })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false
        const updated = action.payload.data || action.payload.category || action.payload
        state.categories = state.categories.map(c => c._id === updated._id ? updated : c)
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Delete Category (Admin)
    builder
      .addCase(deleteCategory.pending, (state) => { state.loading = true })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loading = false
        state.categories = state.categories.filter(c => c._id !== action.payload)
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearCategoryError } = categorySlice.actions

export const selectCategories = (state) => state.categories.categories
export const selectCategory = (state) => state.categories.category
export const selectCategoryLoading = (state) => state.categories.loading

export default categorySlice.reducer
