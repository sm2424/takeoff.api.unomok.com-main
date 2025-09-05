/**
 * Layout constants for the takeoff module
 */

// Height of the top toolbar (h-12 = 48px) + its vertical margin (top-4 = 16px) + extra padding for centering
export const TOP_TOOLBAR_SPACE = 68;

// Height of the bottom toolbar (h-12 = 48px) + its vertical margin (bottom-4 = 16px) + extra padding for centering
export const BOTTOM_TOOLBAR_SPACE = 60;

// Calculate full screen canvas dimensions (minus toolbars)
export const getFullScreenCanvasDimensions = () => ({
  width: typeof window !== 'undefined' ? window.innerWidth : 1920,
  height:
    typeof window !== 'undefined'
      ? window.innerHeight - TOP_TOOLBAR_SPACE - BOTTOM_TOOLBAR_SPACE
      : 1080 - TOP_TOOLBAR_SPACE - BOTTOM_TOOLBAR_SPACE,
});
