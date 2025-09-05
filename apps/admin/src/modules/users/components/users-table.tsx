'use client';

import { CustomPagination } from '@/components/pagination';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { format } from 'date-fns';
import { User, ListUsersResponse, UserStatus } from '../types/users';
import { UserStatusToggle } from './user-status-toggle';
import { UsersTableEmpty } from './users-table-empty';
import { UsersTableFilteredEmpty } from './users-table-filtered-empty';
import { UsersTableLoading } from './users-table-loading';

// Helper function to get user initials
const getUserInitials = (fullName: string): string => {
  return fullName
    .split(' ')
    .map((name) => name.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Helper function to get status badge variant
const getStatusBadgeVariant = (status: UserStatus) => {
  switch (status) {
    case 'active':
      return 'default'; // Green
    case 'pending':
      return 'secondary'; // Yellow/Orange
    case 'inactive':
      return 'destructive'; // Red
    default:
      return 'secondary';
  }
};

// Define the columns for the table
const getColumns = (): ColumnDef<User>[] => [
  {
    accessorKey: 'profile',
    header: () => <div className="text-left">User</div>,
    cell: ({ row }) => {
      const user = row.original;
      const initials = getUserInitials(user.fullName);

      return (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            {user.profilePic?.file_url ? (
              <AvatarImage src={user.profilePic.file_url} alt={user.fullName} />
            ) : null}
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium text-gray-900">{user.fullName}</div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'email',
    header: () => <div className="text-left">Email</div>,
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="text-sm text-gray-900">
          {user.email}
          {user.emailVerifiedAt && (
            <Badge variant="outline" className="ml-2 text-xs">
              Verified
            </Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: 'phoneNumber',
    header: () => <div className="text-left">Phone</div>,
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="text-sm text-gray-900">
          {user.phoneNumber}
          {user.phoneNumberVerifiedAt && (
            <Badge variant="outline" className="ml-2 text-xs">
              Verified
            </Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: 'organization',
    header: () => <div className="text-left">Organization</div>,
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="text-sm text-gray-900">
          {user.organization?.name || (
            <span className="text-gray-400 italic">No Organization</span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: 'status',
    header: () => <div className="text-left">Status</div>,
    cell: ({ row }) => {
      const user = row.original;
      return (
        <Badge
          variant={getStatusBadgeVariant(user.status)}
          className="capitalize"
        >
          {user.status}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'createdAt',
    header: () => <div className="text-left">Created</div>,
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="text-sm text-gray-900">
          {format(new Date(user.createdAt), 'MMM dd, yyyy')}
        </div>
      );
    },
  },
  {
    id: 'actions',
    header: () => <div className="text-left">Actions</div>,
    cell: ({ row }) => {
      const user = row.original;
      return <UserStatusToggle user={user} />;
    },
  },
];

interface UsersTableProps {
  data: ListUsersResponse | undefined;
  isLoading: boolean;
  currentPage: number;
  onPageChange: (page: number) => void;
  hasSearch?: boolean;
  hasStatus?: boolean;
  onClearFilters?: () => void;
}

export function UsersTable({
  data,
  isLoading,
  currentPage,
  onPageChange,
  hasSearch = false,
  hasStatus = false,
  onClearFilters,
}: UsersTableProps) {
  const columns = getColumns();

  const table = useReactTable({
    data: data?.data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // Loading state
  if (isLoading) {
    return <UsersTableLoading />;
  }

  // Empty state - no data at all
  if (!data?.data?.length && !hasSearch && !hasStatus) {
    return <UsersTableEmpty />;
  }

  // Filtered empty state - no results for current filters
  if (!data?.data?.length && (hasSearch || hasStatus)) {
    return (
      <UsersTableFilteredEmpty
        onClearFilters={onClearFilters || (() => {})}
        hasSearch={hasSearch}
        hasStatus={hasStatus}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Table */}
      <div className="rounded-md border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="border-b bg-gray-50">
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-4 whitespace-nowrap">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {data?.meta && data.meta.lastPage > 1 && (
        <div className="mt-4 flex justify-center">
          <CustomPagination
            currentPage={currentPage}
            totalPages={data.meta.lastPage}
            hasNext={currentPage < data.meta.lastPage}
            hasPrev={currentPage > 1}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}
