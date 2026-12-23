import { NextResponse } from "next/server";
import { clearSession } from "@/features/accounts/auth-session";

export async function GET(request: Request): Promise<NextResponse> {
  await clearSession();
  return NextResponse.redirect(new URL("/", request.url));
}
