import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { dashboardApi } from '../services/api'

export const fetchSummary = createAsyncThunk('analytics/fetchSummary', async (_, { rejectWithValue }) => {
  try {
    const response = await dashboardApi.getSummary()
    return response.data.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

export const fetchRevenuePerDay = createAsyncThunk('analytics/fetchRevenuePerDay', async (params, { rejectWithValue }) => {
  try {
    const response = await dashboardApi.getRevenuePerDay(params)
    return response.data.data?.revenuePerDay || []
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

export const fetchTopProducts = createAsyncThunk('analytics/fetchTopProducts', async (params, { rejectWithValue }) => {
  try {
    const response = await dashboardApi.getTopProducts(params)
    return response.data.data?.topProducts || []
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.response?.data || error.message)
  }
})

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    summary: null,
    revenuePerDay: [],
    topProducts: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSummary.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.loading = false
        state.summary = action.payload || null
      })
      .addCase(fetchSummary.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchRevenuePerDay.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRevenuePerDay.fulfilled, (state, action) => {
        state.loading = false
        state.revenuePerDay = action.payload
      })
      .addCase(fetchRevenuePerDay.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchTopProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTopProducts.fulfilled, (state, action) => {
        state.loading = false
        state.topProducts = action.payload
      })
      .addCase(fetchTopProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default analyticsSlice.reducer
