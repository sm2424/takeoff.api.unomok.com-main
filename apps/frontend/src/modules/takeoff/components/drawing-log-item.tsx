import { format } from 'date-fns';
import { Trash2, Plus, Edit3, Eye } from 'lucide-react';
import { DrawingLog } from '../types/drawing-logs';
import { Button } from '@/components/ui/button';
import { DrawingLogDetailsModal } from './drawing-log-details-modal';
import { useState } from 'react';

interface DrawingLogItemProps {
  log: DrawingLog;
}

const getActionChip = (action: string) => {
  switch (action) {
    case 'create':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
          <Plus className="h-3 w-3" />
          Created
        </span>
      );
    case 'delete':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400">
          <Trash2 className="h-3 w-3" />
          Deleted
        </span>
      );
    case 'update':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
          <Edit3 className="h-3 w-3" />
          Updated
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400">
          <Edit3 className="h-3 w-3" />
          Modified
        </span>
      );
  }
};

const getDrawingTypeText = (type: string) => {
  switch (type) {
    case 'circle':
      return 'Circle';
    case 'ellipse':
      return 'Ellipse';
    case 'curve':
      return 'Curve';
    case 'point-to-point':
      return 'Point to Point';
    case 'freehand':
      return 'Freehand';
    case 'rectangle':
      return 'Rectangle';
    case 'point':
      return 'Point';
    default:
      return type.charAt(0).toUpperCase() + type.slice(1);
  }
};

const getDrawingDetails = (config: any) => {
  const type = config.type;

  switch (type) {
    case 'circle':
      if (config.radius) {
        const radius = Math.round(parseFloat(config.radius));
        return `Radius: ${radius}px`;
      }
      break;

    case 'ellipse':
      if (config.radiusX && config.radiusY) {
        const radiusX = Math.round(parseFloat(config.radiusX));
        const radiusY = Math.round(parseFloat(config.radiusY));
        return `Radii: ${radiusX}px × ${radiusY}px`;
      }
      break;

    case 'rectangle':
      if (config.width && config.height) {
        const width = Math.round(parseFloat(config.width));
        const height = Math.round(parseFloat(config.height));
        return `Size: ${width}px × ${height}px`;
      }
      break;

    case 'freehand':
    case 'curve':
    case 'point-to-point':
      if (config.points) {
        try {
          const points = JSON.parse(config.points);
          const pointCount = Math.floor(points.length / 2);

          // Format points as coordinate pairs
          const coordinatePairs = [];
          for (let i = 0; i < points.length; i += 2) {
            const x = Math.round(parseFloat(points[i]));
            const y = Math.round(parseFloat(points[i + 1]));
            coordinatePairs.push(`(${x},${y})`);
          }

          // Limit display to first few points if too many
          const maxPointsToShow = 4;
          let pointsDisplay = '';
          if (coordinatePairs.length <= maxPointsToShow) {
            pointsDisplay = coordinatePairs.join(' → ');
          } else {
            const firstPoints = coordinatePairs
              .slice(0, maxPointsToShow)
              .join(' → ');
            pointsDisplay = `${firstPoints} ... (+${coordinatePairs.length - maxPointsToShow} more)`;
          }

          const details = [`${pointCount} points: ${pointsDisplay}`];

          if (config.thickness) {
            const thickness = Math.round(parseFloat(config.thickness));
            details.push(`thickness: ${thickness}px`);
          }

          if (config.closed === 'true') {
            details.push('closed');
          }

          return details.join(', ');
        } catch {
          // If points parsing fails, show thickness if available
          if (config.thickness) {
            const thickness = Math.round(parseFloat(config.thickness));
            return `Thickness: ${thickness}px`;
          }
        }
      }
      break;

    case 'point':
      if (config.radius) {
        const radius = Math.round(parseFloat(config.radius));
        return `Radius: ${radius}px`;
      }
      break;
  }

  return null;
};

export function DrawingLogItem({ log }: DrawingLogItemProps) {
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const actionChip = getActionChip(log.action);
  const drawingType = getDrawingTypeText(log.drawingMetadata.config.type);
  const componentType = log.componentMetadata.geometryType;
  const drawingDetails = getDrawingDetails(log.drawingMetadata.config);

  return (
    <>
      <div className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-card hover:bg-muted/30 transition-colors">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            {actionChip}
            <span className="text-xs text-muted-foreground">
              {format(new Date(log.createdAt), 'MMM d, h:mm a')}
            </span>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">
              Drawing: <span className="text-foreground">{drawingType}</span>
            </div>
            <div className="text-xs text-muted-foreground">
              Component:{' '}
              <span className="text-foreground">{log.componentName}</span>{' '}
              <span className="text-muted-foreground">({componentType})</span>
            </div>
            <div className="text-xs text-muted-foreground">
              Page:{' '}
              <span className="text-foreground">{log.image.pageNumber}</span>
            </div>
            {drawingDetails && (
              <div className="text-xs text-muted-foreground">
                Details:{' '}
                <span className="text-foreground">{drawingDetails}</span>
              </div>
            )}
            <div className="text-xs text-muted-foreground">
              Coordinates:{' '}
              <span className="text-foreground">
                x: {Math.round(parseFloat(log.drawingMetadata.config.x))}, y:{' '}
                {Math.round(parseFloat(log.drawingMetadata.config.y))}
              </span>
            </div>
          </div>
          <div className="flex justify-center mt-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
              onClick={() => setIsDetailsModalOpen(true)}
            >
              <Eye className="h-3 w-3 mr-1" />
              Show more details
            </Button>
          </div>
        </div>
      </div>

      <DrawingLogDetailsModal
        log={log}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
      />
    </>
  );
}
