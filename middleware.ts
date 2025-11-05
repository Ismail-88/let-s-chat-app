import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const exactProtectedRoutes = ["/", "/profile", "/search", "/contacts"];
const prefixProtectedRoutes = ["/chats"];

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get("__Secure_AT")?.value;
  const { pathname } = request.nextUrl;

  const isLoggedIn = !!accessToken;
  const isLoginPage = ["/login", "/signup"].includes(pathname);

  const isProtectedRoute =
    exactProtectedRoutes.includes(pathname) ||
    prefixProtectedRoutes.some((prefix) => pathname.startsWith(prefix));

  // Redirect unauthenticated user to login
  if (!isLoggedIn && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Redirect logged-in user away from login/signup pages
  if (isLoggedIn && isLoginPage) {
    return NextResponse.redirect(new URL("/chats", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/settings",
    "/profile",
    "/signup",
    "/login",
    "/search",
    "/contacts",
    "/chats/:path*",
  ],
};
