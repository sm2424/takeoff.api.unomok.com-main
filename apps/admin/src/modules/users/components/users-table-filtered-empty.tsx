import { Button } from '@/components/ui/button';
import { SearchX } from 'lucide-react';

interface UsersTableFilteredEmptyProps {
  onClearFilters: () => void;
  hasSearch: boolean;
  hasStatus: boolean;
}

export function UsersTableFilteredEmpty({
  onClearFilters,
  hasSearch,
  hasStatus,
}: UsersTableFilteredEmptyProps) {
  const getFilterDescription = () => {
    if (hasSearch && hasStatus) {
      return 'search term and status filter';
    } else if (hasSearch) {
      return 'search term';
    } else if (hasStatus) {
      return 'status filter';
    }
    return 'current filters';
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 mb-4">
        <SearchX className="h-8 w-8 text-gray-500" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">
        No users match your filters
      </h3>
      <p className="text-sm text-gray-500 mb-6 text-center max-w-md">
        No users were found matching your {getFilterDescription()}. Try
        adjusting your search criteria.
      </p>
      <Button variant="outline" onClick={onClearFilters}>
        Clear Filters
      </Button>
    </div>
  );
}
