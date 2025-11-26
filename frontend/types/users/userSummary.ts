import type { UserRole } from "./userRole";
export interface UserSummary {
  id: string;
  name: string;
  avatar?: string;
  role: UserRole;
  profileId?: string;
}
