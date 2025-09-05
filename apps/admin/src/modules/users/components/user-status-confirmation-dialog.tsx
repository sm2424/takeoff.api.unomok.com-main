'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { User } from '../types/users';

interface UserStatusConfirmationDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  user: User | null;
  targetStatus: 'active' | 'inactive';
  isUpdating: boolean;
}

export function UserStatusConfirmationDialog({
  isOpen,
  onOpenChange,
  onConfirm,
  user,
  targetStatus,
  isUpdating,
}: UserStatusConfirmationDialogProps) {
  if (!user) return null;

  const isActivating = targetStatus === 'active';
  const actionText = isActivating ? 'activate' : 'deactivate';
  const actionTextCapitalized = isActivating ? 'Activate' : 'Deactivate';

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {actionTextCapitalized} User Account
          </AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to {actionText}{' '}
            <strong>{user.fullName}</strong>'s account?
            {!isActivating && (
              <span className="block mt-2 text-sm text-red-600">
                This will prevent the user from accessing their account.
              </span>
            )}
            {isActivating && user.status === 'pending' && (
              <span className="block mt-2 text-sm text-green-600">
                This will activate their pending account and allow them to
                access the system.
              </span>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isUpdating}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isUpdating}
            className={
              isActivating
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-red-600 hover:bg-red-700'
            }
          >
            {isUpdating ? 'Processing...' : actionTextCapitalized}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
