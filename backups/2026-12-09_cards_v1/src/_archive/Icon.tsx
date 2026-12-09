import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { IconName } from "../data/timeline";
import { COLORS } from "../config";
import { enter, pop } from "../lib/anim";
import { useMotion } from "../lib/motion";

// Simple 48x48 outline icons, drawn with a line-draw animation.
const PATHS: Record<IconName, string[]> = {
  audit: [
    "M12 6h16l8 8v28H12z",
    "M28 6v8h8",
    "M18 22h12M18 28h8",
    "M30 34a5 5 0 1 0 0.01 0M34 38l5 5",
  ],
  check: ["M10 8h22l6 6v28H10z", "M17 26l5 5 10-11"],
  law: ["M24 7v32", "M12 13h24", "M12 13l-6 14h12z", "M36 13l-6 14h12z", "M16 41h16"],
  complaint: ["M8 10h32v22H22l-8 7v-7H8z", "M24 16v8", "M24 28v0.5"],
  phone: [
    "M14 6h8l3 9-5 3a24 24 0 0 0 10 10l3-5 9 3v8a4 4 0 0 1-4 4C22 38 10 26 10 10a4 4 0 0 1 4-4z",
  ],
  training: ["M4 18l20-9 20 9-20 9z", "M12 22v10c4 4 20 4 24 0V22", "M44 18v12"],
  document: ["M12 6h16l8 8v28H12z", "M28 6v8h8", "M18 22h12M18 28h12M18 34h8"],
  target: ["M24 6a18 18 0 1 0 0.01 0", "M24 14a10 10 0 1 0 0.01 0", "M24 22a2 2 0 1 0 0.01 0"],
};

export const Icon: React.FC<{ name: IconName; size?: number; delay?: number; color?: string }> = ({
  name,
  size = 56,
  delay = 0,
  color = COLORS.blue,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPop = useMotion() === "pop";
  const s = isPop ? 0.6 + 0.4 * pop(frame, fps, delay) : 1;
  const paths = PATHS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ transform: `scale(${s})` }}>
      {paths.map((d, i) => {
        const p = enter(frame, delay + i * 4, 22);
        return (
          <path
            key={i}
            d={d}
            pathLength={1}
            stroke={color}
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={1}
            strokeDashoffset={1 - p}
          />
        );
      })}
    </svg>
  );
};
