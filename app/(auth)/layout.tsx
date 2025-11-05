import { MessageSquare } from "lucide-react";
import React from "react";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <div className="flex min-h-screen bg-gray-900 text-gray-100">
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-violet-600 via-indigo-700 to-blue-800 p-12 items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10 z-0"></div>
          <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-violet-400 to-transparent opacity-20"></div>
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-blue-900 to-transparent opacity-30"></div>

          {/* Animated circles */}
          <div className="absolute top-32 left-16 w-72 h-72 bg-violet-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-32 right-16 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>

          <div className="relative z-10 text-center">
            <div className="flex justify-center mb-8">
              <MessageSquare className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">{`Let's Chat`}</h1>
            <p className="text-xl text-blue-100 max-w-lg mx-auto mb-8">
              Create your account and start connecting with people around the world in our
              next-generation messaging platform.
            </p>
            <div className="flex justify-center space-x-8 text-blue-200">
              <div className="text-center">
                <div className="text-2xl font-bold">10M+</div>
                <div className="text-sm">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">150+</div>
                <div className="text-sm">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-sm">Uptime</div>
              </div>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Layout;
