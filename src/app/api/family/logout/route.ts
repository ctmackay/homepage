import { NextResponse } from "next/server";
import { clearFamilySessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  await clearFamilySessionCookie();
  return NextResponse.redirect(new URL("/", request.url), { status: 303 });
}
