"use client";
import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import useNavigation from "@/hooks/useNavigation";
import { useSidebarChats } from "@/hooks/useChat";
import { useParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { chatListReducer, setIsChatOpenReducer } from "@/redux/slice/chatSlice";
import { useGetCurrentUser } from "@/hooks/useAuth";
import { Chat } from "@/utils/interfaceTypes";
import ChatItem from "./ChatItem";
import SidebarFooter from "./SidebarFooter";
import SidebarHeader from "./SidebarHeader";

const SidebarChats = () => {
  const [activeChat, setActiveChat] = useState<string | string[]>("");
  const navigate = useNavigation();
  const dispatch = useDispatch<AppDispatch>();

  // Get current user ID (you'll need to implement this based on your auth system)
  const { id } = useParams();
  const chatId = id || ""; // Replace with actual user ID

  const { data: chatsData, isLoading, error } = useSidebarChats();
  const { data: userData } = useGetCurrentUser();

  useEffect(() => {
    // Set active chat based on URL parameter
    if (chatId) {
      setActiveChat(chatId);
      const activeChatData = chatsData?.data?.contacts?.find((chat: Chat) => chat._id === chatId);
      dispatch(chatListReducer({ data: activeChatData }));
    }
  }, [chatId, chatsData]);

  const handleChatClick = (chat: Chat) => {
    dispatch(setIsChatOpenReducer({ data: true }));
    setActiveChat(chat._id);
    // dispatch(chatListReducer({ data: chat })); // Dispatch the chat to Redux store
    navigate(`/chats/${chat._id}`);
    // if (onChatSelect) {
    //   onChatSelect();

    // }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="w-full lg:w-[420px] bg-gray-900 flex items-center justify-center h-full">
        <div className="text-gray-400">Loading chats...</div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="w-full lg:w-[420px] bg-gray-900 flex items-center justify-center">
        <div className="text-red-500">Error loading chats</div>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-[420px] bg-gray-900 border-r border-gray-800 flex flex-col h-full ">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <SidebarHeader heading="Chats" />
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
            Recent Chats
          </h2>
          {chatsData?.data?.contacts?.length > 0 ? (
            chatsData?.data?.contacts?.map((chat: Chat) => (
              <div key={chat._id} onClick={() => handleChatClick(chat)}>
                <ChatItem chat={chat} isActiveChat={activeChat === chat._id} />
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">No chats found</p>
            </div>
          )}
        </div>
      </div>

      {/* User Profile Footer */}
      <SidebarFooter userData={userData} />
    </div>
  );
};

export default SidebarChats;
