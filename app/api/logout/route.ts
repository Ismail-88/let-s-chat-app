import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ message: "Logged out successfully" });
  response.cookies.set("__Secure_AT", "", {
    httpOnly: false,
    path: "/",
    sameSite: "lax",
    maxAge: 0, // Expire the cookie
  });

  response.cookies.set("__Secure_RT", "", {
    httpOnly: false,
    path: "/",
    sameSite: "lax",
    maxAge: 0, // Expire the cookie
  });

  return response;
}
