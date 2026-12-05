import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "mb_admin_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7;
const MAX_ATTEMPTS = 8;
const ATTEMPT_WINDOW_MS = 10 * 60 * 1000;

const sessionSecret = process.env.ADMIN_SESSION_SECRET?.trim() ?? "";
const adminUsername = process.env.ADMIN_USERNAME?.trim() || "admin";
const adminPassword = process.env.ADMIN_PASSWORD ?? "";

type AttemptRecord = { count: number; firstAt: number };
const failedAttempts = new Map<string, AttemptRecord>();

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function sign(value: string): string {
  return createHmac("sha256", sessionSecret).update(value).digest("base64url");
}

export function adminCredentialsConfigured(): boolean {
  return Boolean(sessionSecret && adminPassword);
}

export function adminLoginName(): string {
  return adminUsername;
}

export function isLoginLocked(username: string): boolean {
  const record = failedAttempts.get(username);
  if (!record) return false;

  if (Date.now() - record.firstAt > ATTEMPT_WINDOW_MS) {
    failedAttempts.delete(username);
    return false;
  }

  return record.count >= MAX_ATTEMPTS;
}

export function registerFailedAttempt(username: string): void {
  const now = Date.now();
  const record = failedAttempts.get(username);

  if (!record || now - record.firstAt > ATTEMPT_WINDOW_MS) {
    failedAttempts.set(username, { count: 1, firstAt: now });
    return;
  }

  record.count += 1;
}

export function clearFailedAttempts(username: string): void {
  failedAttempts.delete(username);
}

export function verifyAdminCredentials(
  username: string,
  password: string,
): boolean {
  if (!adminCredentialsConfigured()) return false;
  return (
    safeEqual(username, adminUsername) && safeEqual(password, adminPassword)
  );
}

export async function getAdminSession(): Promise<boolean> {
  if (!sessionSecret) return false;

  // The session check compares the cookie expiry with the current time, so it
  // must run per request instead of being captured into a prerender.
  await io();

  const value = (await cookies()).get(COOKIE_NAME)?.value;
  if (!value) return false;

  const separator = value.indexOf(".");
  if (separator < 1) return false;

  const expiresAt = Number(value.slice(0, separator));
  const signature = value.slice(separator + 1);

  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;
  if (!signature) return false;

  return safeEqual(signature, sign(`admin:${expiresAt}`));
}

export async function requireAdmin(): Promise<void> {
  if (!(await getAdminSession())) redirect("/admin/login");
}

export async function setAdminSessionCookie(): Promise<void> {
  if (!sessionSecret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured");
  }

  const expiresAt = Date.now() + SESSION_SECONDS * 1000;
  const value = `${expiresAt}.${sign(`admin:${expiresAt}`)}`;

  (await cookies()).set(COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
    priority: "high",
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}
