/**
 * Source video and composition constants.
 * Source: public/footage/Update_Version2.mp4 (update 2026-12-10 #2; same audio/timing as Version 2; only 00:29–00:36 reframed) — H.264 1920×1080, 25 fps (non-drop-frame),
 * AAC 48 kHz stereo, 455.28 s.
 */
export const SOURCE_VIDEO = "footage/Update_Version2.mp4"; // resolved with staticFile() from /public

export const FPS = 25;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const SOURCE_DURATION_SEC = 455.28;
export const DURATION_IN_FRAMES = Math.round(SOURCE_DURATION_SEC * FPS); // 11382

/** −1 dB on the original mix: source true peak is 0.0 dBFS → ≈ −1 dBTP. */
export const DEFAULT_VOLUME = 0.89;

/** Footage shown before and after each scene in the review compositions (Scenes folder). */
export const PREVIEW_PAD_FRAMES = 3 * FPS;
