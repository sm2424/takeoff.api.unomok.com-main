import { Users } from 'lucide-react';

export function UsersTableEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 mb-4">
        <Users className="h-8 w-8 text-gray-500" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">No users found</h3>
      <p className="text-sm text-gray-500 mb-6 text-center max-w-md">
        There are no users in the system yet. Users will appear here once they
        register.
      </p>
    </div>
  );
}
