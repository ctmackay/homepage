import { NextResponse } from "next/server";
import { setFamilySessionCookie, verifyFamilyPassword } from "@/lib/auth";

function safeNext(value: FormDataEntryValue | null) {
  return typeof value === "string" && value.startsWith("/") ? value : "/family/zeak";
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const password = formData.get("password");
  const next = safeNext(formData.get("next"));

  if (typeof password !== "string" || !(await verifyFamilyPassword(password))) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", next);
    url.searchParams.set("error", "1");
    return NextResponse.redirect(url, { status: 303 });
  }

  await setFamilySessionCookie();
  return NextResponse.redirect(new URL(next, request.url), { status: 303 });
}
