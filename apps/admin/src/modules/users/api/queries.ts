import { apiClient } from '@/lib/api-client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ListUsersResponse, ListUsersParams } from '../types/users';

export const useListUsers = (params: ListUsersParams) => {
  return useQuery({
    queryKey: ['users/list', params],
    queryFn: async (): Promise<ListUsersResponse> => {
      const searchParams = new URLSearchParams({
        page: params.page.toString(),
        perPage: params.perPage.toString(),
      });

      if (params.search) {
        searchParams.append('search', params.search);
      }

      if (params.status) {
        searchParams.append('status', params.status);
      }

      return apiClient.get(`/users?${searchParams.toString()}`);
    },
    placeholderData: keepPreviousData,
    staleTime: 30000, // 30 seconds
  });
};
