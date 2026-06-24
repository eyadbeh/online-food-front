import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { cartApi } from '../services/api'

const emptyCart = { cart: null, items: [], subtotal: 0, totalItems: 0 }

const normalizeCart = (responseData) => {
  const data = responseData?.data ?? responseData ?? {}
  const cart = data.cart ?? data
  const items = Array.isArray(cart?.items) ? cart.items : []
  const subtotal = Number(cart?.subtotal ?? items.reduce((sum, item) => {
    const quantity = item.quantity || 0
    const unitPrice = item.unitPrice ?? item.price ?? item.product?.discountedPrice ?? item.product?.price ?? 0
    return sum + (item.totalPrice ?? quantity * unitPrice)
  }, 0)) || 0
  const totalItems = Number(cart?.totalItems ?? items.reduce((sum, item) => sum + (item.quantity || 0), 0)) || 0

  return { cart, items, subtotal, totalItems }
}

const applyCart = (state, payload) => {
  const normalized = payload || emptyCart
  state.cart = normalized.cart
  state.items = normalized.items
  state.subtotal = normalized.subtotal
  state.totalItems = normalized.totalItems
}

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const response = await cartApi.get()
    return normalizeCart(response.data)
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

export const addToCart = createAsyncThunk('cart/addToCart', async (data, { rejectWithValue }) => {
  try {
    const response = await cartApi.addItem(data)
    return normalizeCart(response.data)
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message)
  }
})

export const updateCartItem = createAsyncThunk('cart/updateCartItem', async ({ productId, data }, { rejectWithValue }) => {
  try {
    const response = await cartApi.updateItem(productId, data)
    return normalizeCart(response.data)
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

export const removeCartItem = createAsyncThunk('cart/removeCartItem', async (productId, { rejectWithValue }) => {
  try {
    const response = await cartApi.removeItem(productId)
    return normalizeCart(response.data)
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

export const clearCart = createAsyncThunk('cart/clearCart', async (_, { rejectWithValue }) => {
  try {
    const response = await cartApi.clear()
    return normalizeCart(response.data)
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

export const mergeCart = createAsyncThunk('cart/mergeCart', async (guestId, { rejectWithValue }) => {
  try {
    const response = await cartApi.merge(guestId)
    return normalizeCart(response.data)
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    ...emptyCart,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false
        applyCart(state, action.payload)
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(addToCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false
        applyCart(state, action.payload)
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false
        applyCart(state, action.payload)
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(removeCartItem.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.loading = false
        applyCart(state, action.payload)
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(clearCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.loading = false
        applyCart(state, action.payload || emptyCart)
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(mergeCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(mergeCart.fulfilled, (state, action) => {
        state.loading = false
        applyCart(state, action.payload)
      })
      .addCase(mergeCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default cartSlice.reducer
