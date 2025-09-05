import { IsString } from 'class-validator';

import { IsNotEmpty } from 'class-validator';

export class OtpLoginDto {
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  otp: string;
}
