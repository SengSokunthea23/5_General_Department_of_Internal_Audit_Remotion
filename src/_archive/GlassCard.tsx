import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, COLUMN_TOP, COLUMN_WIDTH, MARGIN } from "../config";
import { BODY_FONT } from "../fonts";
import { EASE_IN, enter, exit, pop } from "../lib/anim";
import { useMotion } from "../lib/motion";

/**
 * Right-column glassmorphism panel.
 *  ease: mask reveal in, slide/fade out.
 *  pop : mask reveal + spring slide in (controlled overshoot), mask-wipe + fade out.
 * `variant="navy"` gives a solid institutional panel for chapter titles.
 */
export const GlassCard: React.FC<{
  dur: number;
  variant?: "glass" | "navy";
  scale?: number;
  children: React.ReactNode;
}> = ({ dur, variant = "glass", scale = 1, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const motion = useMotion();
  const isPop = motion === "pop";

  const inP = enter(frame, 0, isPop ? 14 : 20);
  const outP = exit(frame, dur, 12);
  const slide = isPop ? (1 - pop(frame, fps, 0)) * 40 : 0;
  // pop exit: mask collapses towards the right edge while fading
  const outMask = isPop
    ? interpolate(frame, [dur - 14, dur], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN })
    : 0;

  const navy = variant === "navy";

  return (
    <div
      style={{
        position: "absolute",
        right: MARGIN,
        top: COLUMN_TOP,
        width: COLUMN_WIDTH,
        fontFamily: BODY_FONT,
        clipPath: `inset(0 ${(1 - inP) * 100}% 0 ${outMask}%)`,
        transform: isPop
          ? `translateX(${slide}px) scale(${scale})`
          : `translateY(${(1 - outP) * 24}px)`,
        transformOrigin: "left center",
        opacity: outP,
      }}
    >
      <div
        style={{
          position: "relative",
          padding: "40px 44px 44px",
          borderRadius: 6,
          background: navy ? "rgba(10,42,94,0.94)" : "rgba(255,255,255,0.78)",
          backdropFilter: navy ? undefined : "blur(22px) saturate(140%)",
          border: navy ? "none" : "1px solid rgba(255,255,255,0.7)",
          boxShadow: "0 24px 64px rgba(10,42,94,0.22)",
          color: navy ? COLORS.white : COLORS.ink,
          overflow: "hidden",
        }}
      >
        {/* accent bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: 5,
            width: `${enter(frame, 8, 24) * 100}%`,
            background: COLORS.cyan,
          }}
        />
        {children}
      </div>
    </div>
  );
};

/** Line-by-line mask reveal for Khmer text (never splits inside a word). */
export const RevealLines: React.FC<{
  lines: string[];
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({ lines, delay = 0, stagger = 4, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPop = useMotion() === "pop";
  return (
    <div style={style}>
      {lines.map((line, i) => {
        const d = delay + i * stagger;
        const p = isPop ? pop(frame, fps, d) : enter(frame, d, 18);
        const o = enter(frame, d, 10);
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: "0.08em" }}>
            <div style={{ transform: `translateY(${(1 - p) * 105}%)`, opacity: o, whiteSpace: "nowrap" }}>{line}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Fade/slide-in wrapper; springs in "pop" mode. */
export const Fade: React.FC<{ delay: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  delay,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPop = useMotion() === "pop";
  const p = isPop ? pop(frame, fps, delay) : enter(frame, delay, 18);
  const o = enter(frame, delay, isPop ? 10 : 18);
  return <div style={{ opacity: o, transform: `translateY(${(1 - p) * 16}px)`, ...style }}>{children}</div>;
};
