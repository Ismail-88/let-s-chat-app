"use client";
import React, { useState } from "react";
import { Search, MessageCircle } from "lucide-react";
import { useSearchUsers } from "@/hooks/useChat";
import { useGetCurrentUser } from "@/hooks/useAuth";
import useDebounce from "@/hooks/useDebounce";
import UserSearchItem from "./UserSearchItem"; // Import the component
import SidebarHeader from "./SidebarHeader";
import SidebarFooter from "./SidebarFooter";
import { User } from "@/utils/interfaceTypes";

const SearchList = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const { data } = useGetCurrentUser();
  const userData = data || [];

  const debouncedSearch = useDebounce(searchTerm, 500);
  const { data: usersList, isLoading } = useSearchUsers(debouncedSearch);

  return (
    <div className="w-full lg:w-[420px] bg-gray-900 border-r border-gray-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <SidebarHeader heading="Search" />
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search for users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
          />
        </div>
      </div>

      {/* Search Results */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-2 text-gray-400">Searching...</span>
          </div>
        ) : searchTerm && usersList?.data?.length === 0 ? (
          <div className="text-center py-8">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No users found</p>
          </div>
        ) : usersList?.data?.length > 0 ? (
          <div className="p-2">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
              USERS ({usersList.data.length})
            </h2>
            {usersList.data.map((user: User) => (
              <UserSearchItem key={user._id} userData={user} actionType="send" />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">
              {searchTerm ? "No users found" : "Search for users to connect"}
            </p>
          </div>
        )}
      </div>

      {/* User Profile Footer */}
      <SidebarFooter userData={userData} />
    </div>
  );
};

export default SearchList;
