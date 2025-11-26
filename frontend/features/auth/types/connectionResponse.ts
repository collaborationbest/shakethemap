import type { UserRole } from "@/types/users/userRole";

export type ConnectionResponse = {
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
  access_token: string;
  token_type: string;
  expires_in: string;
};
