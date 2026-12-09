import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../config";
import { EASE_IN, EASE_OUT } from "../lib/anim";

/** Total length of the wipe in frames (25 fps → 1.0 s). */
export const WIPE_FRAMES = 25;
/** Frame at which the screen is fully covered and the reveal begins. */
export const WIPE_REVEAL_AT = 12;

/**
 * Full-screen navy wipe: covers left→right, then uncovers left→right,
 * with a thin cyan leading edge. The footage underneath is untouched.
 */
export const NavyWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

  // right edge travels 0 → 100% (cover), then left edge travels 0 → 100% (reveal)
  const right = interpolate(frame, [0, 11], [0, 100], { ...clamp, easing: EASE_IN });
  const left = interpolate(frame, [WIPE_REVEAL_AT, WIPE_FRAMES], [0, 100], { ...clamp, easing: EASE_OUT });

  const panel = (offset: number, color: string) => (
    <AbsoluteFill
      style={{
        background: color,
        clipPath: `inset(0 ${100 - Math.min(100, right + offset)}% 0 ${Math.max(0, left - offset)}%)`,
      }}
    />
  );

  return null;
};
