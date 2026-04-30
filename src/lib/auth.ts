import "server-only";

import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hashPassword, timingSafeEqual } from "@/lib/password";

const sessionCookieName = "family_session";
const sessionTtlMs = 1000 * 60 * 60 * 24 * 14;

type SessionPayload = {
  scope: "family";
  expiresAt: number;
};

function getSecret() {
  const secret = process.env.SESSION_SECRET;

  if (!secret && process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET is required in production");
  }

  return secret || "dev-only-session-secret-change-me";
}

function sign(value: string) {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export async function hashFamilyPassword(password: string, salt = crypto.randomBytes(16).toString("base64url")) {
  return hashPassword(password, salt);
}

export async function verifyFamilyPassword(password: string) {
  const storedHash = process.env.FAMILY_PASSWORD_HASH;

  if (!storedHash) {
    return process.env.NODE_ENV !== "production" && password === "family";
  }

  const [algorithm, salt, expected] = storedHash.split("$");
  if (algorithm !== "scrypt" || !salt || !expected) {
    throw new Error("FAMILY_PASSWORD_HASH must use the format scrypt$salt$hash");
  }

  const actual = await hashFamilyPassword(password, salt);
  return timingSafeEqual(actual, storedHash);
}

export function createFamilySession() {
  const payload: SessionPayload = {
    scope: "family",
    expiresAt: Date.now() + sessionTtlMs
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encodedPayload}.${sign(encodedPayload)}`;
}

export function isValidFamilySession(value?: string) {
  if (!value) {
    return false;
  }

  const [encodedPayload, signature] = value.split(".");
  if (!encodedPayload || !signature || !timingSafeEqual(sign(encodedPayload), signature)) {
    return false;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as SessionPayload;
    return payload.scope === "family" && payload.expiresAt > Date.now();
  } catch {
    return false;
  }
}

export async function requireFamilySession() {
  const cookieStore = await cookies();

  if (!isValidFamilySession(cookieStore.get(sessionCookieName)?.value)) {
    redirect("/login?next=/family/zeak");
  }
}

export async function setFamilySessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, createFamilySession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: sessionTtlMs / 1000,
    path: "/"
  });
}

export async function clearFamilySessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName);
}

export async function hasFamilySession() {
  const cookieStore = await cookies();
  return isValidFamilySession(cookieStore.get(sessionCookieName)?.value);
}
