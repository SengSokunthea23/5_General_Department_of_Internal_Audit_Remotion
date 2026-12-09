// Source video: GDIA_Broll_Edit.mp4 — H.264 1920x1080, 25 fps, AAC 48 kHz stereo, 455.28 s (Version2)
export const FPS = 25;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const SOURCE_DURATION_SEC = 455.28;
export const DURATION_IN_FRAMES = Math.round(SOURCE_DURATION_SEC * FPS); // 11382

export const SOURCE_VIDEO = "GDIA_Broll_Edit.mp4"; // in /public

/** seconds → frames */
export const sec = (s: number) => Math.round(s * FPS);

// Working palette (from MOC emblem + brief). Replace with official values if a brand guide is supplied.
export const COLORS = {
  navy: "#0A2A5E",
  blue: "#1460AA",
  cyan: "#28C0F0",
  softCyan: "#EAF8FD",
  white: "#FFFFFF",
  grey: "#F2F4F5",
  ink: "#14213D",
  muted: "#5B6B82",
  red: "#E81820", // emphasis only, use sparingly
};

// Layout grid (1920x1080, ~5% outer margin)
export const MARGIN = 96;
export const COLUMN_WIDTH = 540; // right information column
export const COLUMN_TOP = 300; // clears the MOC watermark (top-right) in the source
