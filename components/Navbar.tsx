"use client";
import React from "react";
import { MessageSquare, Settings, User, LogOut } from "lucide-react";
import { useLogout } from "@/hooks/useAuth";
import useNavigation from "@/hooks/useNavigation";
import { clearCookies, successMessage } from "@/utils/helper";
import { useDispatch } from "react-redux";
import { disconnectSocket } from "@/utils/socket";
import { clearSocket } from "@/redux/slice/socketSlice";
interface NavbarProps {
  onSettingsClick?: () => void;
  onProfileClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSettingsClick, onProfileClick }) => {
  const navigate = useNavigation();
  const dispatch = useDispatch();
  const { mutate: logout } = useLogout();
  const handleLogout = () => {
    logout(undefined, {
      onSuccess: (data) => {
        successMessage(data.message || "Logged out successfully");

        // Cookies.remove("__Secure_AT", { path: "/", secure: true, sameSite: "None" });
        // Cookies.remove("__Secure_RT", { path: "/", secure: true, sameSite: "None" });
        clearCookies(); // client-side cookie removal
        fetch("/api/logout", { method: "POST" });
        navigate("/login");
        disconnectSocket();
        dispatch(clearSocket());
      },
      onError: (err) => {
        console.error("Logout failed:", err);
      },
    });
  };
  return (
    <nav className="bg-gray-900 border-b border-gray-700 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left side - Logo/Brand */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-violet-400" />
            <span className="text-xl font-semibold text-gray-100">Sliver Chat</span>
          </div>
        </div>

        {/* Right side - Navigation items */}
        <div className="flex items-center space-x-1">
          {/* Settings */}
          <button
            onClick={onSettingsClick}
            className="flex items-center cursor-pointer space-x-2 px-3 py-2 rounded-lg text-gray-300 hover:text-gray-100 hover:bg-gray-700 transition-colors duration-200"
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Settings</span>
          </button>

          {/* Profile */}
          <button
            onClick={onProfileClick}
            className="flex items-center cursor-pointer space-x-2 px-3 py-2 rounded-lg text-gray-300 hover:text-gray-100 hover:bg-gray-700 transition-colors duration-200"
          >
            <User className="w-4 h-4" />
            <span className="text-sm font-medium">Profile</span>
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center cursor-pointer space-x-2 px-3 py-2 rounded-lg text-gray-300 hover:text-gray-100 hover:bg-gray-700 transition-colors duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
