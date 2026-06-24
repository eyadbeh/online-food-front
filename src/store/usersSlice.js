import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../services/axios';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async (params, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/auth/users', { params });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const toggleUserStatus = createAsyncThunk('users/toggleUserStatus', async (userId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.patch(`/auth/users/${userId}/status`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const updateUserRole = createAsyncThunk('users/updateUserRole', async ({ userId, role }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.patch(`/auth/users/${userId}/role`, { role });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
    total: 0,
    page: 1,
    limit: 10,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.users || action.payload.items || action.payload;
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleUserStatus.fulfilled, (state, action) => {
        const updated = action.payload.user || action.payload;
        const index = state.items.findIndex((u) => u._id === updated._id || u.id === updated.id);
        if (index !== -1) state.items[index] = updated;
      })
      .addCase(updateUserRole.fulfilled, (state, action) => {
        const updated = action.payload.user || action.payload;
        const index = state.items.findIndex((u) => u._id === updated._id || u.id === updated.id);
        if (index !== -1) state.items[index] = updated;
      });
  },
});

export default usersSlice.reducer;
