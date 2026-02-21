import { NextResponse } from "next/server";
import { expiresInMs, maxAgeSeconds } from "@/app/api/sessionCookieLifetime";
import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase-admin";

export async function POST(req: Request) {
  try {
    const { idToken } = await req.json();

    if (!idToken) {
      return new NextResponse("Missing ID Token", { status: 400 });
    }

    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: expiresInMs,
    });

    const cookieStore = await cookies();
    cookieStore.set("authToken", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: maxAgeSeconds,
    });

    return new NextResponse("Signup successful", { status: 200 });
  } catch (error) {
    console.error("Signup error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
