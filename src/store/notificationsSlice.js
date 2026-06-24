import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { notificationsApi } from '../services/api';

export const fetchNotifications = createAsyncThunk('notifications/fetchNotifications', async (_, { rejectWithValue }) => {
  try {
    const response = await notificationsApi.getAll();
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchUnreadCount = createAsyncThunk('notifications/fetchUnreadCount', async (_, { rejectWithValue }) => {
  try {
    const response = await notificationsApi.getUnreadCount();
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const markNotificationRead = createAsyncThunk('notifications/markNotificationRead', async (id, { rejectWithValue }) => {
  try {
    const response = await notificationsApi.markRead(id);
    return { id, data: response.data.data };
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const markAllNotificationsRead = createAsyncThunk('notifications/markAllNotificationsRead', async (_, { rejectWithValue }) => {
  try {
    const response = await notificationsApi.markAllRead();
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const deleteNotification = createAsyncThunk('notifications/deleteNotification', async (id, { rejectWithValue }) => {
  try {
    await notificationsApi.deleteNotification(id);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: [],
    unreadCount: 0,
    loading: false,
    error: null,
  },
  reducers: {
    addNotification(state, action) {
      state.items.unshift(action.payload);
      if (!action.payload.read) {
        state.unreadCount += 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.notifications || action.payload;
        state.unreadCount = state.items.filter((n) => !n.read).length;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchUnreadCount.fulfilled, (state, action) => {
        state.unreadCount = action.payload.unreadCount || action.payload.count || 0;
      })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        const notification = state.items.find(
          (n) => n._id === action.payload.id || n.id === action.payload.id
        );
        if (notification && !notification.read) {
          notification.read = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.items.forEach((n) => { n.read = true; });
        state.unreadCount = 0;
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        state.items = state.items.filter((n) => n._id !== action.payload && n.id !== action.payload);
        state.unreadCount = state.items.filter((n) => !n.read).length;
      });
  },
});

export const { addNotification } = notificationsSlice.actions;
export default notificationsSlice.reducer;
