import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { UserRole } from "../../users/user-role.enum";

export class CreateWaitingListDto {
  @IsEmail({}, { message: "Email must be a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email: string;

  @IsEnum(UserRole, {
    message: "Role must be a valid UserRole (employee, pro, or admin)",
  })
  @IsNotEmpty({ message: "Role is required" })
  role: UserRole;

  @IsOptional()
  @IsString()
  source?: string;
}
