"use client";
import React from "react";
import { MessageCircle } from "lucide-react";
import { useSidebarChats } from "@/hooks/useChat";
import { useGetCurrentUser } from "@/hooks/useAuth";
import UserSearchItem from "./UserSearchItem"; // Import the component
import SidebarHeader from "./SidebarHeader";
import SidebarFooter from "./SidebarFooter";
import { User } from "@/utils/interfaceTypes";

const ContactList = () => {
  const { data } = useGetCurrentUser();
  const userData = data || [];
  const { data: contactList } = useSidebarChats();

  return (
    <div className="w-full lg:w-[420px] bg-gray-900 border-r border-gray-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <SidebarHeader heading="Contacts" />
      </div>

      {/* Search Results */}
      <div className="flex-1 overflow-y-auto">
        {contactList?.data?.contacts.length > 0 ? (
          <div className="p-2">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
              Contacts ({contactList.data.contacts.length})
            </h2>
            {contactList.data.contacts.map((user: User) => (
              <UserSearchItem key={user._id} userData={user} actionType="delete" />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">{"No Contacts found"}</p>
          </div>
        )}

        {contactList?.data?.receivedContactRequests.length > 0 && (
          <div className="p-2">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
              Contact requests ({contactList.data.receivedContactRequests.length})
            </h2>
            {contactList.data.receivedContactRequests.map((user: User) => (
              <UserSearchItem
                key={user._id}
                userData={user}
                actionType="reject" // This will show both reject and accept buttons
              />
            ))}
          </div>
        )}

        {contactList?.data?.sentContactRequests.length > 0 && (
          <div className="p-2">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
              Your pending requests ({contactList.data.sentContactRequests.length})
            </h2>
            {contactList.data.sentContactRequests.map((user: User) => (
              <UserSearchItem key={user._id} userData={user} actionType="cancel" />
            ))}
          </div>
        )}
      </div>

      {/* User Profile Footer */}
      <SidebarFooter userData={userData} />
    </div>
  );
};

export default ContactList;
