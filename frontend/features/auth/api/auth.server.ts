// features/auth/api/auth.server.ts
// Server-side API calls with cookie handling

import { getUserFromCookie } from "@/features/auth/lib/jwt";
import {
  createServerFetchOptions,
  getServerApiUrl,
  parseServerResponse,
  validateAuthUser,
} from "@/features/auth/lib/session";
import type { AuthUser } from "@/features/auth/lib/types";

/**
 * Get current authenticated user from JWT cookie (FAST - no API call)
 *
 * ⚠️ Performance: ~1ms (no network call)
 * ⚠️ Security: Does not verify with backend, only decodes JWT
 *
 * Use cases:
 * - Middleware (edge runtime, performance critical)
 * - Quick role checks for routing
 * - Non-sensitive UI decisions
 *
 * DO NOT use for:
 * - Payment/financial operations
 * - Admin operations
 * - Sensitive data access
 * → Use getCurrentUser() instead for these cases
 *
 * @returns AuthUser or null
 */
export async function getCurrentUserFast(): Promise<AuthUser | null> {
  return getUserFromCookie();
}

/**
 * Get current authenticated user from server-side (VERIFIED - API call)
 * This is the server-side equivalent of getCurrentUserInClient()
 *
 * ⚠️ Performance: ~50-200ms (network call to backend)
 * ⚠️ Security: Full verification with backend
 *
 * Use cases:
 * - Server Components rendering sensitive data
 * - Operations requiring fresh user state
 * - Sensitive operations (payments, admin actions)
 *
 * @returns AuthUser or null if not authenticated
 *
 * Usage in Server Components:
 * ```tsx
 * import { getCurrentUser } from "@/features/auth/api/auth.server";
 *
 * export default async function Page() {
 *   const user = await getCurrentUser();
 *   if (!user) redirect('/login');
 *   return <div>Hello {user.email}</div>
 * }
 * ```
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  const apiUrl = getServerApiUrl();

  try {
    const options = await createServerFetchOptions({
      method: "GET",
    });

    console.log("🔍 [auth.server] getCurrentUser options:", options);

    const response = await fetch(`${apiUrl}/auth/me`, options);
    const data = await parseServerResponse<AuthUser>(response);

    return validateAuthUser(data);
  } catch (error) {
    console.error("❌ [auth.server] getCurrentUser error:", error);
    return null;
  }
}

/**
 * Check if user is authenticated (lightweight check)
 * @returns boolean
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}

/**
 * Check if user has specific role
 * @param role - Role to check
 * @returns boolean
 */
export async function hasRole(role: string): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === role;
}

/**
 * Require authentication or throw/redirect
 * @throws Error if not authenticated
 */
export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized - Authentication required");
  }
  return user;
}

/**
 * Require specific role or throw
 * @param role - Required role
 * @throws Error if user doesn't have the role
 */
export async function requireRole(role: string): Promise<AuthUser> {
  const user = await requireAuth();
  if (user.role !== role) {
    throw new Error(`Forbidden - Required role: ${role}`);
  }
  return user;
}
