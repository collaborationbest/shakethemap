// features/auth/index.ts
// Main barrel export for auth module

// =============================================================================
// CLIENT-SIDE EXPORTS (use in "use client" components)
// =============================================================================

// Client-side API
export * from "./api/auth";
// Hooks
export { AuthProvider, useAuth } from "./hooks/useAuth";

// Client-side service
export { authService } from "./services/authService";

// =============================================================================
// SHARED TYPES (use anywhere)
// =============================================================================

export type { AuthState, AuthUser, ServerSession } from "./lib/types";

// =============================================================================
// TYPES (shared between client and server)
// =============================================================================

export type {
  ConnectionResponse,
  ForgotPasswordRequest,
  LoginRequest,
  ResetPasswordRequest,
  SignupEmployeeRequest,
  SignupProRequest,
} from "./types";

// =============================================================================
// NOTE: Server-side exports
// =============================================================================
// Server-side modules should be imported directly to avoid client bundle bloat:
//
// import { getCurrentUser } from "@/features/auth/api/auth.server";
// import { authServiceServer } from "@/features/auth/services/authService.server";
// import { loginAction, logoutAction } from "@/features/auth/actions/auth.actions";
//
// DO NOT re-export server modules here to prevent "use server" in client bundle
