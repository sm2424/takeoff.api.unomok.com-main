import { Skeleton } from '@/components/ui/skeleton';

export function UsersTableLoading() {
  return (
    <div className="space-y-4">
      {/* Table Header Skeleton */}
      <div className="flex items-center space-x-4 py-3 border-b">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>

      {/* Table Rows Skeleton */}
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index} className="flex items-center space-x-4 py-3">
          {/* Profile (Avatar + Name) */}
          <div className="flex items-center space-x-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-4 w-32" />
          </div>

          {/* Email */}
          <Skeleton className="h-4 w-40" />

          {/* Phone */}
          <Skeleton className="h-4 w-28" />

          {/* Organization */}
          <Skeleton className="h-4 w-36" />

          {/* Status */}
          <Skeleton className="h-6 w-16 rounded-full" />

          {/* Created Date */}
          <Skeleton className="h-4 w-24" />

          {/* Actions */}
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
  );
}
