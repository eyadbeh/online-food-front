import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { productsApi } from '../services/api'

const getError = (error) => error.response?.data?.message || error.response?.data || error.message
const unwrapEntity = (responseData, key) => responseData?.data?.[key] || responseData?.data || responseData?.[key] || responseData

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (params, { rejectWithValue }) => {
  try {
    const response = await productsApi.list(params)
    return { ...(response.data.data || {}), ...(response.data.pagination || {}) }
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const fetchProductById = createAsyncThunk('products/fetchProductById', async (id, { rejectWithValue }) => {
  try {
    const response = await productsApi.getById(id)
    return unwrapEntity(response.data, 'product')
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const createProduct = createAsyncThunk('products/createProduct', async (data, { rejectWithValue }) => {
  try {
    const response = await productsApi.create(data)
    return unwrapEntity(response.data, 'product')
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const updateProduct = createAsyncThunk('products/updateProduct', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await productsApi.update(id, data)
    return unwrapEntity(response.data, 'product')
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const deleteProduct = createAsyncThunk('products/deleteProduct', async (id, { rejectWithValue }) => {
  try {
    await productsApi.delete(id)
    return id
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const toggleProductAvailability = createAsyncThunk('products/toggleProductAvailability', async (id, { rejectWithValue }) => {
  try {
    const response = await productsApi.toggleAvailability(id)
    return unwrapEntity(response.data, 'product')
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    selectedProduct: null,
    total: 0,
    page: 1,
    limit: 12,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.products || action.payload.items || []
        state.total = action.payload.total || 0
        state.page = action.payload.page || 1
        state.limit = action.payload.limit || 12
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedProduct = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(createProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false
        if (action.payload) state.items.unshift(action.payload)
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false
        const updated = action.payload
        const index = state.items.findIndex((item) => item._id === updated?._id || item.id === updated?.id)
        if (index !== -1) state.items[index] = updated
        if (state.selectedProduct && (state.selectedProduct._id === updated?._id || state.selectedProduct.id === updated?.id)) {
          state.selectedProduct = updated
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.filter((item) => item._id !== action.payload && item.id !== action.payload)
        if (state.selectedProduct && (state.selectedProduct._id === action.payload || state.selectedProduct.id === action.payload)) {
          state.selectedProduct = null
        }
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(toggleProductAvailability.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(toggleProductAvailability.fulfilled, (state, action) => {
        state.loading = false
        const updated = action.payload
        const index = state.items.findIndex((item) => item._id === updated?._id || item.id === updated?.id)
        if (index !== -1) state.items[index] = updated
        if (state.selectedProduct && (state.selectedProduct._id === updated?._id || state.selectedProduct.id === updated?.id)) {
          state.selectedProduct = updated
        }
      })
      .addCase(toggleProductAvailability.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default productsSlice.reducer
