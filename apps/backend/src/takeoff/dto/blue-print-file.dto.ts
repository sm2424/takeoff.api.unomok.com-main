import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class BlueprintFileDto {
  @IsString()
  @IsOptional()
  fileName?: string;

  @IsString()
  @IsOptional()
  fileUrl?: string;
}
