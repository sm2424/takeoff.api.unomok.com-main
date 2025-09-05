import { IsEnum, IsString } from 'class-validator';
import { VerificationType } from 'prisma/app/generated/prisma/client';

export class VerifyUserVerificationDto {
  @IsString()
  userId: string;

  @IsString()
  code: string;

  @IsEnum(VerificationType)
  verificationType: VerificationType;
}
