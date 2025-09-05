import { apiClient } from '@/lib/api-client';
import { useMutation } from '@tanstack/react-query';
import {
  UpdateUserStatusPayload,
  UpdateUserStatusResponse,
} from '../types/users';

/**
 * Hook for updating user status (activate/deactivate)
 */
export const useUpdateUserStatus = () => {
  return useMutation({
    mutationFn: async (data: {
      userId: string;
      status: 'active' | 'inactive';
    }): Promise<UpdateUserStatusResponse> => {
      const payload: UpdateUserStatusPayload = {
        status: data.status,
      };

      return apiClient.patch(`/users/${data.userId}`, payload);
    },
  });
};
