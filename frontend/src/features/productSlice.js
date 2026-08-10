import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as productApi from '../api/productApi'

// ============ Async Thunks ============

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (params, { rejectWithValue }) => {
  try {
    const response = await productApi.getAllProducts(params)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch products')
  }
})

export const fetchProduct = createAsyncThunk('products/fetchProduct', async (slug, { rejectWithValue }) => {
  try {
    const response = await productApi.getProduct(slug)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch product')
  }
})

export const fetchFeatured = createAsyncThunk('products/fetchFeatured', async (_, { rejectWithValue }) => {
  try {
    const response = await productApi.getFeatured()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch featured products')
  }
})

export const fetchTopSelling = createAsyncThunk('products/fetchTopSelling', async (_, { rejectWithValue }) => {
  try {
    const response = await productApi.getTopSelling()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch top selling products')
  }
})

export const fetchRelated = createAsyncThunk('products/fetchRelated', async (slug, { rejectWithValue }) => {
  try {
    const response = await productApi.getRelated(slug)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch related products')
  }
})

export const searchProducts = createAsyncThunk('products/searchProducts', async (query, { rejectWithValue }) => {
  try {
    const response = await productApi.searchProducts(query)
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Search failed')
  }
})

// ============ Initial State ============

const initialState = {
  products: [],
  product: null,
  featured: [],
  topSelling: [],
  related: [],
  searchResults: [],
  filters: {
    category: '',
    minPrice: 0,
    maxPrice: 100000,
    rating: 0,
    inStock: false,
    sort: 'newest',
  },
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  },
  loading: false,
  searchLoading: false,
  featuredLoading: false,
  error: null,
}

// ============ Slice ============

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1
    },
    resetFilters: (state) => {
      state.filters = initialState.filters
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    clearProduct: (state) => {
      state.product = null
    },
    clearSearchResults: (state) => {
      state.searchResults = []
    },
  },
  extraReducers: (builder) => {
    // Fetch Products
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload.data || []
        state.pagination = {
          page: action.payload.currentPage || 1,
          totalPages: action.payload.totalPages || 0,
          total: action.payload.total || 0,
          limit: state.pagination.limit
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Fetch Single Product
    builder
      .addCase(fetchProduct.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.loading = false
        state.product = action.payload.data || action.payload
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Fetch Featured
    builder
      .addCase(fetchFeatured.pending, (state) => { state.featuredLoading = true })
      .addCase(fetchFeatured.fulfilled, (state, action) => {
        state.featuredLoading = false
        state.featured = action.payload.data || []
      })
      .addCase(fetchFeatured.rejected, (state) => { state.featuredLoading = false })

    // Fetch Top Selling
    builder
      .addCase(fetchTopSelling.pending, (state) => { state.loading = true })
      .addCase(fetchTopSelling.fulfilled, (state, action) => {
        state.loading = false
        state.topSelling = action.payload.data || []
      })
      .addCase(fetchTopSelling.rejected, (state) => { state.loading = false })

    // Fetch Related
    builder
      .addCase(fetchRelated.fulfilled, (state, action) => {
        state.related = action.payload.data || []
      })

    // Search Products
    builder
      .addCase(searchProducts.pending, (state) => { state.searchLoading = true })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.searchLoading = false
        state.searchResults = action.payload.data || []
      })
      .addCase(searchProducts.rejected, (state) => { state.searchLoading = false })
  },
})

export const { setFilters, resetFilters, setPage, clearProduct, clearSearchResults } = productSlice.actions

// Selectors
export const selectProducts = (state) => state.products.products
export const selectProduct = (state) => state.products.product
export const selectFeatured = (state) => state.products.featured
export const selectTopSelling = (state) => state.products.topSelling
export const selectRelated = (state) => state.products.related
export const selectSearchResults = (state) => state.products.searchResults
export const selectFilters = (state) => state.products.filters
export const selectPagination = (state) => state.products.pagination
export const selectProductsLoading = (state) => state.products.loading
export const selectSearchLoading = (state) => state.products.searchLoading

export default productSlice.reducer
