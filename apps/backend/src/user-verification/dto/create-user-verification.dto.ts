import { IsString, IsEnum, IsOptional, IsDateString } from 'class-validator';
import { VerificationType } from 'prisma/app/generated/prisma/client';

export class CreateUserVerificationDto {
  @IsString()
  userId: string;

  @IsEnum(VerificationType)
  verificationType: VerificationType;

  @IsString()
  code: string;

  @IsDateString()
  expiresAt?: Date;
}
