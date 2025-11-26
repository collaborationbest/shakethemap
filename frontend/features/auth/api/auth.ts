// lib/api/auth.ts

import type {
  ConnectionResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  SignupProRequest,
} from "@/features/auth/types";
import type { SignupEmployeeRequest } from "@/features/auth/types/signupEmployeeRequest";
import { apiFetch } from "@/lib/api/http";
import type { UserRole } from "@/types/users/userRole";

export async function login(dto: { email: string; password: string }) {
  const { data } = await apiFetch<ConnectionResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(dto),
  });

  return data;
}

export async function registerEmployee(
  signupEmployeeRequest: SignupEmployeeRequest,
): Promise<ConnectionResponse> {
  const { data } = await apiFetch<ConnectionResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(signupEmployeeRequest),
  });

  return data;
}

export async function registerPro(signupProRequest: SignupProRequest): Promise<ConnectionResponse> {
  const { data } = await apiFetch<ConnectionResponse>("/auth/register-pro", {
    method: "POST",
    body: JSON.stringify(signupProRequest),
  });

  return data;
}

export async function logout(): Promise<void> {
  await apiFetch<{ message: string }>("/auth/logout", {
    method: "POST",
  });
}

// refreshToken removed (no frontend usages). Re-add if needed.

export async function getCurrentUserInClient(): Promise<{
  id: string;
  role: UserRole;
  subRole?: string;
  profileComplete?: boolean;
}> {
  console.log("🔍 [auth.ts] getCurrentUserInClient apiUrl:");
  const { data } = await apiFetch<{
    id: string;
    role: UserRole;
    subRole?: string;
    profileComplete?: boolean;
  }>(`/auth/me`);

  return data;
}

export const initiateGoogleAuth = () => {
  const googleAuthUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  const redirect_uri = `${process.env.NEXT_PUBLIC_API_URL}/auth/callback/google`;
  const client_id = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!client_id) {
    throw new Error("Google Client ID not configured");
  }

  const params = {
    client_id: client_id,
    redirect_uri: redirect_uri,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
    prompt: "consent",
  };

  Object.entries(params).forEach(([key, value]) => {
    googleAuthUrl.searchParams.append(key, value);
  });

  window.location.href = googleAuthUrl.toString();
};

// Mettre à jour le mot de passe
export async function updatePassword(dto: string): Promise<void> {
  await apiFetch<void>("/users/password", {
    method: "PUT",
    body: JSON.stringify(dto),
  });
}

// (local auth-related types are defined above)

export async function forgotPassword(
  requestData: ForgotPasswordRequest,
): Promise<{ message: string }> {
  const { data } = await apiFetch<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(requestData),
  });

  return data;
}

export async function resetPassword(
  requestData: ResetPasswordRequest,
): Promise<{ message: string }> {
  const { data } = await apiFetch<{ message: string }>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(requestData),
  });

  return data;
}
