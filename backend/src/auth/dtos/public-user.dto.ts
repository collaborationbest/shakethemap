import type { UserRole } from "../../users/user-role.enum";

export class PublicUserDto {
  id: number;
  role: UserRole;
}
