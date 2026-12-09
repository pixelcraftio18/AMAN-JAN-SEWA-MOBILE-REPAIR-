import { createHash, randomBytes } from "crypto";
import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { adminUsers, sessions } from "@/db/schema";
import { hashPassword, verifyPassword } from "@/lib/password";

export const SESSION_COOKIE = "sp_admin_session";
const SESSION_DAYS = 7;

export { hashPassword, verifyPassword };

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function cookieSecure() {
  const mode = process.env.COOKIE_SECURE;
  if (mode === "always") return true;
  if (mode === "never") return false;
  return false; // auto: the preview may run behind a plain-HTTP proxy
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await db.insert(sessions).values({ id: sha256(token), userId, expiresAt });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: cookieSecure(),
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    await db.delete(sessions).where(eq(sessions.id, sha256(token))).catch(() => []);
  }
  store.delete(SESSION_COOKIE);
}

export type AdminUser = typeof adminUsers.$inferSelect;

export async function getSessionUser(): Promise<AdminUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const rows = await db
      .select({ user: adminUsers })
      .from(sessions)
      .innerJoin(adminUsers, eq(sessions.userId, adminUsers.id))
      .where(and(eq(sessions.id, sha256(token)), gt(sessions.expiresAt, new Date())))
      .limit(1);
    return rows[0]?.user ?? null;
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<AdminUser> {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  return user;
}

/** Simple in-memory login throttling (per instance). */
const attempts = new Map<string, { count: number; resetAt: number }>();

export function loginBlocked(key: string) {
  const entry = attempts.get(key);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    attempts.delete(key);
    return false;
  }
  return entry.count >= 6;
}

export function recordLoginFailure(key: string) {
  const entry = attempts.get(key);
  if (!entry || Date.now() > entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: Date.now() + 10 * 60 * 1000 });
    return;
  }
  entry.count += 1;
}

export function clearLoginFailures(key: string) {
  attempts.delete(key);
}

const submissionCounts = new Map<string, { count: number; resetAt: number }>();

export async function clientKey() {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "local"
  );
}

/** Allows at most `limit` public form submissions per hour per client. */
export async function withinRateLimit(limit = 20) {
  const key = await clientKey();
  const entry = submissionCounts.get(key);
  if (!entry || Date.now() > entry.resetAt) {
    submissionCounts.set(key, { count: 1, resetAt: Date.now() + 60 * 60 * 1000 });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}
