export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordResponse {
  message: string;
}

export interface VerifyOtpPayload {
  mobile: string;
  country_code: string;
  otp: string;
  client_id: number;
  device_id: string;
  device_type: string;
}

export interface ResendOtpPayload {
  mobile: string;
  country_code: string;
  client_id: number;
}

export interface VerifyOtpResponse {
  message: string;
  token: string;
}

export interface ResendOtpResponse {
  message: string;
}
