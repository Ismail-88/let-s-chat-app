import React from "react";
import useNavigation from "@/hooks/useNavigation";
import Image from "next/image";
import { MoreHorizontal } from "lucide-react";
import { ApiUserResponse } from "@/utils/interfaceTypes";

interface FooterProps {
  userData: ApiUserResponse;
}

const SidebarFooter: React.FC<FooterProps> = ({ userData }) => {
  const navigate = useNavigation();

  return (
    <div
      className="p-4 border-t border-gray-800 cursor-pointer hover:bg-gray-800 transition-colors hidden lg:block"
      onClick={() => navigate("/profile")}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-semibold">
              {userData?.data?.avatar ? (
                <Image
                  src={userData.data.avatar}
                  alt="You"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div>{userData.data.fullname.charAt(0)}</div>
              )}
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
          </div>
          <div className="ml-3">
            <p className="font-medium text-white">{userData.data.fullname}</p>
            <p className="text-sm text-gray-400">Online</p>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-gray-800 transition-colors">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  );
};

export default SidebarFooter;
