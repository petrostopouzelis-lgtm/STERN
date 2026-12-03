import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Login for /admin: one username and password, a signed cookie for 8 hours.
 *
 *   ADMIN_USERNAME, ADMIN_PASSWORD   the login (default "123" / "123" for now:
 *                                    CHANGE BEFORE LAUNCH)
 *   ADMIN_SESSION_SECRET             optional, signs the cookie; by default it
 *                                    is derived from the login, so changing the
 *                                    password logs everyone out
 */

const USERNAME = process.env.ADMIN_USERNAME || "123";
const PASSWORD = process.env.ADMIN_PASSWORD || "123";
export const usingDefaultLogin = !process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD;

const SECRET = process.env.ADMIN_SESSION_SECRET || createHash("sha256").update(`stern-admin\n${USERNAME}\n${PASSWORD}`).digest("hex");
const COOKIE = "stern_admin";
const MAX_AGE = 8 * 60 * 60; // seconds

const sha = (value) => createHash("sha256").update(String(value)).digest();
const sign = (value) => createHmac("sha256", SECRET).update(value).digest("hex");
const same = (a, b) => timingSafeEqual(sha(a), sha(b));

/** True when username and password match (compared in constant time). */
export function checkLogin(username, password) {
  const userOk = same(username, USERNAME);
  const passOk = same(password, PASSWORD);
  return userOk && passOk;
}

export async function startSession() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}

export async function isAdmin() {
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [expires, signature] = value.split(".");
  if (!expires || !signature || !same(signature, sign(expires))) return false;
  await io(); // the expiry check reads the clock, so it runs per request
  return Number(expires) > Date.now();
}

/** Use at the top of every admin page and Server Action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
