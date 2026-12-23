import { cookies, headers } from "next/headers";
import { AuthApiError, getProfile, type MemberProfile, type SessionToken } from "./auth-api";

export const SESSION_COOKIE = "estm_member_session";

export type CurrentMember =
  | { status: "visitor" }
  | { status: "member"; profile: MemberProfile }
  | { status: "expired" }
  | { status: "unavailable" };

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export async function storeSession(session: SessionToken): Promise<void> {
  const requestHeaders = await headers();
  const secure = process.env.NODE_ENV === "production" || requestHeaders.get("x-forwarded-proto") === "https";
  const jar = await cookies();
  jar.set(SESSION_COOKIE, session.access_token, { ...cookieOptions(session.expires_in), secure });
}

export async function clearSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}

export async function readSession(): Promise<string | undefined> {
  const jar = await cookies();
  return jar.get(SESSION_COOKIE)?.value;
}

export async function currentMember(): Promise<CurrentMember> {
  const token = await readSession();
  if (!token) return { status: "visitor" };

  try {
    return { status: "member", profile: await getProfile(token) };
  } catch (error) {
    if (error instanceof AuthApiError && error.status === 401) {
      return { status: "expired" };
    }
    return { status: "unavailable" };
  }
}
