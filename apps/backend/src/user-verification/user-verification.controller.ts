import { Controller } from '@nestjs/common';
import { UserVerificationService } from './user-verification.service';

@Controller('user-verification')
export class UserVerificationController {
  constructor(
    private readonly userVerificationService: UserVerificationService,
  ) {}
}
