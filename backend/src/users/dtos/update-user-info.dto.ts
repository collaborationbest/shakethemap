import { IsDateString, IsEmail, IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateUserInfoDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(15)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(15)
  lastName?: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  address?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  publicDescription?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  picture?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  motivations?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  strengths?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  expectations?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  background?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  skills?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  diploma?: string;
}
