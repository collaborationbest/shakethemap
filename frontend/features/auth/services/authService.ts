// features/chat/services/chatService.ts

import * as authApi from "@/features/auth/api/auth";
import type {
  ConnectionResponse,
  ForgotPasswordRequest,
  LoginRequest,
  ResetPasswordRequest,
  SignupEmployeeRequest,
  SignupProRequest,
} from "@/features/auth/types";
import type { UserRole } from "@/types/users/userRole";

export const authService = {
  // Conversations
  async forgotPassword(forgotPasswordRequest: ForgotPasswordRequest): Promise<{ message: string }> {
    const data = await authApi.forgotPassword(forgotPasswordRequest);
    return data;
  },

  async getCurrentUserInClient(): Promise<{
    id: string;
    role: UserRole;
    subRole?: string;
    profileComplete?: boolean;
  }> {
    const data = await authApi.getCurrentUserInClient();
    return data;
  },

  async resetPassword(requestData: ResetPasswordRequest): Promise<{ message: string }> {
    const data = await authApi.resetPassword(requestData);
    return data;
  },

  async registerPro(signupProRequest: SignupProRequest): Promise<ConnectionResponse> {
    const data = await authApi.registerPro(signupProRequest);
    return data;
  },

  async registerEmployee(
    signupEmployeeRequest: SignupEmployeeRequest,
  ): Promise<ConnectionResponse> {
    const data = await authApi.registerEmployee(signupEmployeeRequest);
    return data;
  },

  async initiateGoogleAuth(): Promise<void> {
    authApi.initiateGoogleAuth();
  },

  async login(loginRequest: LoginRequest): Promise<ConnectionResponse> {
    const data = await authApi.login(loginRequest);
    return data;
  },

  async logout(): Promise<void> {
    await authApi.logout();
  },

  updatePassword: async (newPassword: string) => {
    const data = await authApi.updatePassword(newPassword);
    return data;
  },

  updateEmail: async (_newEmail: string) => {
    //const data = await authApi.updateEmail(newEmail);
    //return data;
  },
};
