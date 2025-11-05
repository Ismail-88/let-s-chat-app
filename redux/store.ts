import { combineReducers, configureStore } from "@reduxjs/toolkit";
import chatSelector from "./slice/chatSlice";
import socketSelector from "./slice/socketSlice";

// Root reducer
const rootReducer = combineReducers({
  chat: chatSelector,
  socket: socketSelector, // likely holds socket instance
});

// Store
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["socket/setSocket"], // <-- if you dispatch this
        ignoredPaths: ["socket.socketInstance"], // <-- adapt this to your actual state shape
      },
    }),
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
