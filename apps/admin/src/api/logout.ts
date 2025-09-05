import { apiClient } from '@/lib/api-client';
import { useMutation } from '@tanstack/react-query';

export const useLogout = () => {
  return useMutation({
    mutationFn: () => apiClient.post('/auth/logout'),
  });
};
