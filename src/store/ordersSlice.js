import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { ordersApi } from '../services/api'

const normalizeOrder = (order) => {
  if (!order) return order
  const total = Number(order.totalAmount ?? order.total ?? 0)
  const status = order.orderStatus || order.status || 'pending'
  return {
    ...order,
    status,
    orderStatus: status,
    total,
    totalAmount: total,
    discount: order.discountAmount ?? order.discount ?? 0,
  }
}

const normalizeOrderList = (responseData) => {
  const data = responseData?.data || {}
  const pagination = responseData?.pagination || {}
  const orders = data.orders || data.items || []
  return {
    orders: Array.isArray(orders) ? orders.map(normalizeOrder) : [],
    total: pagination.total ?? data.total ?? 0,
    page: pagination.page ?? data.page ?? 1,
    limit: pagination.limit ?? data.limit ?? 10,
  }
}

const getError = (error) => error.response?.data?.message || error.response?.data || error.message

export const createOrder = createAsyncThunk('orders/createOrder', async (data, { rejectWithValue }) => {
  try {
    const response = await ordersApi.create(data)
    const order = response.data.data?.order || response.data.data || response.data
    return normalizeOrder(order)
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const fetchOrders = createAsyncThunk('orders/fetchOrders', async (params, { rejectWithValue }) => {
  try {
    const response = await ordersApi.getMyOrders(params)
    return normalizeOrderList(response.data)
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const fetchOrderById = createAsyncThunk('orders/fetchOrderById', async (id, { rejectWithValue }) => {
  try {
    const response = await ordersApi.getById(id)
    return normalizeOrder(response.data.data?.order || response.data.data || response.data)
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const cancelOrder = createAsyncThunk('orders/cancelOrder', async (id, { rejectWithValue }) => {
  try {
    const response = await ordersApi.cancel(id)
    return normalizeOrder(response.data.data?.order || response.data.data || response.data)
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const fetchAllOrders = createAsyncThunk('orders/fetchAllOrders', async (params, { rejectWithValue }) => {
  try {
    const response = await ordersApi.getAllOrders(params)
    return normalizeOrderList(response.data)
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

export const updateOrderStatus = createAsyncThunk('orders/updateOrderStatus', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await ordersApi.updateStatus(id, data)
    return normalizeOrder(response.data.data?.order || response.data.data || response.data)
  } catch (error) {
    return rejectWithValue(getError(error))
  }
})

const upsertOrder = (state, order) => {
  if (!order) return
  const index = state.items.findIndex((item) => item._id === order._id || item.id === order.id)
  if (index !== -1) state.items[index] = order
  if (state.selectedOrder && (state.selectedOrder._id === order._id || state.selectedOrder.id === order.id)) {
    state.selectedOrder = order
  }
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    items: [],
    selectedOrder: null,
    total: 0,
    page: 1,
    limit: 10,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false
        if (action.payload) state.items.unshift(action.payload)
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.orders
        state.total = action.payload.total
        state.page = action.payload.page
        state.limit = action.payload.limit
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchOrderById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedOrder = action.payload
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cancelOrder.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.loading = false
        upsertOrder(state, action.payload)
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchAllOrders.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.orders
        state.total = action.payload.total
        state.page = action.payload.page
        state.limit = action.payload.limit
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false
        upsertOrder(state, action.payload)
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default ordersSlice.reducer
