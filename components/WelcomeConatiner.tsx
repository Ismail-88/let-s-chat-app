"use client";
import { useGetCurrentUser } from "@/hooks/useAuth";
// import { ApiUserResponse } from "@/utils/interfaceTypes";
import { MessageCircle, Users, Zap } from "lucide-react";
import Image from "next/image";

// interface WelcomeProps {
//   user: ApiUserResponse;
// }

const WelcomeConatiner = () => {
  const { data } = useGetCurrentUser();
  const user = data || [];

  return (
    <div className="lg:flex hidden flex-col bg-gray-900 w-full h-full">
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          {/* Welcome Avatar */}
          <div className="mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              {user?.data?.avatar ? (
                <Image
                  src={user?.data?.avatar}
                  alt={user?.data?.fullname || "User"}
                  width={96}
                  height={96}
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <span className="text-white font-bold text-2xl">
                  {user?.data?.fullname?.charAt(0) || "U"}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-semibold text-white mb-2">
              Welcome back, {user?.data?.fullname || "User"}!
            </h1>
            <p className="text-gray-400 text-lg mb-8">
              Select a conversation to start chatting with your friends and colleagues.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            <div className="bg-gray-800 rounded-xl p-4 flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-blue-600 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-medium">Instant Messaging</h3>
                <p className="text-gray-400 text-sm">Send messages, images, and emojis</p>
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl p-4 flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-medium">Real-time Status</h3>
                <p className="text-gray-400 text-sm">See who&rsquo;s online and active</p>
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl p-4 flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-medium">Fast & Secure</h3>
                <p className="text-gray-400 text-sm">Lightning-fast and encrypted chats</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-500 text-sm">
              Choose a contact from the sidebar to start your conversation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeConatiner;
