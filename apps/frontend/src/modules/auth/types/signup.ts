export interface SignupPayload {
  email: string;
  phoneNumber: string;
  fullName: string;
  password: string;
  organizationName: string;
}

export interface SignupResponse {
  message: string;
  userId: number;
}
