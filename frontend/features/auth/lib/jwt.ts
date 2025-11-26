// features/auth/lib/jwt.ts
// JWT utilities for server-side token validation

import { cookies } from "next/headers";
import type { AuthUser } from "./types";

/**
 * Decode JWT payload without verification
 * Use this for quick checks in middleware where performance is critical
 * ⚠️ WARNING: This does NOT verify the signature, only decodes the payload
 */
export function decodeJwtPayload(token: string): any {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const payload = parts[1];
    const decoded = Buffer.from(payload, "base64").toString("utf-8");
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

/**
 * Check if JWT is expired
 */
export function isJwtExpired(payload: any): boolean {
  if (!payload || !payload.exp) return true;
  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}

/**
 * Get user from JWT cookie (fast, no API call)
 * This extracts user info directly from the JWT token
 *
 * ⚠️ Use case:
 * - Middleware (performance critical)
 * - Quick role checks
 * - Non-sensitive operations
 *
 * ⚠️ DO NOT use for:
 * - Payment operations
 * - Sensitive data access
 * - Admin operations
 * → Use getCurrentUser() with API verification instead
 *
 * @returns AuthUser or null
 */
export async function getUserFromCookie(): Promise<AuthUser | null> {
  const cookieStore = await cookies();

  // Try to get access token from cookies
  // Adjust cookie name based on your backend configuration
  const accessToken =
    cookieStore.get("access_token")?.value ||
    cookieStore.get("accessToken")?.value ||
    cookieStore.get("jwt")?.value;

  console.log("🔍 [jwt] getUserFromCookie accessToken:", accessToken);

  if (!accessToken) {
    return null;
  }

  const payload = decodeJwtPayload(accessToken);

  console.log("🔍 [jwt] getUserFromCookie payload:", payload);

  if (!payload || isJwtExpired(payload)) {
    return null;
  }

  console.log("🔍 [jwt] getUserFromCookie payload.sub:", payload.sub);
  console.log("🔍 [jwt] getUserFromCookie payload.userId:", payload.userId);
  console.log("🔍 [jwt] getUserFromCookie payload.id:", payload.id);
  console.log("🔍 [jwt] getUserFromCookie payload.email:", payload.email);
  console.log("🔍 [jwt] getUserFromCookie payload.role:", payload.role);
  console.log("🔍 [jwt] getUserFromCookie payload.subRole:", payload.subRole);
  console.log("🔍 [jwt] getUserFromCookie payload.profileComplete:", payload.profileComplete);

  // Extract user ID and role (required fields)
  const userId = payload.sub || payload.userId || payload.id;
  const userRole = payload.role;

  // Return null if essential fields are missing
  if (!userId || !userRole) {
    console.log("🔍 [jwt] getUserFromCookie - Missing required fields (id or role)");
    return null;
  }

  // Extract user data from JWT payload
  return {
    id: userId,
    email: payload.email,
    role: userRole,
    subRole: payload.subRole,
    profileComplete: payload.profileComplete,
  };
}

/**
 * Verify JWT signature (requires secret)
 * Use this for sensitive operations
 *
 * ⚠️ Requires JWT_ACCESS_SECRET environment variable
 */
export async function verifyJwt(token: string): Promise<any | null> {
  // Option 1: Use jose library (recommended for Edge runtime)
  try {
    const { jwtVerify } = await import("jose");
    const secret = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET);

    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch (error) {
    console.error("JWT verification failed:", error);
    return null;
  }
}

/**
 * Get user from JWT with signature verification
 * More secure but slower than getUserFromCookie()
 *
 * Use this for sensitive operations
 */
export async function getVerifiedUserFromCookie(): Promise<AuthUser | null> {
  const cookieStore = await cookies();

  const accessToken =
    cookieStore.get("access_token")?.value ||
    cookieStore.get("accessToken")?.value ||
    cookieStore.get("jwt")?.value;

  if (!accessToken) {
    return null;
  }

  const payload = await verifyJwt(accessToken);

  if (!payload) {
    return null;
  }

  // Extract user ID and role (required fields)
  const userId = payload.sub || payload.userId || payload.id;
  const userRole = payload.role;

  // Return null if essential fields are missing
  if (!userId || !userRole) {
    return null;
  }

  return {
    id: userId,
    email: payload.email,
    role: userRole,
    subRole: payload.subRole,
    profileComplete: payload.profileComplete,
  };
}
