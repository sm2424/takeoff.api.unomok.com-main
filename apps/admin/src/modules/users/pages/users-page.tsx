'use client';

import { Card } from '@/components/ui/card';
import { useGetMe } from '@/api/get-me';
import { useState, useEffect } from 'react';
import { useListUsers } from '../api/queries';
import { UsersTable } from '../components/users-table';
import { UsersFilters } from '../components/users-filters';
import { UserDropdownMenu } from '@/modules/users/components/user-dropdown-menu';
import { LogoWithName } from '@/components/logo-name';

export function UsersPage() {
  // State for filters and pagination
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'active' | 'inactive' | ''>('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to first page when search changes
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when status filter changes
  useEffect(() => {
    setPage(1);
  }, [status]);

  // Get current user info
  const { data: currentUser } = useGetMe();
  const userInitial = currentUser?.fullName?.charAt(0)?.toUpperCase() || 'U';

  // Fetch users data
  const listUsers = useListUsers({
    page,
    perPage: 10,
    search: debouncedSearch || undefined,
    status: status || undefined,
  });

  // Handle filter changes
  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch);
  };

  const handleStatusChange = (newStatus: 'active' | 'inactive' | '') => {
    setStatus(newStatus);
  };

  const handleClearFilters = () => {
    setSearch('');
    setStatus('');
    setDebouncedSearch('');
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-white w-[95%] mx-auto">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="pr-4 py-4 flex justify-between items-center">
          <LogoWithName className="scale-[80%] relative right-1" />
          <UserDropdownMenu userInitial={userInitial} />
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Users</h2>
            <p className="text-sm text-gray-600 mt-1">
              Manage user accounts and their status
            </p>
          </div>
        </div>

        <Card className="overflow-hidden py-4 px-4 rounded-sm">
          <UsersFilters
            search={search}
            status={status}
            onSearchChange={handleSearchChange}
            onStatusChange={handleStatusChange}
            isLoading={listUsers.isFetching && !listUsers.isLoading}
          />

          <UsersTable
            data={listUsers.data}
            isLoading={listUsers.isLoading}
            currentPage={page}
            onPageChange={(newPage) => setPage(newPage)}
            hasSearch={!!debouncedSearch}
            hasStatus={!!status}
            onClearFilters={handleClearFilters}
          />
        </Card>
      </main>
    </div>
  );
}
