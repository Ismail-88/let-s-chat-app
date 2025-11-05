import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store"; // Adjust path based on your project structure

interface chatSliceState {
  getActiveChat: any;
  messages?: any[];
  isChatOpen: boolean;
}

// Initial state
const initialState: chatSliceState = {
  getActiveChat: {},
  messages: [],
  isChatOpen: false,
};

// Define the slice
const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    chatListReducer: (state, action: PayloadAction<{ data: any }>) => {
      state.getActiveChat = action.payload.data;
      return state;
    },
    setMessages: (state, action: PayloadAction<{ messages: any[] }>) => {
      state.messages = action.payload.messages;
      return state;
    },
    setIsChatOpenReducer: (state, action: PayloadAction<{ data: boolean }>) => {
      state.isChatOpen = action.payload.data;
      return state;
    },
  },
});

// Export actions
export const { chatListReducer, setIsChatOpenReducer } = chatSlice.actions;

// Selector
export const chatSelector = (state: RootState): chatSliceState => state.chat;

// Reducer
export default chatSlice.reducer;
