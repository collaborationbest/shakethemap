// src/auth/dto/register.dto.ts
import { IsBoolean, IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class RegisterDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(100)
  password: string;

  @IsBoolean()
  acceptTerms: boolean;
}
