import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { faqsApi } from '../services/api';

export const fetchFaqs = createAsyncThunk('faqs/fetchFaqs', async (params, { rejectWithValue }) => {
  try {
    const response = await faqsApi.list(params);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchFaqById = createAsyncThunk('faqs/fetchFaqById', async (id, { rejectWithValue }) => {
  try {
    const response = await faqsApi.getById(id);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const createFaq = createAsyncThunk('faqs/createFaq', async (data, { rejectWithValue }) => {
  try {
    const response = await faqsApi.create(data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const updateFaq = createAsyncThunk('faqs/updateFaq', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await faqsApi.update(id, data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const deleteFaq = createAsyncThunk('faqs/deleteFaq', async (id, { rejectWithValue }) => {
  try {
    await faqsApi.delete(id);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

const faqsSlice = createSlice({
  name: 'faqs',
  initialState: {
    items: [],
    selectedFaq: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFaqs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.faqs || action.payload.items || action.payload;
      })
      .addCase(fetchFaqs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchFaqById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedFaq = action.payload.faq || action.payload;
      })
      .addCase(fetchFaqById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createFaq.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createFaq.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload.faq || action.payload);
      })
      .addCase(createFaq.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateFaq.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFaq.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.faq || action.payload;
        const index = state.items.findIndex((item) => item._id === updated._id || item.id === updated.id);
        if (index !== -1) state.items[index] = updated;
        if (state.selectedFaq && (state.selectedFaq._id === updated._id || state.selectedFaq.id === updated.id)) {
          state.selectedFaq = updated;
        }
      })
      .addCase(updateFaq.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteFaq.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFaq.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item._id !== action.payload && item.id !== action.payload);
        if (state.selectedFaq && (state.selectedFaq._id === action.payload || state.selectedFaq.id === action.payload)) {
          state.selectedFaq = null;
        }
      })
      .addCase(deleteFaq.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default faqsSlice.reducer;
