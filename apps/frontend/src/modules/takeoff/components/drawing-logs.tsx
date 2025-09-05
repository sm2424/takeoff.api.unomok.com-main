import { InView } from 'react-intersection-observer';
import { useGetDrawingLogsInfinite } from '../api/queries';
import { DrawingLogItem } from './drawing-log-item';
import { DrawingLogsEmpty } from './drawing-logs-empty';
import { DrawingLogsLoading } from './drawing-logs-loading';
import { Skeleton } from '@/components/ui/skeleton';
import { forwardRef, useImperativeHandle } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query-keys';

interface DrawingLogsProps {
  blueprintFileId: string;
  enabled: boolean;
}

export interface DrawingLogsRef {
  refresh: () => void;
}

export const DrawingLogs = forwardRef<DrawingLogsRef, DrawingLogsProps>(
  ({ blueprintFileId, enabled }, ref) => {
    const queryClient = useQueryClient();
    const {
      data,
      isLoading,
      isError,
      hasNextPage,
      fetchNextPage,
      isFetchingNextPage,
      refetch,
    } = useGetDrawingLogsInfinite(
      {
        blueprintFileId,
        perPage: 10,
      },
      enabled,
    );

    // Expose refresh function via ref
    useImperativeHandle(
      ref,
      () => ({
        refresh: () => {
          // Remove all cached pages for this query to force fresh fetch from page 1
          queryClient.removeQueries({
            queryKey: queryKeys.takeoff.drawingLogs(blueprintFileId),
          });
          // Then refetch to get fresh data
          refetch();
        },
      }),
      [refetch, queryClient, blueprintFileId],
    );

    // Handle loading state for initial load
    if (isLoading) {
      return <DrawingLogsLoading />;
    }

    // Handle error state
    if (isError) {
      return (
        <div className="flex flex-col items-center justify-center py-8 px-4">
          <div className="text-sm text-red-600 mb-2">Failed to load logs</div>
          <div className="text-xs text-muted-foreground">
            Please try again later
          </div>
        </div>
      );
    }

    // Get all logs from all pages
    const allLogs = data?.pages.flatMap((page) => page.data) ?? [];

    // Handle empty state
    if (allLogs.length === 0) {
      return <DrawingLogsEmpty />;
    }

    return (
      <div className="space-y-3">
        {allLogs.map((log, index) => (
          <DrawingLogItem key={`${log.id}-${index}`} log={log} />
        ))}

        {/* Infinite scroll trigger */}
        {hasNextPage && (
          <InView
            as="div"
            onChange={(inView) => {
              if (inView && !isFetchingNextPage) {
                fetchNextPage();
              }
            }}
            threshold={0.1}
          >
            {isFetchingNextPage ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg border border-border/50"
                  >
                    <Skeleton className="h-4 w-4 rounded-full flex-shrink-0 mt-0.5" />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-3 w-16" />
                      </div>
                      <Skeleton className="h-3 w-32" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-4" /> // Invisible trigger area
            )}
          </InView>
        )}
      </div>
    );
  },
);

DrawingLogs.displayName = 'DrawingLogs';
