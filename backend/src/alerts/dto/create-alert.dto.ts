import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from "class-validator";

export class CreateAlertDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  distance?: number;

  @IsOptional()
  @IsBoolean()
  notifyByEmail?: boolean;

  @IsOptional()
  @IsBoolean()
  notifyBySms?: boolean;

  @IsOptional()
  @IsBoolean()
  notifyByWhatsapp?: boolean;

  @IsOptional()
  @IsArray()
  @ArrayNotEmpty()
  contractTypeIds?: number[];

  @IsOptional()
  @IsArray()
  jobTitles?: string[];

  @IsOptional()
  @IsString()
  @MaxLength(500)
  searchAddress?: string;
}
