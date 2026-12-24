/**
 * Source video and composition constants.
 * Source: public/footage/GDIA_Version4.mp4 (2026-12-24; Version 3 with three passages removed — see
 * scripts/retime-v3-to-v4.py) — H.264 1920×1080, 25 fps (non-drop-frame),
 * AAC 48 kHz stereo, 427.24 s.
 */
export const SOURCE_VIDEO = "footage/GDIA_Version4.mp4"; // resolved with staticFile() from /public

export const FPS = 25;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const SOURCE_DURATION_SEC = 427.24;
export const DURATION_IN_FRAMES = Math.round(SOURCE_DURATION_SEC * FPS); // 10681

/** −1 dB on the original mix: source true peak is 0.0 dBFS → ≈ −1 dBTP. */
export const DEFAULT_VOLUME = 0.89;

/** Footage shown before and after each scene in the review compositions (Scenes folder). */
export const PREVIEW_PAD_FRAMES = 3 * FPS;

/**
 * Draw the MOC logo + light sweep on the scene cards?
 * false (client 2026-12-24): the client places Header Logo Light Sweep.mov in Premiere himself.
 */
export const SHOW_LOGO_SWEEP = false;

/**
 * MOC logo with light sweep for the scene cards (top-right, same place as the footage watermark), when SHOW_LOGO_SWEEP.
 * Source: public/footage/Header Logo Light Sweep.mov (ProRes 4444 + alpha, 1920×1080, 300 s).
 * logo-sweep-loop.webm is a crop of that file (x 1656, y 44, 200×176) cut to ONE sweep cycle, encoded as
 * lossless VP9 with alpha — Chrome (Remotion Studio preview) cannot play ProRes .mov ("MediaPlaybackError Code 4"),
 * the animation repeats exactly every 250 frames (frame 0 = 250 = 500, verified), so it loops seamlessly.
 */
export const LOGO_SWEEP = {
  src: "footage/logo-sweep-loop.webm",
  x: 1656,
  y: 44,
  width: 200,
  height: 176,
  loopFrames: 250,
  /** rows 0–115 of the crop = the round emblem only (the white Khmer/English text sits below) */
  emblemHeight: 115,
} as const;
