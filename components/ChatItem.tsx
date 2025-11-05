import Image from "next/image";
import { Chat } from "@/utils/interfaceTypes";
import { Users } from "lucide-react";
import { useSelector } from "react-redux";
import { socketSelector } from "@/redux/slice/socketSlice";

interface ExtendedChat extends Chat {
  avatar?: string;
  fullname?: string;
  typing?: boolean;
  unread?: number;
  isGroup?: boolean;
  lastMessage?: string;
  time?: string;
}

interface ChatItemProps {
  chat: ExtendedChat;
  isActiveChat: boolean;
}

const ChatItem: React.FC<ChatItemProps> = ({ chat, isActiveChat = false }) => {
  const { onlineUsers } = useSelector(socketSelector) || [];

  return (
    <div
      className={`flex items-center p-3 cursor-pointer transition-all duration-200 hover:bg-gray-800 ${
        isActiveChat ? "bg-blue-900/20 border-r-2 border-blue-500" : ""
      } `}
    >
      <div className="relative">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {chat.avatar ? (
            <Image
              src={chat?.avatar}
              alt={chat?.fullname || "user_avatar"}
              className="w-12 h-12 rounded-full object-cover"
              width={12}
              height={12}
            />
          ) : chat.isGroup ? (
            <Users className="w-6 h-6" />
          ) : (
            chat?.fullname?.charAt(0)
          )}
        </div>
        {onlineUsers?.includes(chat._id) && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
        )}
      </div>

      <div className="flex-1 ml-3 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white truncate">{chat?.fullname}</h3>
          <span className="text-xs text-gray-500 dark:text-gray-400">{chat.time}</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
            {chat.typing ? (
              <span className="text-blue-500 italic">typing...</span>
            ) : (
              chat?.lastMessage
            )}
          </p>
          {chat?.unread && chat?.unread > 0 && (
            <>
              <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                {chat?.unread}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatItem;
