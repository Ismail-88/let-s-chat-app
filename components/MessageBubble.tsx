import React from "react";
import dayjs from "dayjs";
import { Message, User } from "@/utils/interfaceTypes";
import Image from "next/image";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  currentUserData?: User;
  otherUserData?: User;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isOwn,
  currentUserData,
  otherUserData,
}) => {
  const avatarUrl = isOwn ? currentUserData?.avatar || "" : otherUserData?.avatar || "";
  const textAvatar = isOwn
    ? currentUserData?.fullname?.toUpperCase()?.charAt(0) || "U"
    : otherUserData?.fullname?.toUpperCase()?.charAt(0) || "U";

  const timeDisplay = message.createdAt ? dayjs(message.createdAt).format("hh:mm A") : "--:--";

  return (
    <div className={`chat ${isOwn ? "chat-end" : "chat-start"}`}>
      {/* Avatar */}
      <div className="chat-image avatar">
        {avatarUrl ? (
          <div className="w-8 rounded-full">
            <Image alt={` avatar`} src={avatarUrl} className="object-cover" width={8} height={8} />
          </div>
        ) : (
          <div className="avatar avatar-placeholder">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-neutral-content w-8 rounded-full">
              <span className="text-xs font-bold">{textAvatar}</span>
            </div>
          </div>
        )}
      </div>

      {/* Header with name and time */}
      <div className="chat-header">
        {/* <span className="text-sm opacity-70">{message.senderName || "asdas"}</span> */}
        <time className="text-xs opacity-50 mb-1">{timeDisplay}</time>
      </div>

      {/* Message bubble */}
      <div className={`chat-bubble ${isOwn ? "chat-bubble-primary" : ""} max-w-[70%]`}>
        {/* Image if present */}
        {message?.image && (
          <div className="mb-2">
            <Image
              src={message.image}
              alt="Shared image"
              width={200}
              height={200}
              className="rounded-lg max-w-full h-auto"
              style={{ maxHeight: "200px" }}
            />
          </div>
        )}

        {/* Text message */}
        {message?.text && <div className="whitespace-pre-wrap break-words">{message?.text}</div>}
      </div>

      {/* Footer with status (for own messages) */}
      {isOwn && (
        <div className="chat-footer opacity-50">
          <span className="text-xs">
            {message?.status === "sent" && "Sent"}
            {message?.status === "delivered" && "Delivered"}
            {message?.status === "read" && "Read"}
            {message?.status === "sending" && "Sending..."}
          </span>
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
