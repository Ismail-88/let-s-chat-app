"use client";
import React from "react";
import WelcomeConatiner from "@/components/WelcomeConatiner";
// import { useGetCurrentUser } from "@/hooks/useAuth";
import ContactList from "@/components/ContactList";

const ContactPage = () => {
  // const { data: user } = useGetCurrentUser();
  return (
    <>
      <div className="flex h-full w-full">
        {/* Sidebar - Hidden on mobile when chat is open */}
        <div className="w-full lg:w-fit">
          <ContactList />
        </div>

        {/* Chat Container */}
        <div className="h-full w-full hidden overflow-y-auto lg:flex flex-col justify-center items-center">
          <WelcomeConatiner />
        </div>
      </div>
    </>
  );
};

export default ContactPage;
