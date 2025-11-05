// store/socketSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Socket } from "socket.io-client";
import { RootState } from "../store";

interface SocketState {
  socket: Socket | null;
  onlineUsers: string[];
}

const initialState: SocketState = {
  socket: null,
  onlineUsers: [],
};

export const socketSlice = createSlice({
  name: "socket",
  initialState,
  reducers: {
    setSocket: (state, action: PayloadAction<Socket>) => {
      (state as any).socket = action.payload;
    },
    clearSocket: (state) => {
      state.socket = null;
    },
    setOnlineUsers: (state, action: PayloadAction<{ data: string[] }>) => {
      // if (state.socket) {
      state.onlineUsers = action.payload.data;
      // }
    },
  },
});

export const { setSocket, clearSocket, setOnlineUsers } = socketSlice.actions;
export const socketSelector = (state: RootState): SocketState => state.socket;

export default socketSlice.reducer;
