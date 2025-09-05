import { format } from 'date-fns';
import { Copy, Check } from 'lucide-react';
import { DrawingLog } from '../types/drawing-logs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';

interface DrawingLogDetailsModalProps {
  log: DrawingLog | null;
  isOpen: boolean;
  onClose: () => void;
}

const getActionBadgeVariant = (action: string) => {
  switch (action) {
    case 'create':
      return 'default' as const;
    case 'delete':
      return 'destructive' as const;
    case 'update':
      return 'secondary' as const;
    default:
      return 'outline' as const;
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

const formatPoints = (pointsString: string) => {
  try {
    const points = JSON.parse(pointsString);
    const coordinatePairs = [];
    for (let i = 0; i < points.length; i += 2) {
      const x = Math.round(parseFloat(points[i]));
      const y = Math.round(parseFloat(points[i + 1]));
      coordinatePairs.push(`(${x}, ${y})`);
    }
    return coordinatePairs;
  } catch {
    return [];
  }
};

export function DrawingLogDetailsModal({
  log,
  isOpen,
  onClose,
}: DrawingLogDetailsModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!log) return null;

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const drawingType = getDrawingTypeText(log.drawingMetadata.config.type);
  const config = log.drawingMetadata.config;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <DialogTitle>Drawing Log Details</DialogTitle>
            <Badge variant={getActionBadgeVariant(log.action)}>
              {log.action.charAt(0).toUpperCase() + log.action.slice(1)}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Basic Information
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Log ID:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono">{log.id}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() => copyToClipboard(log.id.toString(), 'logId')}
                  >
                    {copiedField === 'logId' ? (
                      <Check className="h-3 w-3 text-green-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Drawing ID:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono">{log.drawingId}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() =>
                      copyToClipboard(log.drawingId.toString(), 'drawingId')
                    }
                  >
                    {copiedField === 'drawingId' ? (
                      <Check className="h-3 w-3 text-green-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Timestamp:</span>
                <p className="font-medium">
                  {format(new Date(log.createdAt), 'PPpp')}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Page:</span>
                <p className="font-medium">{log.image.pageNumber}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Drawing Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Drawing Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-muted-foreground">Type:</span>
                  <p className="font-medium">{drawingType}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Position:</span>
                  <p className="font-medium">
                    x: {Math.round(parseFloat(config.x))}, y:{' '}
                    {Math.round(parseFloat(config.y))}
                  </p>
                </div>
              </div>

              {/* Type-specific details */}
              {config.type === 'circle' && config.radius && (
                <div>
                  <span className="text-muted-foreground">Radius:</span>
                  <p className="font-medium">
                    {Math.round(parseFloat(config.radius))}px
                  </p>
                </div>
              )}

              {config.type === 'ellipse' &&
                config.radiusX &&
                config.radiusY && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-muted-foreground">Radius X:</span>
                      <p className="font-medium">
                        {Math.round(parseFloat(config.radiusX))}px
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Radius Y:</span>
                      <p className="font-medium">
                        {Math.round(parseFloat(config.radiusY))}px
                      </p>
                    </div>
                  </div>
                )}

              {config.type === 'rectangle' && config.width && config.height && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground">Width:</span>
                    <p className="font-medium">
                      {Math.round(parseFloat(config.width))}px
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Height:</span>
                    <p className="font-medium">
                      {Math.round(parseFloat(config.height))}px
                    </p>
                  </div>
                </div>
              )}

              {(config.type === 'freehand' ||
                config.type === 'curve' ||
                config.type === 'point-to-point') &&
                config.points && (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-muted-foreground">
                          Point Count:
                        </span>
                        <p className="font-medium">
                          {Math.floor(JSON.parse(config.points).length / 2)}
                        </p>
                      </div>
                      {config.thickness && (
                        <div>
                          <span className="text-muted-foreground">
                            Thickness:
                          </span>
                          <p className="font-medium">
                            {Math.round(parseFloat(config.thickness))}px
                          </p>
                        </div>
                      )}
                    </div>
                    {config.closed && (
                      <div>
                        <span className="text-muted-foreground">Closed:</span>
                        <p className="font-medium">
                          {config.closed === 'true' ? 'Yes' : 'No'}
                        </p>
                      </div>
                    )}
                    <div>
                      <span className="text-muted-foreground">Points:</span>
                      <div className="mt-1 p-3 bg-muted rounded-md max-h-32 overflow-y-auto">
                        <div className="flex flex-wrap gap-1 text-xs font-mono">
                          {formatPoints(config.points).map((point, index) => (
                            <span
                              key={index}
                              className="bg-background px-2 py-1 rounded"
                            >
                              {point}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              {/* Style information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-muted-foreground">Fill Color:</span>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded border border-border"
                      style={{ backgroundColor: config.fill }}
                    />
                    <span className="font-mono text-xs">{config.fill}</span>
                  </div>
                </div>
                {config.stroke && (
                  <div>
                    <span className="text-muted-foreground">Stroke Color:</span>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded border border-border"
                        style={{ backgroundColor: config.stroke }}
                      />
                      <span className="font-mono text-xs">{config.stroke}</span>
                    </div>
                  </div>
                )}
              </div>

              {config.strokeWidth && (
                <div>
                  <span className="text-muted-foreground">Stroke Width:</span>
                  <p className="font-medium">{config.strokeWidth}px</p>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Component Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Component Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p className="font-medium">{log.componentName}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Geometry Type:</span>
                  <p className="font-medium">
                    {log.componentMetadata.geometryType}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-muted-foreground">Color:</span>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded border border-border"
                      style={{ backgroundColor: log.componentMetadata.color }}
                    />
                    <span className="font-mono text-xs">
                      {log.componentMetadata.color}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Shade:</span>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded border border-border"
                      style={{ backgroundColor: log.componentMetadata.shade }}
                    />
                    <span className="font-mono text-xs">
                      {log.componentMetadata.shade}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Image Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Image Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-muted-foreground">Dimensions:</span>
                  <p className="font-medium">
                    {log.image.dimensions.width} × {log.image.dimensions.height}{' '}
                    {log.image.dimensions.unit}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Scale:</span>
                  <p className="font-medium">
                    {log.image.scale.num_metric} {log.image.scale.num_unit} ={' '}
                    {log.image.scale.den_metric} {log.image.scale.den_unit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
