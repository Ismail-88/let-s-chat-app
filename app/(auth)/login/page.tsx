"use client";
import React, { useState } from "react";
import { Eye, EyeOff, MessageSquare, Lock, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLogin } from "@/hooks/useAuth";
import useNavigation from "@/hooks/useNavigation";
import { isEmail } from "@/utils/regex";
import { loginSchema } from "@/utils/validationSchema";
import { QueryClient, useQueryClient } from "@tanstack/react-query";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigation();
  const { mutate: login, isPending } = useLogin();
  const queryClient: QueryClient = useQueryClient();

  const [formErrors, setFormErrors] = useState<{
    email?: string;
    username?: string;
    password?: string;
  }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    const payload = isEmail(email)
      ? { email: email.trim(), password: password.trim() }
      : { username: email.trim(), password: password.trim() };

    const parsed = loginSchema.safeParse(payload);

    if (!parsed.success) {
      const errorFields = parsed.error.flatten().fieldErrors;
      setFormErrors({
        email: errorFields.email?.[0],
        username: errorFields.username?.[0],
        password: errorFields.password?.[0],
      });
      return;
    }

    login(parsed.data, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["currentUser"] });
        // const userId = data?.data?.user?._id;
        navigate("/chats");
        // if (userId) {
        //   connectSocket(userId);
        //   const socket = getSocket();
        //   if (socket) {
        //     dispatch(setSocket(socket));
        //   }
        // }
      },
    });
  };

  return (
    <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-10 lg:hidden">
          <div className="flex justify-center mb-4">
            <MessageSquare className="w-12 h-12 text-violet-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-100">Sliver Chat</h1>
        </div>

        <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
        <p className="text-gray-400 mb-8">Sign in to continue to your conversations</p>

        <div>
          {/* Email / Username input */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">
              Email / User Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-500" />
              </div>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => {
                  const value = e.target.value;
                  setEmail(value);
                  setFormErrors((prev) => ({
                    ...prev,
                    email: isEmail(value) ? undefined : prev.email,
                    username: !isEmail(value) ? undefined : prev.username,
                  }));
                }}
                className="block w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="Enter email or username"
              />
            </div>
            {formErrors.email && <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>}
          </div>

          {/* Password input */}
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium mb-2 text-gray-300">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-500" />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  const value = e.target.value;
                  setPassword(value);
                  setFormErrors((prev) => ({
                    ...prev,
                    password: value.length >= 6 ? undefined : prev.password,
                  }));
                }}
                className="block w-full pl-10 pr-10 py-3 border border-gray-700 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="••••••••"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-200 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            {formErrors.password && (
              <p className="text-red-400 text-sm mt-1">{formErrors.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-700 bg-gray-800 text-violet-600 focus:ring-violet-500"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                Remember me
              </label>
            </div>
            <button className="text-sm font-medium text-violet-400 hover:text-violet-300">
              Forgot password?
            </button>
          </div>

          <button
            onClick={handleSubmit}
            disabled={isPending}
            className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white font-medium ${
              isPending
                ? "bg-violet-800 cursor-not-allowed"
                : "bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 cursor-pointer"
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 focus:ring-offset-gray-900 transition-all duration-200`}
          >
            {isPending ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Signing in...
              </span>
            ) : (
              <span className="flex items-center">
                Sign in
                <ArrowRight className="ml-2 h-5 w-5" />
              </span>
            )}
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400">
            Don&apos;t have an account?
            <Link href={"/signup"} className="font-medium text-violet-400 hover:text-violet-300">
              Create account
            </Link>
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-center text-xs text-gray-500">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
