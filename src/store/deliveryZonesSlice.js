import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { zonesApi } from '../services/api';

export const fetchZones = createAsyncThunk('deliveryZones/fetchZones', async (params, { rejectWithValue }) => {
  try {
    const response = await zonesApi.list(params);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchZoneById = createAsyncThunk('deliveryZones/fetchZoneById', async (id, { rejectWithValue }) => {
  try {
    const response = await zonesApi.getById(id);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const createZone = createAsyncThunk('deliveryZones/createZone', async (data, { rejectWithValue }) => {
  try {
    const response = await zonesApi.create(data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const updateZone = createAsyncThunk('deliveryZones/updateZone', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await zonesApi.update(id, data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const deleteZone = createAsyncThunk('deliveryZones/deleteZone', async (id, { rejectWithValue }) => {
  try {
    await zonesApi.delete(id);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

const deliveryZonesSlice = createSlice({
  name: 'deliveryZones',
  initialState: {
    items: [],
    selectedZone: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchZones.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchZones.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.zones || action.payload.items || action.payload;
      })
      .addCase(fetchZones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchZoneById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchZoneById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedZone = action.payload.zone || action.payload;
      })
      .addCase(fetchZoneById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createZone.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createZone.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload.zone || action.payload);
      })
      .addCase(createZone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateZone.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateZone.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.zone || action.payload;
        const index = state.items.findIndex((item) => item._id === updated._id || item.id === updated.id);
        if (index !== -1) state.items[index] = updated;
        if (state.selectedZone && (state.selectedZone._id === updated._id || state.selectedZone.id === updated.id)) {
          state.selectedZone = updated;
        }
      })
      .addCase(updateZone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteZone.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteZone.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item._id !== action.payload && item.id !== action.payload);
        if (state.selectedZone && (state.selectedZone._id === action.payload || state.selectedZone.id === action.payload)) {
          state.selectedZone = null;
        }
      })
      .addCase(deleteZone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default deliveryZonesSlice.reducer;
