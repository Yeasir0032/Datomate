import { adminAuth } from "@/lib/firebase-admin";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { expiresInMs, maxAgeSeconds } from "@/app/api/sessionCookieLifetime";

export async function POST(req: Request) {
  const { idToken } = await req.json();
  if (!idToken) {
    return new NextResponse("Missing Id Token", { status: 400 });
  }

  try {
    const cookieStore = await cookies();
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: expiresInMs,
    });

    cookieStore.set("authToken", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: maxAgeSeconds,
    });
    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.log(error);
    return new NextResponse("Internal Server Error", {
      status: 500,
      statusText: "Internal server error",
    });
  }
}
