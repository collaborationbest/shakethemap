// features/auth/lib/session.ts
// Session management utilities (server-side only)

import { cookies } from "next/headers";
import type { AuthUser } from "./types";

/**
 * Extract cookies as header string for server-side API calls
 */
export async function getCookieHeader(): Promise<string> {
  const cookieStore = await cookies();

  return cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");
}

/**
 * Get API URL for server-side requests
 * Uses internal Docker service name in production for better performance
 */
export function getServerApiUrl(): string {
  return process.env.NEXT_SERVER_API_URL || "";
}

/**
 * Create server fetch options with cookies
 */
export async function createServerFetchOptions(options: RequestInit = {}): Promise<RequestInit> {
  const cookieHeader = await getCookieHeader();

  return {
    ...options,
    headers: {
      Cookie: cookieHeader,
      "Content-Type": "application/json",
      ...options.headers,
    },
    credentials: "include",
    cache: "no-store", // Always get fresh data for auth
  };
}

/**
 * Parse server response with BaseResponseDto structure
 */
export async function parseServerResponse<T>(response: Response): Promise<T | null> {
  if (!response.ok) {
    if (response.status === 401) return null; // Unauthorized
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const json = await response.json();
  // Extract data from BaseResponseDto structure
  return json.data as T;
}

/**
 * Validate and transform auth user data
 */
export function validateAuthUser(data: any): AuthUser | null {
  if (!data || typeof data !== "object") return null;
  if (!data.id || !data.role) return null;

  return {
    id: data.id,
    email: data.email || "",
    role: data.role,
    subRole: data.subRole,
    profileComplete: data.profileComplete,
    profile: data.profile,
  };
}
