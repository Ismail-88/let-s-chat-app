"use client";
import React, { useState, useRef, useEffect } from "react";
import { Send, Smile, Image as Images, X, ArrowLeft, BrushCleaning } from "lucide-react";
import EmojiPicker, { EmojiClickData, Theme } from "emoji-picker-react";
import MessageBubble from "./MessageBubble";
import { useClearChats, useGetMessages } from "@/hooks/useChat";
import { useParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMessageAPI } from "@/api/message";
import { useGetCurrentUser } from "@/hooks/useAuth";
import { chatSelector, setIsChatOpenReducer } from "@/redux/slice/chatSlice";
import { useDispatch, useSelector } from "react-redux";
import { Message } from "@/utils/interfaceTypes";
import { socketSelector } from "@/redux/slice/socketSlice";
import Image from "next/image";
import { getSocket } from "@/utils/socket";
import WelcomeConatiner from "./WelcomeConatiner";

interface MessageResponse {
  data: Message[];
}

const ChatContainer = () => {
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const isTyping = false;
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();

  const { id } = useParams();
  const chatId = Array.isArray(id) ? id[0] : id || "";
  const { getActiveChat } = useSelector(chatSelector);
  const { onlineUsers } = useSelector(socketSelector) || [];
  // Check if the current chat is online
  const isOnline = onlineUsers?.includes(chatId);
  const queryClient = useQueryClient();
  const socket = getSocket();

  // Get current user data
  const { data: user } = useGetCurrentUser();

  // Only fetch messages if chatId is available and valid
  const { data: messageData, isLoading, error, refetch } = useGetMessages(chatId);

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messagePayload: FormData) => {
      return postMessageAPI(chatId, messagePayload);
    },
    onSuccess: () => {
      refetch();
      setMessage("");
      setSelectedImage(null);
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    },
    onError: (error) => {
      console.error("Failed to send message:", error);
    },
  });

  const clearChatsMutation = useClearChats();

  useEffect(() => {
    if (!socket || !chatId) return;

    const handleNewMessage = (newMessage: Message) => {
      if (newMessage.senderId === chatId || newMessage.receiverId === chatId) {
        queryClient.setQueryData<MessageResponse>(["userChats", chatId], (old) => {
          if (!old) return { data: [newMessage] };
          return {
            ...old,
            data: [...old.data, newMessage],
          };
        });
      }
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [socket, chatId]);

  const selectedChat = {
    id: 2,
    name: "Sarah Johnson",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    online: true,
    lastSeen: "Active now",
  };

  // Get messages from API response
  const messages = messageData?.data || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSendMessage = async () => {
    if (!message.trim() && !selectedImage) return;

    const formData = new FormData();
    formData.append("text", message.trim());
    formData.append("type", selectedImage ? "image" : "text");
    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    try {
      await sendMessageMutation.mutateAsync(formData);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTextareaResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const removeSelectedImage = () => {
    setSelectedImage(null);
  };

  const handleChatClose = () => {
    dispatch(setIsChatOpenReducer({ data: false }));
  };
  const onEmojiClick = (emojiObject: EmojiClickData) => {
    const emoji = emojiObject.emoji;
    const cursor = textareaRef.current?.selectionStart || 0;
    const text = message.slice(0, cursor) + emoji + message.slice(cursor);
    setMessage(text);
    setShowEmojiPicker(false);
  };

  // Show welcome screen if no chatId is present
  if (!chatId || chatId.trim() === "") {
    return <WelcomeConatiner />;
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="flex flex-col bg-gray-900 w-full h-full">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-400">Loading messages...</div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col bg-gray-900 w-full h-full">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-red-400">Error loading messages. Please try again.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-gray-900 w-full h-full">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-800 bg-gray-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              className="p-2 rounded-full hover:bg-gray-800 transition-colors"
              onClick={handleChatClose}
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </button>
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                {getActiveChat?.avatar ? (
                  <Image
                    src={getActiveChat?.avatar}
                    alt={getActiveChat?.fullname}
                    width={10}
                    height={10}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <span>{getActiveChat?.fullname?.charAt(0) || "X"}</span>
                )}
              </div>
              {isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
              )}
            </div>
            <div className="ml-3">
              <h2 className="font-semibold text-white">{getActiveChat?.fullname || "No Name"}</h2>
              <p className="text-sm text-gray-400">
                {isTyping ? "typing..." : isOnline ? "Active Now" : "Offline"}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative group">
              <button
                className="p-2 rounded-full hover:bg-gray-800 transition-colors cursor-pointer"
                title="Clear Chats"
                onClick={() => clearChatsMutation.mutate(chatId)}
              >
                <BrushCleaning className="w-5 h-5 text-gray-400" />
              </button>
              <div className="absolute right-12 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                Clear Chats
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4  bg-gray-900">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-gray-400">No messages yet. Start a conversation!</div>
            </div>
          ) : (
            messages.map((msg: Message) => (
              <div key={msg._id}>
                <MessageBubble
                  message={msg}
                  isOwn={msg?.senderId === user?.data?._id}
                  otherUserData={getActiveChat}
                  currentUserData={user?.data}
                />
              </div>
            ))
          )}

          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold mr-3 flex-shrink-0">
                <Image
                  src={selectedChat.avatar}
                  alt={selectedChat.name}
                  width={8}
                  height={8}
                  className="w-8 h-8 rounded-full object-cover"
                />
              </div>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="p-4  dark:border-gray-800 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-3">
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0">
              <label htmlFor="image-upload">
                <Images className="w-5 h-5 text-gray-600 dark:text-gray-400 cursor-pointer" />
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </button>

            {selectedImage && (
              <div className="relative">
                <Image
                  src={URL.createObjectURL(selectedImage)}
                  alt="Preview"
                  width={16}
                  height={16}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <button
                  onClick={removeSelectedImage}
                  className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  handleTextareaResize(e);
                }}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="w-full px-4 py-3 pr-12  bg-gray-800  dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500  text-gray-200  placeholder-gray-400   resize-none max-h-[50px]"
                style={{ minHeight: "30px" }}
                disabled={sendMessageMutation.isPending}
              />
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <Smile className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>

              {showEmojiPicker && (
                <div ref={emojiPickerRef} className="absolute bottom-full right-0 mb-2">
                  <div className="relative">
                    <EmojiPicker
                      onEmojiClick={onEmojiClick}
                      autoFocusSearch={false}
                      theme={Theme.DARK}
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleSendMessage}
              disabled={sendMessageMutation.isPending || (!message.trim() && !selectedImage)}
              className="p-3 bg-gray-800 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-full transition-colors flex-shrink-0"
            >
              {sendMessageMutation.isPending ? (
                <div className="w-5 h-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              ) : (
                <Send className="w-5 h-5 rotate-12" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatContainer;
