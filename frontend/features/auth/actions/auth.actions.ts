"use server";

// features/auth/actions/auth.actions.ts
// Server Actions for authentication mutations

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getServerApiUrl } from "@/features/auth/lib/session";
import type { LoginRequest, SignupEmployeeRequest, SignupProRequest } from "@/features/auth/types";

/**
 * Server action for login
 * Can be called from Client Components without API route
 *
 * Usage:
 * ```tsx
 * import { loginAction } from "@/features/auth/actions/auth.actions";
 *
 * const handleLogin = async (data: LoginRequest) => {
 *   const result = await loginAction(data);
 *   if (result.success) {
 *     // Success handled server-side with redirect
 *   } else {
 *     setError(result.error);
 *   }
 * }
 * ```
 */
export async function loginAction(
  loginData: LoginRequest,
): Promise<{ success: boolean; error?: string }> {
  const apiUrl = getServerApiUrl();

  try {
    const response = await fetch(`${apiUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: error.message || "Login failed",
      };
    }

    // Set cookies from response if needed
    const setCookieHeader = response.headers.get("set-cookie");
    if (setCookieHeader) {
      // Cookies are automatically handled by the browser
      console.log("✅ [loginAction] Cookies set successfully");
    }

    // Redirect based on role
    redirect("/dashboard");
  } catch (error) {
    console.error("❌ [loginAction] error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    };
  }
}

/**
 * Server action for employee registration
 */
export async function registerEmployeeAction(
  signupData: SignupEmployeeRequest,
): Promise<{ success: boolean; error?: string }> {
  const apiUrl = getServerApiUrl();

  try {
    const response = await fetch(`${apiUrl}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupData),
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: error.message || "Registration failed",
      };
    }

    redirect("/dashboard");
  } catch (error) {
    console.error("❌ [registerEmployeeAction] error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    };
  }
}

/**
 * Server action for pro/recruiter registration
 */
export async function registerProAction(
  signupData: SignupProRequest,
): Promise<{ success: boolean; error?: string }> {
  const apiUrl = getServerApiUrl();

  try {
    const response = await fetch(`${apiUrl}/auth/register-pro`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupData),
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: error.message || "Registration failed",
      };
    }

    redirect("/r/create-offer");
  } catch (error) {
    console.error("❌ [registerProAction] error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    };
  }
}

/**
 * Server action for logout
 */
export async function logoutAction(): Promise<void> {
  const apiUrl = getServerApiUrl();
  const cookieStore = await cookies();

  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  try {
    await fetch(`${apiUrl}/auth/logout`, {
      method: "POST",
      headers: {
        Cookie: cookieHeader,
      },
      credentials: "include",
    });
  } catch (error) {
    console.error("❌ [logoutAction] error:", error);
  }

  // Clear all cookies
  const allCookies = cookieStore.getAll();
  for (const cookie of allCookies) {
    cookieStore.delete(cookie.name);
  }

  redirect("/login");
}
