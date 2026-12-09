import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, MOTION } from "../../theme/mocTheme";

/**
 * G14 — Khmer text reveal.
 * Reveals a WHOLE line through a soft feathered mask (left → right) plus a short rise.
 * Never animates per character, so Khmer subscripts and vowels keep correct shaping.
 */
export const KhmerReveal: React.FC<{
  /** frame (relative to the parent Sequence) when the reveal starts */
  at: number;
  len?: number;
  rise?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at, len = MOTION.textReveal, rise = 14, style, children }) => {
  const frame = useCurrentFrame() - at;
  const p = interpolate(frame, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const edge = p * 140 - 25; // 25 % feather
  const mask = `linear-gradient(90deg, #000 ${edge}%, transparent ${edge + 25}%)`;
  return (
    <div
      style={{
        ...style,
        opacity: frame < 0 ? 0 : 1,
        transform: `translateY(${(1 - p) * rise}px)`,
        WebkitMaskImage: p < 1 ? mask : undefined,
        maskImage: p < 1 ? mask : undefined,
      }}
    >
      {children}
    </div>
  );
};
