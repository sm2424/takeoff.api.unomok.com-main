import { IsString, MaxLength } from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @IsString()
  @MaxLength(255)
  userId: string;

  @IsString()
  otp: string;
}
