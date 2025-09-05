'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, X } from 'lucide-react';

interface UsersFiltersProps {
  search: string;
  status: 'active' | 'inactive' | '';
  onSearchChange: (search: string) => void;
  onStatusChange: (status: 'active' | 'inactive' | '') => void;
  isLoading?: boolean;
}

export function UsersFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  isLoading = false,
}: UsersFiltersProps) {
  const hasActiveFilters = search || status;

  const handleClearFilters = () => {
    onSearchChange('');
    onStatusChange('');
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search users by name, email, phone, or organization..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
          disabled={isLoading}
        />
      </div>

      {/* Status Filter */}
      <div className="w-full sm:w-48">
        <Select
          value={status}
          onValueChange={(value) =>
            onStatusChange(value as 'active' | 'inactive' | '')
          }
          disabled={isLoading}
        >
          <SelectTrigger>
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={handleClearFilters}
          disabled={isLoading}
          className="w-full sm:w-auto"
        >
          <X className="h-4 w-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}
