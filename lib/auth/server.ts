import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SESSION_COOKIE_NAME } from "@/lib/auth/constants";
import { getFirebaseAdminAuth, isUsingFirebaseEmulators } from "@/lib/firebase/admin";
import type { SessionUser } from "@/types/user";

function toSessionUser(payload: { uid: string; email?: string; name?: string }): SessionUser {
  return {
    uid: payload.uid,
    email: payload.email || null,
    name: payload.name || null,
  };
}

async function verifyIdTokenValue(idToken: string): Promise<SessionUser | null> {
  try {
    const decodedToken = await getFirebaseAdminAuth().verifyIdToken(idToken, true);
    return toSessionUser(decodedToken);
  } catch {
    return null;
  }
}

async function verifySessionCookieValue(sessionCookie: string): Promise<SessionUser | null> {
  try {
    const decodedToken = isUsingFirebaseEmulators()
      ? await getFirebaseAdminAuth().verifyIdToken(sessionCookie, true)
      : await getFirebaseAdminAuth().verifySessionCookie(sessionCookie, true);

    return toSessionUser(decodedToken);
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) {
    return null;
  }

  return verifySessionCookieValue(sessionCookie);
}

export async function getRequestUser(request: Request): Promise<SessionUser | null> {
  const authorizationHeader = request.headers.get("authorization");

  if (authorizationHeader?.toLowerCase().startsWith("bearer ")) {
    const idToken = authorizationHeader.slice(7).trim();

    if (idToken) {
      const tokenUser = await verifyIdTokenValue(idToken);

      if (tokenUser) {
        return tokenUser;
      }
    }
  }

  const cookieHeader = request.headers.get("cookie");

  if (cookieHeader) {
    const cookieEntry = cookieHeader
      .split(";")
      .map((entry) => entry.trim())
      .find((entry) => entry.startsWith(`${SESSION_COOKIE_NAME}=`));

    if (cookieEntry) {
      const sessionCookie = decodeURIComponent(
        cookieEntry.slice(SESSION_COOKIE_NAME.length + 1),
      );
      const cookieUser = await verifySessionCookieValue(sessionCookie);

      if (cookieUser) {
        return cookieUser;
      }
    }
  }

  return getSessionUser();
}

export async function requireSessionUser() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}
