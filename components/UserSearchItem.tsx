import Image from "next/image";
import { Check, Delete, UserPlus, UserX, X } from "lucide-react";
import {
  useAcceptContactRequest,
  useCancelContactRequest,
  useDeleteContact,
  useRejectContactRequest,
  useSendContactRequest,
} from "@/hooks/useChat";

interface User {
  _id: string;
  username: string;
  fullname: string;
  avatar?: string;
  bio?: string;
}

type UserActionType = "send" | "cancel" | "accept" | "reject" | "delete";

interface UserSearchItemProps {
  userData: User;
  actionType?: UserActionType;
}

interface ActionConfig {
  icon: React.ComponentType<{ className?: string }>;
  bgColor: string;
  hoverColor: string;
  textColor: string;
  title: string;
}

const UserSearchItem: React.FC<UserSearchItemProps> = ({ userData, actionType }) => {
  // Hooks
  const sendRequestMutation = useSendContactRequest();
  const cancelRequestMutation = useCancelContactRequest();
  const acceptRequestMutation = useAcceptContactRequest();
  const rejectRequestMutation = useRejectContactRequest();
  const deleteContactMutation = useDeleteContact();

  // Action configurations
  const actionConfigs: Record<UserActionType, ActionConfig> = {
    send: {
      icon: UserPlus,
      bgColor: "bg-blue-500",
      hoverColor: "hover:bg-blue-600",
      textColor: "text-white",
      title: "Send Contact Request",
    },
    cancel: {
      icon: UserX,
      bgColor: "bg-red-800",
      hoverColor: "hover:bg-red-700",
      textColor: "text-white",
      title: "Cancel Contact Request",
    },
    accept: {
      icon: Check,
      bgColor: "bg-[#203539]",
      hoverColor: "hover:bg-[#2f4f55]",
      textColor: "text-green-600",
      title: "Accept Request",
    },
    reject: {
      icon: X,
      bgColor: "bg-[#34303d]",
      hoverColor: "hover:bg-[#443e50]",
      textColor: "text-[#ef4444]",
      title: "Reject Request",
    },
    delete: {
      icon: Delete,
      bgColor: "bg-red-800",
      hoverColor: "hover:bg-red-700",
      textColor: "text-white",
      title: "Remove from Contact",
    },
  };

  // Get current mutation based on action type
  const getCurrentMutation = () => {
    switch (actionType) {
      case "send":
        return sendRequestMutation;
      case "cancel":
        return cancelRequestMutation;
      case "accept":
        return acceptRequestMutation;
      case "reject":
        return rejectRequestMutation;
      case "delete":
        return deleteContactMutation;
      default:
        return null;
    }
  };

  // Handle action click
  const handleActionClick = (action: UserActionType, userId: string) => {
    switch (action) {
      case "send":
        sendRequestMutation.mutate(userId);
        break;
      case "cancel":
        cancelRequestMutation.mutate(userId);
        break;
      case "accept":
        acceptRequestMutation.mutate(userId);
        break;
      case "reject":
        rejectRequestMutation.mutate(userId);
        break;
      case "delete":
        deleteContactMutation.mutate(userId);
        break;
    }
  };

  // Render action button
  const renderActionButton = (action: UserActionType) => {
    const config = actionConfigs[action];
    const mutation = getCurrentMutation();
    const isLoading = mutation?.isPending && mutation?.variables === userData._id;
    const Icon = config.icon;

    return (
      <button
        key={action}
        onClick={() => handleActionClick(action, userData._id)}
        disabled={isLoading}
        className={`p-2 cursor-pointer rounded-full ${config.bgColor} ${config.hoverColor} ${config.textColor} transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center`}
        title={config.title}
      >
        {isLoading ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
        ) : (
          <Icon className="w-5 h-5" />
        )}
      </button>
    );
  };

  // Render action buttons based on type
  const renderActionButtons = () => {
    if (!actionType) return null;

    // Special case for received requests (show both reject and accept)
    if (actionType === "reject") {
      return (
        <>
          {renderActionButton("reject")}
          {renderActionButton("accept")}
        </>
      );
    }

    return renderActionButton(actionType);
  };

  return (
    <div className="flex items-center p-3 transition-all duration-200 hover:bg-gray-800 rounded-lg">
      {/* Avatar */}
      <div className="relative">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {userData.avatar ? (
            <Image
              src={userData.avatar}
              alt={userData.fullname || "user_avatar"}
              className="w-12 h-12 rounded-full object-cover"
              width={48}
              height={48}
            />
          ) : (
            userData.fullname?.charAt(0)?.toUpperCase()
          )}
        </div>
      </div>

      {/* User Info */}
      <div className="flex-1 ml-3 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white truncate">{userData.fullname}</h3>
        </div>
        <div className="flex items-center justify-between mt-1">
          <div className="flex flex-col">
            <p className="text-sm text-gray-400 truncate">@{userData.username}</p>
            {userData.bio && (
              <p className="text-xs text-gray-500 truncate mt-1 max-w-[200px]">{userData.bio}</p>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="ml-3 flex gap-2">{renderActionButtons()}</div>
    </div>
  );
};

export default UserSearchItem;
