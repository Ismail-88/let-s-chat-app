import { NextRequest } from "next/server";
import toast from "react-hot-toast";

export const successMessage = (message: string) => {
  return toast.success(message, { duration: 3000 });
};

export const errorMessage = (message: string) => {
  return toast.error(message, {
    duration: 3000,
    style: {
      fontWeight: "500",
    },
  });
};

const isProd = process.env.NEXT_PUBLIC_ENV === "production";

// export const setCookies = (accessToken: string, refreshToken: string) => {
//   const baseOptions = `path=/; ${isProd ? "SameSite=None; Secure" : ""}`;
//   document.cookie = `__Secure_AT=${accessToken}; ${baseOptions}`;
//   document.cookie = `__Secure_RT=${refreshToken}; Max-Age=${7 * 24 * 60 * 60}; ${baseOptions}`;
// };

// Get cookie
export const getCookieValue = (name: string): string | null => {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? match[2] : null;
};

// Clear cookies
export const clearCookies = () => {
  const baseOptions = `path=/; ${isProd ? "SameSite=None; Secure" : ""}`;
  document.cookie = `__Secure_AT=; Max-Age=0; ${baseOptions}`;
  document.cookie = `__Secure_RT=; Max-Age=0; ${baseOptions}`;
};

export const getAccessTokenFromRequest = (req: NextRequest): string | null => {
  return req.cookies.get("__Secure_AT")?.value || null;
};
