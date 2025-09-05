import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { LoginPayload, LoginResponse } from '../types/login';

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginPayload): Promise<LoginResponse> =>
      apiClient.post('/auth/login', data),
  });
};
