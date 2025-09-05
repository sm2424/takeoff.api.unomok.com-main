import { useAuthStore } from './auth-store';

export const resetStore = () => {
  useAuthStore.getState().reset();
};
