import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, LAYOUT, MOC, MOTION } from "../theme/tokens";

/**
 * MOC transition library — in/out of full-screen cards over the continuous footage.
 *
 * IN
 *  globe — circle opens from (cx, cy): the globe of the emblem.            → statistics
 *  wave  — wave-shaped edge rises bottom → top: the emblem's ocean.         → diagrams / info cards
 *  line  — MOC cyan line sweeps L → R, the panel opens from it vertically.  → chapter titles
 *  slide — editorial reveal from the right edge, content drifts in.         → directions (same rail)
 * OUT
 *  dissolve — soft opacity (default; calm return to the speaker)
 *  wipe     — panel wipes away L → R
 *
 * Cards cover the footage completely; each card carries its own MOC logo (LogoSweep, added in SceneCard).
 */
export type TransitionIn =
  | { type: "globe"; cx?: number; cy?: number }
  | { type: "wave"; amplitude?: number; waves?: number }
  | { type: "line"; y?: number }
  | { type: "rise" }
  | { type: "slide" }
  | { type: "push" }
  /** cut — appears fully on its first frame (place it on a shot change in the footage: cut-on-cut) */
  | { type: "cut" };
/**
 * push — connected slide: the outgoing card moves out to the left while the next card
 * (transitionIn "push", starting PUSH_FRAMES earlier) moves in from the right, in lock-step.
 */
/** cut — no exit animation: the card disappears on its last frame (use on a shot change in the footage) */
export type TransitionOut = "dissolve" | "wipe" | "push" | "cut";
export const PUSH_FRAMES = 16;
/** blur applied to the footage behind a rising chapter panel */
export const RISE_BLUR_PX = 24;
const pushEase = MOTION.easeInOut;

