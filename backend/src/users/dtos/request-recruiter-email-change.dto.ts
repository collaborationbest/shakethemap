import { IsEmail, IsNotEmpty } from "class-validator";

export class RequestRecruiterEmailChangeDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
