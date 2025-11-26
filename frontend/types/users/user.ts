import type { Profile } from "@/features/profile/types/profile";
import type { UserRole } from "./userRole";

export type User = {
  id: string;
  email?: string;
  role: UserRole;
  profile?: Profile;
  profileComplete?: boolean;
};
