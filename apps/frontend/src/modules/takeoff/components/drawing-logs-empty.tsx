import { FileText } from 'lucide-react';

export function DrawingLogsEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-3">
        <FileText className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="text-sm font-medium text-foreground mb-1">
        No activity logs yet
      </h3>
      <p className="text-xs text-muted-foreground text-center max-w-xs">
        Drawing actions will appear here as you create, edit, or delete
        components
      </p>
    </div>
  );
}
