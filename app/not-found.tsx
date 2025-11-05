"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Home, MessageCircle, ArrowLeft, Search, RefreshCw } from "lucide-react";

const NotFoundPage = () => {
  const router = useRouter();

  const handleNavigateToChats = () => {
    router.push("/chats");
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleGoHome = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* 404 Number with Gradient */}
        <div className="mb-8">
          <h1 className="text-9xl md:text-[12rem] font-bold bg-gradient-to-br from-violet-500 to-blue-500 bg-clip-text text-transparent leading-none">
            404
          </h1>
          <div className="mt-4">
            <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            Oops! Page Not Found
          </h2>
          <p className="text-gray-400 text-lg mb-2">
            The page you&rsquo;re looking for seems to have vanished into the digital void.
          </p>

          <p className="text-gray-500 text-base">
            Don&rsquo;t worry, even the best explorers sometimes take a wrong turn.
          </p>
        </div>

        {/* Floating Elements */}
        <div className="relative mb-12">
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full opacity-20 animate-pulse"></div>
          <div
            className="absolute -top-8 right-8 w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-30 animate-pulse"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div
            className="absolute -bottom-4 left-12 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-25 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>

          {/* Search Icon with Animation */}
          <div className="w-24 h-24 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-8 relative overflow-hidden">
            <Search className="w-10 h-10 text-gray-600 animate-bounce" />
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-blue-500/10 rounded-2xl"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            onClick={handleNavigateToChats}
            className="flex items-center px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-xl hover:from-violet-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-violet-500/25 font-medium"
          >
            <MessageCircle className="w-5 h-5 mr-3" />
            Go to Chats
          </button>

          <button
            onClick={handleGoBack}
            className="flex items-center px-8 py-4 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-3" />
            Go Back
          </button>
        </div>

        {/* Secondary Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            onClick={handleGoHome}
            className="flex items-center px-6 py-3 text-gray-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-gray-800/50"
          >
            <Home className="w-4 h-4 mr-2" />
            Return Home
          </button>

          <button
            onClick={() => window.location.reload()}
            className="flex items-center px-6 py-3 text-gray-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-gray-800/50"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Page
          </button>
        </div>

        {/* Help Text */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm">
            Still having trouble? Try checking the URL or contact our support team.
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-violet-500/5 to-blue-500/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default NotFoundPage;
