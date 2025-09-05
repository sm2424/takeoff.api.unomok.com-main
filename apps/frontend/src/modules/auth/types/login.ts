import type { User } from './shared';

export interface LoginPayload {
  email: string;
  password?: string;
}

export interface LoginResponse {
  message: string;
  is_mobile_verified: boolean;
  user: User;
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: string;
  refreshTokenExpiresIn: string;
}
