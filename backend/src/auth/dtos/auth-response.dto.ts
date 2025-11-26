import type { UserRole } from "@users/user-role.enum";
import { UserStatus } from "@users/user-status.enum";
import type { BaseResponseDto } from "../../_common/base-response.dto";

export class UserPublicDto {
  id: string;
  role: UserRole;
  profileComplete?: boolean;
  status?: UserStatus;
}

export interface UserPublicResponseDto
  extends BaseResponseDto<{
    id: string;
    role: UserRole;
    profileComplete?: boolean;
  }> {}
// DTO pour la réponse de login/register
export interface LoginResponseDto
  extends BaseResponseDto<{
    access_token: string;
    token_type: string;
    expires_in: string;
    user: UserPublicDto;
  }> {}

// DTO pour la réponse de refresh token
export interface RefreshResponseDto
  extends BaseResponseDto<{
    access_token: string;
    expires_in: string;
  }> {}

// DTO pour la réponse de logout
export interface LogoutResponseDto
  extends BaseResponseDto<{
    message: string;
  }> {}

// DTO pour la réponse de forgot password
export interface ForgotPasswordResponseDto
  extends BaseResponseDto<{
    message: string;
  }> {}

// DTO pour la réponse de reset password
export interface ResetPasswordResponseDto
  extends BaseResponseDto<{
    message: string;
  }> {}
