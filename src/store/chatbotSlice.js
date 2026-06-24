import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { aiApi } from '../services/api';

export const sendChatMessage = createAsyncThunk('chatbot/sendChatMessage', async (message, { rejectWithValue }) => {
  try {
    const response = await aiApi.chat(message);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

const chatbotSlice = createSlice({
  name: 'chatbot',
  initialState: {
    messages: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.loading = false;
        const reply = action.payload.reply || action.payload.message || action.payload;
        state.messages.push(reply);
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default chatbotSlice.reducer;
