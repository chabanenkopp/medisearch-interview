import { REDUCED_MOTION_QUERY } from "../../LinkCloud.const";

/** Notifies React when the motion preference changes and returns the unsubscribe function. */
export const subscribeToMotion = (onChange: () => void) => {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);

  return () => media.removeEventListener("change", onChange);
};

/** Reads the current system preference for reduced motion in the browser. */
export const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

