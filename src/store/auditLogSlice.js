import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { auditApi } from '../services/api';

export const fetchAuditLogs = createAsyncThunk('auditLog/fetchAuditLogs', async (params, { rejectWithValue }) => {
  try {
    const response = await auditApi.list(params);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

const auditLogSlice = createSlice({
  name: 'auditLog',
  initialState: {
    items: [],
    total: 0,
    page: 1,
    limit: 20,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuditLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAuditLogs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.auditLogs || action.payload.items || action.payload;
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 20;
      })
      .addCase(fetchAuditLogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default auditLogSlice.reducer;
