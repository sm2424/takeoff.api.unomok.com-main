import { IsEmail, IsString, MaxLength } from 'class-validator';

export class SendOtpDto {
  @IsString()
  @MaxLength(255)
  userId: string;
}
