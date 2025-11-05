"use client";
import React, { useState } from "react";
import { LogOut, Settings, UserRoundCog } from "lucide-react";
import useNavigation from "@/hooks/useNavigation";
import { successMessage } from "@/utils/helper";
import { useLogout } from "@/hooks/useAuth";
import { navigationItems } from "@/utils/mockData";
import { disconnectSocket, getSocket } from "@/utils/socket";
import { clearSocket } from "@/redux/slice/socketSlice";
import { useDispatch, useSelector } from "react-redux";
import { chatSelector } from "@/redux/slice/chatSlice";
import AlertModal from "./AlertModal";

const SidebarMenu = () => {
  const [activeItem, setActiveItem] = useState("home");
  const navigate = useNavigation();
  const { mutate: logout } = useLogout();
  const dispatch = useDispatch();
  const { isChatOpen } = useSelector(chatSelector);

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
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-16 lg:h-screen mx-auto border-r border-gray-700 bg-gray-900 flex-col items-center py-4 fixed lg:static">
        {/* Logo/Brand */}
        <div className="mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 flex flex-col space-y-2">
          {navigationItems?.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <div key={item?.id}>
                {item?.isLargeScreen && (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveItem(item.id);
                      navigate(item.link || "/home-page");
                    }}
                    className={`relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group ${
                      isActive
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg"
                        : "text-gray-400 hover:text-white hover:bg-gray-700"
                    }`}
                    title={item.label}
                  >
                    <Icon className="w-6 h-6" />

                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-violet-600 to-blue-600 rounded-r-full"></div>
                    )}

                    {/* Tooltip */}
                    <div className="absolute left-16 bg-gray-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                      {item.label}
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </nav>

        {/* Settings at bottom */}
        <div className="mt-auto">
          <button
            popoverTarget="popover-1"
            onClick={() => setActiveItem("settings")}
            className={`anchor-button w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group dropdown ${
              activeItem === "settings"
                ? "bg-purple-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
            title="Settings"
          >
            <Settings className="w-6 h-6" />

            {/* Active indicator */}
            {activeItem === "settings" && (
              <div className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-purple-600 rounded-r-full"></div>
            )}

            {/* Tooltip */}
            <div className="absolute left-16 bg-gray-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
              Settings
            </div>
          </button>

          <ul
            className="dropdown popover-menu dropdown-top menu w-[120px] rounded-box bg-base-100 shadow-sm"
            popover="auto"
            id="popover-1"
          >
            <div
              className="cursor-pointer py-1 px-2 flex gap-2 items-center"
              onClick={() => navigate("/profile")}
            >
              <UserRoundCog className="w-4 h-4" />
              Profile
            </div>
            <div
              className="cursor-pointer py-1 px-2 flex gap-2 items-center"
              onClick={() =>
                (document.getElementById("logout_modal_2") as HTMLDialogElement)?.showModal()
              }
            >
              <LogOut className="w-4 h-4" />
              Logout
              {/* Logout Modal */}
              <AlertModal
                id="logout_modal_2"
                title="Confirm Logout"
                message="Are you sure you want to logout? You will need to sign in again."
                confirmText="Logout"
                cancelText="Stay"
                type="info"
                onConfirm={handleLogout}
              />
            </div>
          </ul>
        </div>
      </div>

      {/* Mobile Bottom Navigation with Glassmorphism */}
      {!isChatOpen && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
          {/* Glassmorphism Container */}
          <div className="relative">
            {/* Backdrop blur with gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-800/90 to-gray-700/80 backdrop-blur-xl border-t border-white/10"></div>

            {/* Subtle top glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"></div>

            {/* Navigation Content */}
            <div className="relative px-6 py-3 safe-area-pb">
              <div className="flex items-center justify-around">
                {/* Navigation Items */}
                {navigationItems?.slice(0, 4).map((item) => {
                  const Icon = item.icon;
                  const isActive = activeItem === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveItem(item.id);
                        navigate(item.link || "/home-page");
                      }}
                      className="relative flex flex-col items-center space-y-1 group"
                    >
                      {/* Icon Container with Active State */}
                      <div
                        className={`relative p-3 rounded-2xl transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-violet-500/20 to-blue-500/20 backdrop-blur-sm border border-violet-400/30"
                            : "hover:bg-white/5"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 transition-colors duration-300 ${
                            isActive ? "text-violet-400" : "text-gray-400 group-hover:text-white"
                          }`}
                        />

                        {/* Active Glow Effect */}
                        {isActive && (
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/10 to-blue-500/10 blur-sm"></div>
                        )}
                      </div>

                      {/* Label */}
                      <span
                        className={`text-xs font-medium transition-colors duration-300 ${
                          isActive ? "text-violet-400" : "text-gray-500 group-hover:text-gray-300"
                        }`}
                      >
                        {item.label}
                      </span>

                      {/* Active Indicator Dot */}
                      {isActive && (
                        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-violet-400 rounded-full shadow-lg shadow-violet-400/50"></div>
                      )}
                    </button>
                  );
                })}

                {/* Settings Button */}
                {/* <button
                  onClick={() => setActiveItem("settings")}
                  className="relative flex flex-col items-center space-y-1 group"
                >
                  <div
                    className={`relative p-3 rounded-2xl transition-all duration-300 ${
                      activeItem === "settings"
                        ? "bg-gradient-to-br from-violet-500/20 to-blue-500/20 backdrop-blur-sm border border-violet-400/30"
                        : "hover:bg-white/5"
                    }`}
                  >
                    <Settings
                      className={`w-5 h-5 transition-colors duration-300 ${
                        activeItem === "settings"
                          ? "text-violet-400"
                          : "text-gray-400 group-hover:text-white"
                      }`}
                    />

                    {activeItem === "settings" && (
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/10 to-blue-500/10 blur-sm"></div>
                    )}
                  </div>

                  <span
                    className={`text-xs font-medium transition-colors duration-300 ${
                      activeItem === "settings"
                        ? "text-violet-400"
                        : "text-gray-500 group-hover:text-gray-300"
                    }`}
                  >
                    Settings
                  </span>

                  {activeItem === "settings" && (
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-violet-400 rounded-full shadow-lg shadow-violet-400/50"></div>
                  )}
                </button> */}
              </div>
            </div>
          </div>

          {/* Mobile Settings Popover */}
          {/* <div
            className={`lg:hidden fixed bottom-20 right-4 bg-gray-800/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-2 transition-all duration-300 ${
              activeItem === "settings" ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          >
            <div className="space-y-1">
              <button
                className="flex items-center gap-3 w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors duration-200"
                onClick={() => navigate("/profile")}
              >
                <UserRoundCog className="w-5 h-5" />
                <span className="font-medium">Profile</span>
              </button>
              <button
                className="flex items-center gap-3 w-full px-4 py-3 text-left text-red-400 hover:text-red-300 hover:bg-red-500/5 rounded-xl transition-colors duration-200"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div> */}
        </div>
      )}
    </>
  );
};

export default SidebarMenu;
