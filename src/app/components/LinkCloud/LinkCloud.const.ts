/** Viewport capacity used to calculate how many link groups to render. */
export const MAX_VISIBLE_LINKS = 2;

/** Automatic scrolling and the return to cruising speed after a swipe. */
export const SCROLL_SPEED_PX_PER_SECOND = 24;
export const VELOCITY_DECAY_PER_SECOND = 5;
export const VELOCITY_TOLERANCE_PX_PER_SECOND = 1;

/** Gesture thresholds and swipe speed limits. */
export const DRAG_THRESHOLD_PX = 6;
export const SWIPE_TIMEOUT_MS = 80;
export const MAX_SWIPE_SPEED_PX_PER_SECOND = 1800;

/** Timing bounds for pointer samples and animation frames. */
export const MIN_SAMPLE_INTERVAL_MS = 8;
export const MAX_FRAME_INTERVAL_MS = 50;
export const MS_PER_SECOND = 1000;

/** System preference that disables automatic scrolling. */
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
