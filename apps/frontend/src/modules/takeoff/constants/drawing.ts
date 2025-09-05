/**
 * Drawing constants for the takeoff module
 */

// Point radius is taken from api, but just as a fallback
export const DEFAULT_POINT_RADIUS = 4;

// Edge thickness is taken from api, but just as a fallback
export const DEFAULT_EDGE_THICKNESS = 2;

// Stroke widths
export const STROKE_WIDTHS = {
  THIN: 1,
  NORMAL: 1.5,
  THICK: 2,
  MEASURE_LINE: 1,
} as const;

// Arrow pointer dimensions
export const ARROW_POINTER = {
  LENGTH: 10,
  WIDTH: 10,
} as const;

// Default colors
export const DRAWING_COLORS = {
  // Stroke colors
  DEFAULT_STROKE: 'black',
  MEASURE_STROKE: '#3b82f6',

  // Fill colors
  TRANSPARENT_FILL: 'transparent',
  MEASURE_FILL: '#00000080', // Semi-transparent black for measure curves
  MEASURE_SURFACE_FILL: '#3b82f680', // Default measure color with transparency
} as const;

// Drawing behavior constants
export const DRAWING_BEHAVIOR = {
  CIRCLE_APPROXIMATION_SIDES: 48, // Use 8 sides for smooth circle approximation
} as const;
