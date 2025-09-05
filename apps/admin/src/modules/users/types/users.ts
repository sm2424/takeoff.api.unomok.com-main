export interface ProfilePic {
  id: number;
  file_url: string;
}

export interface Role {
  id: number;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface Organization {
  id: number;
  userId: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export type UserStatus = 'active' | 'pending' | 'inactive';

export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
  phoneNumberVerifiedAt: string | null;
  emailVerifiedAt: string | null;
  profilePic: ProfilePic | null;
  resetToken: string | null;
  resetTokenExpiresAt: string | null;
  refreshToken: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  status: UserStatus;
  roles: Role[];
  organization: Organization | null;
}

export interface Meta {
  total: number;
  lastPage: number;
  currentPage: number;
  perPage: number;
  prev: null | number;
  next: null | number;
}

export interface ListUsersResponse {
  data: User[];
  meta: Meta;
}

export interface ListUsersParams {
  page: number;
  perPage: number;
  search?: string;
  status?: 'active' | 'inactive';
}

export interface UpdateUserStatusPayload {
  status: 'active' | 'inactive';
}

export interface UpdateUserStatusResponse {
  message: string;
  data: User;
}
