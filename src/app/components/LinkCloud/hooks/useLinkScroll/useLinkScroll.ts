import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import type { FocusEvent, PointerEvent } from "react";
import { SCROLL_SPEED_PX_PER_SECOND } from "../../LinkCloud.const";
import {
  getNextVelocity,
  startAnimation,
  wrapOffset,
} from "../../LinkCloud.utils";
import { useLinkDrag } from "../useLinkDrag";
import { prefersReducedMotion, subscribeToMotion } from "./useLinkScroll.utils";

/** Coordinates automatic scrolling, dragging and focus without rendering React on every frame. */
export const useLinkScroll = (hasLinks: boolean) => {
  const hovered = useRef(false);
  const focused = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  const motion = useRef({
    width: 0,
    offset: 0,
    velocity: SCROLL_SPEED_PX_PER_SECOND,
  });
  
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    prefersReducedMotion,
    /** Keep motion off during server rendering and initial hydration. */
    () => true
  );

  /** Wraps the requested position within one group and translates the track by that offset. */
  const moveTo = useCallback((position: number) => {
    const track = trackRef.current;
    const state = motion.current;

    if (!track || !state.width) {
      return;
    }

    state.offset = wrapOffset({ offset: position, width: state.width });
    track.style.transform = `translate3d(${-state.offset}px, 0, 0)`;
  }, []);

  const { gesture, handlers } = useLinkDrag({
    disabled: reducedMotion,
    /** Moves the track by the signed distance since the previous pointer sample. */
    onDrag: (distance) => {
      moveTo(motion.current.offset + distance);
    },
    /** Sets the initial velocity for the first frame after release. */
    onRelease: (velocity) => {
      motion.current.velocity = velocity;
    },
  });

  /** Preserves fractional progress through the group when its width changes. */
  const resize = useCallback(
    ([entry]: ResizeObserverEntry[]) => {
      const state = motion.current;
      const progress = state.width ? state.offset / state.width : 0;
      state.width = entry.contentRect.width;

      moveTo(progress * state.width);
    },
    [moveTo]
  );

  /** Let a swipe coast to a stop under the cursor or ease back into automatic scrolling. */
  const advance = useCallback(
    (seconds: number) => {
      const paused = gesture.current !== null || focused.current;

      if (paused) {
        return;
      }

      const state = motion.current;
      const targetVelocity = hovered.current ? 0 : SCROLL_SPEED_PX_PER_SECOND;

      if (hovered.current && state.velocity === 0) {
        return;
      }

      state.velocity = getNextVelocity({
        seconds,
        targetVelocity,
        velocity: state.velocity,
      });

      moveTo(state.offset + state.velocity * seconds);
    },
    [moveTo, gesture]
  );

  /** Observe the original group and animate only when motion is enabled. */
  useEffect(() => {
    const group = groupRef.current;

    const enabled = hasLinks && !reducedMotion;

    if (!group || !enabled) {
      return;
    }

    const observer = new ResizeObserver(resize);
    observer.observe(group);
    const stopAnimation = startAnimation(advance);

    /** Stop frame updates and discard any gesture from the previous track. */
    return () => {
      observer.disconnect();
      stopAnimation();
      gesture.current = null;
    };
  }, [hasLinks, reducedMotion, resize, advance, gesture]);

  /** Brings a keyboard-focused link into view and pauses the track while it has focus. */
  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    focused.current = event.target.matches(":focus-visible");

    if (focused.current && !reducedMotion) {
      moveTo(event.target.offsetLeft);
    }
  };

  return {
    trackRef,
    groupRef,
    handlers: {
      ...handlers,
      onFocus,
      /** Removes the focus pause when the link loses focus. */
      onBlur: () => {
        focused.current = false;
      },
      /** Pauses for a mouse hover without treating a touch as a persistent hover. */
      onPointerEnter: (event: PointerEvent<HTMLDivElement>) => {
        hovered.current = event.pointerType === "mouse";

        if (hovered.current) {
          motion.current.velocity = 0;
        }
      },
      /** Clears the hover pause when the pointer leaves the track. */
      onPointerLeave: () => {
        hovered.current = false;
      },
    },
  };
};
