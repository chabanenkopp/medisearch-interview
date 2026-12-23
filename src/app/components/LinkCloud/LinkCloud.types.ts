export type LinkData = {
  query: string;
  href: string;
};

export type WrapOffsetParams = {
  offset: number;
  width: number;
};

export type GetSwipeVelocityParams = {
  distance: number;
  elapsedMs: number;
};

export type GetNextVelocityParams = {
  velocity: number;
  targetVelocity: number;
  seconds: number;
};
