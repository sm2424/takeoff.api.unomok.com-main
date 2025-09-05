'use client';

import { Button } from '@/components/ui/button';
import { toast } from '@/lib/toast';
import { useQueryClient } from '@tanstack/react-query';
import { UserCheck, UserX } from 'lucide-react';
import { useState } from 'react';
import { useUpdateUserStatus } from '../api/mutations';
import { User } from '../types/users';
import { UserStatusConfirmationDialog } from './user-status-confirmation-dialog';

interface UserStatusToggleProps {
  user: User;
  disabled?: boolean;
}

export function UserStatusToggle({
  user,
  disabled = false,
}: UserStatusToggleProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const updateUserStatusMutation = useUpdateUserStatus();
  const queryClient = useQueryClient();

  const isActive = user.status === 'active';
  const isPending = user.status === 'pending';

  // Determine the target status when toggling
  const targetStatus: 'active' | 'inactive' = isActive ? 'inactive' : 'active';

  const handleButtonClick = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmStatusChange = async () => {
    setIsUpdating(true);
    setShowConfirmDialog(false);

    updateUserStatusMutation.mutate(
      {
        userId: user.id,
        status: targetStatus,
      },
      {
        onSuccess: () => {
          const actionText =
            targetStatus === 'active' ? 'activated' : 'deactivated';
          toast.success(`User ${actionText} successfully`);

          // Invalidate and refetch users list
          queryClient.invalidateQueries({ queryKey: ['users/list'] });
        },
        onError: (error) => {
          toast.error(`Failed to update user status: ${error}`);
        },
        onSettled: () => {
          setIsUpdating(false);
        },
      },
    );
  };

  // Pending users - show activate button
  if (isPending) {
    return (
      <>
        <Button
          size="sm"
          variant="outline"
          onClick={handleButtonClick}
          disabled={disabled || isUpdating}
          className="h-8 px-3 text-xs font-medium text-blue-600 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
        >
          <UserCheck className="h-3 w-3 mr-1.5" />
          Activate
        </Button>

        <UserStatusConfirmationDialog
          isOpen={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          onConfirm={handleConfirmStatusChange}
          user={user}
          targetStatus={targetStatus}
          isUpdating={isUpdating}
        />
      </>
    );
  }

  // Active/Inactive users - show toggle button
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={handleButtonClick}
        disabled={disabled || isUpdating}
        className={`h-8 px-3 text-xs font-medium transition-colors ${
          isActive
            ? 'text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300'
            : 'text-green-600 border-green-200 hover:bg-green-50 hover:border-green-300'
        }`}
      >
        {isActive ? (
          <>
            <UserX className="h-3 w-3 mr-1.5" />
            Deactivate
          </>
        ) : (
          <>
            <UserCheck className="h-3 w-3 mr-1.5" />
            Activate
          </>
        )}
      </Button>

      <UserStatusConfirmationDialog
        isOpen={showConfirmDialog}
        onOpenChange={setShowConfirmDialog}
        onConfirm={handleConfirmStatusChange}
        user={user}
        targetStatus={targetStatus}
        isUpdating={isUpdating}
      />
    </>
  );
}
