import { NextRequest, NextResponse } from "next/server";
import { BASE_URL } from "@/utils/constant";

export async function POST(req: NextRequest) {
  const body = await req.json();

  try {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (res.status === 200 && data?.data?.accessToken && data?.data?.refreshToken) {
      const response = NextResponse.json(
        { message: data?.message, user: data?.data?.user },
        { status: 200 },
      );

      response.cookies.set("__Secure_AT", data.data.accessToken, {
        httpOnly: false,
        path: "/",
        sameSite: "lax", // or "none" if needed cross-site
        secure: false, // Set to true in productio
        maxAge: 60 * 60 * 24, // 1 day
      });

      response.cookies.set("__Secure_RT", data.data.refreshToken, {
        httpOnly: false,
        path: "/",
        sameSite: "lax",
        secure: false,
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    return NextResponse.json(
      { message: data?.message || "Invalid credentials" },
      { status: res.status },
    );
  } catch (error) {
    return NextResponse.json({ message: `Internal server error ${error}` }, { status: 500 });
  }
}
