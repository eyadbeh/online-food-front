import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { couponsApi } from '../services/api';

export const fetchCoupons = createAsyncThunk('coupons/fetchCoupons', async (params, { rejectWithValue }) => {
  try {
    const response = await couponsApi.list(params);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchCouponById = createAsyncThunk('coupons/fetchCouponById', async (id, { rejectWithValue }) => {
  try {
    const response = await couponsApi.getById(id);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const createCoupon = createAsyncThunk('coupons/createCoupon', async (data, { rejectWithValue }) => {
  try {
    const response = await couponsApi.create(data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const updateCoupon = createAsyncThunk('coupons/updateCoupon', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await couponsApi.update(id, data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const deleteCoupon = createAsyncThunk('coupons/deleteCoupon', async (id, { rejectWithValue }) => {
  try {
    await couponsApi.delete(id);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

const couponsSlice = createSlice({
  name: 'coupons',
  initialState: {
    items: [],
    selectedCoupon: null,
    total: 0,
    page: 1,
    limit: 10,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoupons.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCoupons.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.coupons || action.payload.items || action.payload;
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
      })
      .addCase(fetchCoupons.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCouponById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCouponById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCoupon = action.payload.coupon || action.payload;
      })
      .addCase(fetchCouponById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createCoupon.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCoupon.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload.coupon || action.payload);
      })
      .addCase(createCoupon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateCoupon.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCoupon.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.coupon || action.payload;
        const index = state.items.findIndex((item) => item._id === updated._id || item.id === updated.id);
        if (index !== -1) state.items[index] = updated;
        if (state.selectedCoupon && (state.selectedCoupon._id === updated._id || state.selectedCoupon.id === updated.id)) {
          state.selectedCoupon = updated;
        }
      })
      .addCase(updateCoupon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteCoupon.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCoupon.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item._id !== action.payload && item.id !== action.payload);
        if (state.selectedCoupon && (state.selectedCoupon._id === action.payload || state.selectedCoupon.id === action.payload)) {
          state.selectedCoupon = null;
        }
      })
      .addCase(deleteCoupon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default couponsSlice.reducer;
