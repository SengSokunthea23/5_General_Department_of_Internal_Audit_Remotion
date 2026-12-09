import { Easing, interpolate, spring } from "remotion";

export const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN = Easing.bezier(0.55, 0, 0.75, 0.2);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 entrance progress starting at `delay` frames, lasting `len` frames. */
export const enter = (frame: number, delay = 0, len = 18) =>
  interpolate(frame - delay, [0, len], [0, 1], { ...clamp, easing: EASE_OUT });

/** 1→0 exit progress over the last `len` frames of a sequence of length `dur`. */
export const exit = (frame: number, dur: number, len = 12) =>
  interpolate(frame, [dur - len, dur], [1, 0], { ...clamp, easing: EASE_IN });

/** Animated count-up value. */
export const countUp = (frame: number, to: number, delay = 0, len = 30) =>
  Math.round(interpolate(frame - delay, [0, len], [0, to], { ...clamp, easing: EASE_OUT }));

// ── POP & BOUNCE motion language ───────────────────────────────────────
// Damping ratio ≈ 0.57 → ~10% overshoot of the travelled distance.
// Always applied to SMALL distances (scale 0.9→1, 20–40px), so the visible
// overshoot stays at ~1% scale / a few px: premium, never cartoon-like.
export const POP_SPRING = { damping: 13, stiffness: 160, mass: 0.8 } as const;
export const SETTLE_SPRING = { damping: 200 } as const;

/** Spring 0→1 with controlled overshoot. */
export const pop = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: POP_SPRING });

/** Scale pulse 1 → 1+amount → 1 (with a tiny settle), starting at `delay`. */
export const scalePop = (frame: number, fps: number, delay: number, amount = 0.035) => {
  const up = spring({ frame: frame - delay, fps, config: SETTLE_SPRING, durationInFrames: 6 });
  const down = spring({ frame: frame - delay - 6, fps, config: POP_SPRING });
  return 1 + amount * (up - down);
};
