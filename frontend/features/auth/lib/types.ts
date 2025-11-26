// features/auth/lib/types.ts
// Shared types between client and server

import type { UserRole } from "@/types/users/userRole";

/**
 * Authenticated user session data
 * This type is used both client-side (useAuth) and server-side
 */
export type AuthUser = {
  id: string;
  email?: string;
  role: UserRole;
  subRole?: string;
  profileComplete?: boolean;
  profile?: any; // Could be typed more strictly based on your needs
};

/**
 * Server-side session data
 * Extended with additional server-only metadata
 */
export type ServerSession = AuthUser & {
  sessionId?: string;
  lastActivity?: Date;
};

/**
 * Authentication state for client components
 */
export type AuthState = {
  user: AuthUser | null;
  isLoading: boolean;
  error: Error | null;
};
