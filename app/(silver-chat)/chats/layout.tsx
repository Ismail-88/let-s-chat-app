"use client";
import React from "react";
import SidebarChats from "@/components/SidebarChats";
import { chatSelector, setIsChatOpenReducer } from "@/redux/slice/chatSlice";
import { useDispatch, useSelector } from "react-redux";

type ChildProps = {
  onClose: () => void;
};

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactElement<ChildProps>;
}>) => {
  const dispatch = useDispatch();
  const { isChatOpen } = useSelector(chatSelector);

  const handleChatClose = () => {
    dispatch(setIsChatOpenReducer({ data: false }));
  };

  return (
    <div className="flex h-full w-full">
      {/* Sidebar - Hidden on mobile when chat is open */}
      <div
        className={`w-full lg:w-fit transition-transform duration-300 ease-in-out
          ${isChatOpen ? "lg:block hidden" : "block"}
        `}
      >
        <SidebarChats />
      </div>

      {/* Chat Container */}
      <div
        className={`h-full overflow-y-auto flex flex-col justify-center items-center transition-all duration-300 ease-in-out
          ${isChatOpen ? "w-full md:w-full" : "w-full md:w-full hidden lg:flex"}
        `}
      >
        {/* Clone and inject onClose */}
        {React.cloneElement(children, {
          onClose: handleChatClose,
        })}
      </div>
    </div>
  );
};

export default Layout;
