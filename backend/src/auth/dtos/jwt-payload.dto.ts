// auth/dto/auth-user.dto.ts
import type { UserRole } from "../../users/user-role.enum";

export class JwtPayloadDto {
  id: string;
  role: UserRole;
}