export const CardTransition: React.FC<{
  dur: number;
  in: TransitionIn;
  out?: TransitionOut;
  inFrames?: number;
  outFrames?: number;
  children: React.ReactNode;
}> = ({ dur, in: tin, out: tout = "dissolve", inFrames = MOTION.transitionIn, outFrames = MOTION.transitionOut, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { width: W, height: H } = LAYOUT;
  const e = (start: number, len: number, easing = MOTION.easeOut) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing });

  const p = e(0, inFrames);
  let clipPath: string | undefined;
  let shift = 0;
  let riseY = 0;
  let backdrop: React.ReactNode = null;
  let lineOverlay: React.ReactNode = null;

  if (tin.type === "globe" && p < 1) {
    const cx = tin.cx ?? W / 2;
    const cy = tin.cy ?? H / 2;
    const maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
    clipPath = `circle(${p * maxR}px at ${cx}px ${cy}px)`;
  } else if (tin.type === "wave" && p < 1) {
    const amp = (tin.amplitude ?? 46) * (1 - p * 0.6);
    const waves = tin.waves ?? 1.5;
    const edge = H + amp - p * (H + amp * 2);
    const phase = frame * 0.18;
    let d = `M 0 ${H + amp * 2} `;
    for (let i = 0; i <= 48; i++) {
      const x = (i / 48) * W;
      d += `L ${x.toFixed(1)} ${(edge + Math.sin((i / 48) * Math.PI * 2 * waves + phase) * amp).toFixed(1)} `;
    }
    clipPath = `path("${d} L ${W} ${H + amp * 2} Z")`;
  } else if (tin.type === "line") {
    const y = tin.y ?? H / 2;
    const draw = e(0, 10);
    const open = e(7, 16, MOTION.easeInOut);
    if (open < 1) {
      clipPath = `inset(${y * (1 - open)}px 0 ${(H - y) * (1 - open)}px 0)`;
      const fade = 1 - e(14, 8);
      lineOverlay = (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: fade }}>
          <defs>
            <linearGradient id="tLine" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={W} y2={0}>
              <stop offset="0%" stopColor={MOC.cyanDeep} stopOpacity={0} />
              <stop offset="40%" stopColor={MOC.cyan} />
              <stop offset="100%" stopColor={MOC.cyanLight} />
            </linearGradient>
          </defs>
          <rect x={0} y={y - 2 - 30 * open} width={W * draw} height={4} fill="url(#tLine)" />
          <rect x={0} y={y - 2 + 30 * open} width={W * draw} height={4} fill="url(#tLine)" opacity={open > 0 ? 1 : 0} />
        </svg>
      );
    }
  } else if (tin.type === "rise") {
    // panel pops up from the bottom with a gentle overshoot; a cyan line rides its top edge
    const s = spring({ frame, fps, config: { damping: 16, stiffness: 120, mass: 0.9 } });
    riseY = Math.max(0, (1 - s) * H); // clamp: an overshoot would expose footage at the bottom edge
    // client 2026-12-10: the footage still visible above the rising panel is blurred (and slightly dimmed)
    // from the first frame until the panel covers the full screen
    if (riseY > 0.5) {
      const k = 1; // full blur from the card's first frame (client: blur starts exactly at the card start)
      backdrop = (
        <AbsoluteFill
          style={{
            backdropFilter: `blur(${RISE_BLUR_PX * k}px)`,
            WebkitBackdropFilter: `blur(${RISE_BLUR_PX * k}px)`,
            backgroundColor: `rgba(4,7,7,${0.22 * k})`,
          }}
        />
      );
    }
    const edge = interpolate(frame, [0, 4, 16, 26], [0, 1, 1, 0], CLAMP);
    if (edge > 0) {
      lineOverlay = (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: edge, pointerEvents: "none" }}>
          <defs>
            <linearGradient id="tRise" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={W} y2={0}>
              <stop offset="0%" stopColor={MOC.cyanDeep} />
              <stop offset="50%" stopColor={MOC.cyanLight} />
              <stop offset="100%" stopColor={MOC.cyanDeep} />
            </linearGradient>
            <filter id="tRiseGlow" x="-10%" y="-400%" width="120%" height="900%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <rect x={0} y={Math.max(0, riseY) - 3} width={W} height={6} fill="url(#tRise)" filter="url(#tRiseGlow)" />
          <rect x={0} y={Math.max(0, riseY) - 2} width={W} height={4} fill="url(#tRise)" />
        </svg>
      );
    }
  } else if (tin.type === "push") {
    shift = (1 - interpolate(frame, [0, PUSH_FRAMES], [0, 1], { ...CLAMP, easing: pushEase })) * W;
  } else if (tin.type === "slide" && p < 1) {
    clipPath = `inset(0 0 0 ${(1 - p) * 100}%)`;
    shift = (1 - p) * 60;
  }

  let opacity = 1;
  if (tout === "dissolve") {
    opacity = interpolate(frame, [dur - outFrames, dur], [1, 0], { ...CLAMP, easing: MOTION.easeIn });
  } else if (tout === "cut") {
    // nothing: the card simply ends (cut on the footage's own shot change)
  } else if (tout === "wipe") {
    const w = interpolate(frame, [dur - outFrames - 4, dur], [0, 1], { ...CLAMP, easing: MOTION.easeInOut });
    if (w > 0) clipPath = `inset(0 0 0 ${w * 100}%)`;
  } else {
    // push out to the left, same timing/easing as the incoming push
    const q = interpolate(frame, [dur - PUSH_FRAMES, dur], [0, 1], { ...CLAMP, easing: pushEase });
    if (q > 0) shift = -q * W;
  }

  return (
    <>
      {backdrop}
      {/* no watermark hole any more: every card carries its own logo (LogoSweep) — client 2026-12-10 */}
      <AbsoluteFill style={{ opacity, clipPath }}>
        <AbsoluteFill
          style={{
            transform: shift ? `translateX(${shift}px)` : riseY > 0.5 || riseY < -0.5 ? `translateY(${riseY}px)` : undefined,
          }}
        >
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
      {lineOverlay}
    </>
  );
};
