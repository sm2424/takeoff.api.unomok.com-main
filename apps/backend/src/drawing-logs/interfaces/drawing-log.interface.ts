import { DrawingLogAction } from 'prisma/app/generated/prisma/client';

export interface DrawingLog {
  id: number;
  blueprintImageId: string;
  userId: string;
  drawingId?: number | null;
  componentId?: number | null;
  action: DrawingLogAction | string; // Allow string to match Prisma's enum
  componentName?: string | null;
  isFreehand?: boolean | null;
  drawingMetadata: any;
  componentMetadata: any;
  createdAt: Date;

  // Relations
  image?: {
    id: string;
    filename?: string | null;
    path?: string | null;
  };
}

export type DrawingMetadata =
  | {
      previous?: any;
      updated?: any;
    }
  | any;

export type ComponentMetadata =
  | {
      previous?: any;
      updated?: any;
    }
  | any;

// Helper to safely convert JSON data
export function convertToMetadata(data: any): any | null {
  if (data === null || data === undefined) {
    return null;
  }

  try {
    // If it's already a string, try to parse it as JSON
    if (typeof data === 'string') {
      return JSON.parse(data);
    }

    // If it's an object or array, stringify and parse to create a clean copy
    return JSON.parse(JSON.stringify(data));
  } catch {
    // If parsing fails, return the original data if it's a valid JSON value
    if (
      typeof data === 'string' ||
      typeof data === 'number' ||
      typeof data === 'boolean' ||
      data === null
    ) {
      return data;
    }

    // For other types, return null
    return null;
  }
}
