import { NextResponse } from "next/server";
import { z } from "zod";

import { SESSION_COOKIE_MAX_AGE, SESSION_COOKIE_NAME } from "@/lib/auth";
import { getFirebaseAdminAuth, isUsingFirebaseEmulators } from "@/lib/firebase/admin";

export const runtime = "nodejs";

const sessionRequestSchema = z.object({
  idToken: z.string().trim().min(1, "ID token is required."),
});

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as unknown;
  const parsedPayload = sessionRequestSchema.safeParse(payload);

  if (!parsedPayload.success) {
    return NextResponse.json(
      {
        error: "Invalid auth session request.",
      },
      { status: 400 },
    );
  }

  try {
    await getFirebaseAdminAuth().verifyIdToken(parsedPayload.data.idToken);
    const sessionCookie = isUsingFirebaseEmulators()
      ? parsedPayload.data.idToken
      : await getFirebaseAdminAuth().createSessionCookie(parsedPayload.data.idToken, {
          expiresIn: SESSION_COOKIE_MAX_AGE * 1000,
        });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE_NAME, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_COOKIE_MAX_AGE,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to create auth session.",
      },
      { status: 401 },
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });

  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}
