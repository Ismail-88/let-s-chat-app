"use client";
import { useLogout } from "@/hooks/useAuth";
import useNavigation from "@/hooks/useNavigation";
import { clearSocket } from "@/redux/slice/socketSlice";
import { successMessage } from "@/utils/helper";
import { disconnectSocket, getSocket } from "@/utils/socket";
import { LogOut, MessageCircle, Plus, Receipt } from "lucide-react";
import React from "react";
import { useDispatch } from "react-redux";
import AlertModal from "./AlertModal";
import BillSplitModal from "./BillSplitModal";

interface HeaderProps {
  heading?: string;
}

const SidebarHeader: React.FC<HeaderProps> = ({ heading = "Heading" }) => {
  const navigate = useNavigation();
  const { mutate: logout } = useLogout();
  const dispatch = useDispatch();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: async (data) => {
        successMessage(data.message || "Logged out successfully");
        const socket = getSocket();

        if (socket && socket.connected) {
          socket.emit("manualLogout");
        }

        disconnectSocket();
        dispatch(clearSocket());
        await fetch("/api/logout", { method: "POST" });
        navigate("/login");
      },
      onError: (err) => {
        console.error("Logout failed:", err);
      },
    });
  };

  return (
    <div className="flex items-center justify-between mb-4">
      <h1 className="text-xl font-bold text-white flex items-center">
        <MessageCircle className="w-6 h-6 mr-2 text-blue-500" />
        {heading}
      </h1>
      <div className="flex items-center space-x-2">
        <button
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          onClick={() => navigate("/search")}
        >
          <Plus className="w-5 h-5 text-gray-400" />
        </button>

        <button
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          onClick={() => (document.getElementById("bill_split_modal") as HTMLDialogElement)?.showModal()}
          title="Bill Split"
        >
          <Receipt className="w-5 h-5 text-gray-400" />
        </button>

        <div
          className="cursor-pointer py-1 px-2 flex gap-2 items-center text-gray-400 lg:hidden"
          onClick={() =>
            (document.getElementById("logout_modal") as HTMLDialogElement)?.showModal()
          }
        >
          <LogOut className="w-4 h-4" />
          {/* Logout Modal */}
          <AlertModal
            id="logout_modal"
            title="Confirm Logout"
            message="Are you sure you want to logout? You will need to sign in again."
            confirmText="Logout"
            cancelText="Stay"
            type="info"
            onConfirm={handleLogout}
          />
        </div>
      </div>
      <BillSplitModal id="bill_split_modal" />
    </div>
  );
};

export default SidebarHeader;
