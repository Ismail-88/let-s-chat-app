"use client";
import SidebarMenu from "@/components/SidebarMenu";
import { useGetCurrentUser } from "@/hooks/useAuth";
import { setOnlineUsers } from "@/redux/slice/socketSlice";
import { connectSocket, getSocket } from "@/utils/socket";
import { useQueryClient } from "@tanstack/react-query";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const queryClient = useQueryClient();
  const { data: user } = useGetCurrentUser();

  const dispatch = useDispatch();
  const userId = user?.data?._id;

  useEffect(() => {
    if (userId) {
      connectSocket(userId);
      const socket = getSocket();
      if (socket) {
        const handleOnlineUsers = (userIds: string[]) => {
          dispatch(setOnlineUsers({ data: userIds }));
        };

        const handleContactsUpdated = () => {
          queryClient.invalidateQueries({ queryKey: ["sidebarChats"] });
        };

        socket.on("getOnlineUsers", handleOnlineUsers);
        socket.on("contactsUpdated", handleContactsUpdated);

        return () => {
          socket.off("getOnlineUsers", handleOnlineUsers);
          socket.off("contactsUpdated", handleContactsUpdated);
        };
      }
    }
  }, [userId, dispatch, queryClient]);
  if (!user) {
    return null;
  }
  return (
    <div className="h-screen bg-base-200 w-full flex text-gray-100">
      <div>
        <SidebarMenu />
      </div>
      <div className="h-full w-full overflow-y-auto">{children}</div>
    </div>
  );
};

export default Layout;
