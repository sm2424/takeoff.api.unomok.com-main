export interface DrawingLogImage {
  id: string;
  pageNumber: number;
  scale: {
    den_unit: string;
    num_unit: string;
    den_metric: number;
    num_metric: number;
  };
  dimensions: {
    unit: string;
    width: number;
    height: number;
  };
}

export interface DrawingLogComponentMetadata {
  name: string;
  color: string;
  shade: string;
  geometryType: string;
  geometricData: {
    geometryType: string;
  };
}

export interface DrawingLogDrawingMetadata {
  config: {
    x: string;
    y: string;
    fill: string;
    type: string;
    closed?: string;
    points?: string;
    stroke?: string;
    tension?: string;
    strokeWidth?: string;
    radius?: string;
    radiusX?: string;
    radiusY?: string;
    width?: string;
    height?: string;
    thickness?: string;
  };
}

export interface DrawingLog {
  id: number;
  blueprintImageId: string;
  userId: string;
  drawingId: number;
  componentId: number;
  action: 'create' | 'delete' | 'update';
  componentName: string;
  isUsingComponent: boolean;
  drawingMetadata: DrawingLogDrawingMetadata;
  componentMetadata: DrawingLogComponentMetadata;
  createdAt: string;
  image: DrawingLogImage;
}

export interface DrawingLogsResponse {
  data: DrawingLog[];
  meta: {
    total: number;
    lastPage: number;
    currentPage: number;
    perPage: number;
    prev: number | null;
    next: number | null;
  };
}

export interface GetDrawingLogsParams {
  blueprintFileId: string;
  perPage?: number;
  page?: number;
}
