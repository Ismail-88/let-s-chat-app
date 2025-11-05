import { io, Socket } from "socket.io-client";
import { BASE_URL } from "./constant";

let socket: Socket | null = null;

export const connectSocket = (userId: string) => {
  if (!socket) {
    socket = io(BASE_URL, {
      withCredentials: true,
      transports: ["websocket"],
      query: { userId },
      path: "/socket.io",
    });

    socket.on("connect", () => {
      socket?.emit("join", userId);
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connect error:", err.message);
    });

    socket.on("disconnect", (reason) => {
      console.warn("Socket disconnected:", reason);
    });
  }
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
