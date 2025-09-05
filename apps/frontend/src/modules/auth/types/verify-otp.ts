import type { User } from './shared';

export interface VerifyOtp {
  type: string;
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: string;
  refreshTokenExpiresIn: string;
  user: User;
}
