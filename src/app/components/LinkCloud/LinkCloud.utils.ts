import {
  MAX_FRAME_INTERVAL_MS,
  MAX_SWIPE_SPEED_PX_PER_SECOND,
  MIN_SAMPLE_INTERVAL_MS,
  MS_PER_SECOND,
  VELOCITY_DECAY_PER_SECOND,
  VELOCITY_TOLERANCE_PX_PER_SECOND,
} from "./LinkCloud.const";
import type {
  GetNextVelocityParams,
  GetSwipeVelocityParams,
  WrapOffsetParams,
} from "./LinkCloud.types";

/** Maps a signed pixel offset into one group width, including drags past the left edge. */
export const wrapOffset = ({ offset, width }: WrapOffsetParams) =>
  ((offset % width) + width) % width;

/** Converts a drag sample to signed pixels per second and limits spikes from short intervals. */
export const getSwipeVelocity = ({
  distance,
  elapsedMs,
}: GetSwipeVelocityParams) => {
  const seconds = Math.max(elapsedMs, MIN_SAMPLE_INTERVAL_MS) / MS_PER_SECOND;
  const speed = Math.min(
    Math.abs(distance) / seconds,
    MAX_SWIPE_SPEED_PX_PER_SECOND
  );

  return Math.sign(distance) * speed;
};

/** Ease toward the target speed independently of the display refresh rate. */
export const getNextVelocity = ({
  seconds,
  velocity,
  targetVelocity,
}: GetNextVelocityParams) => {
  const momentum = velocity - targetVelocity;

  if (Math.abs(momentum) < VELOCITY_TOLERANCE_PX_PER_SECOND) {
    return targetVelocity;
  }

  const decay = Math.exp(-VELOCITY_DECAY_PER_SECOND * seconds);

  return targetVelocity + momentum * decay;
};

/** Passes elapsed seconds to each frame and returns a function that stops the loop. */
export const startAnimation = (onFrame: (seconds: number) => void) => {
  let previousTime = performance.now();

  /** Caps the time step to prevent a jump when a background tab becomes visible again. */
  const tick = (time: number) => {
    const elapsedMs = Math.min(time - previousTime, MAX_FRAME_INTERVAL_MS);
    previousTime = time;

    onFrame(elapsedMs / MS_PER_SECOND);
    frameId = requestAnimationFrame(tick);
  };

  let frameId = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(frameId);
};
