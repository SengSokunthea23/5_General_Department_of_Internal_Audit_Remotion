import { FPS } from "../config/video";

/**
 * Timecode → frame (25 fps, non-drop-frame — verified from the source).
 * Accepts:
 *   "HH:MM:SS:FF"   e.g. "00:03:22:00"  (FF = frame)
 *   "MM:SS.FF"      e.g. "03:25.02"     (FF = frame, project convention — NOT milliseconds)
 *   "HH:MM:SS,mmm"  e.g. "00:01:37,320" (SRT milliseconds)
 */
export const tc = (code: string): number => {
  const srt = code.match(/^(\d+):(\d\d):(\d\d),(\d{3})$/);
  if (srt) {
    const [, h, m, s, ms] = srt.map(Number);
    return Math.round((h * 3600 + m * 60 + s + ms / 1000) * FPS);
  }
  const parts = code.split(/[:.]/).map(Number);
  if (parts.some(Number.isNaN)) throw new Error(`Bad timecode: ${code}`);
  const [h, m, s, f] = parts.length === 4 ? parts : [0, ...parts];
  if (f >= FPS) throw new Error(`Frame ${f} ≥ ${FPS} in timecode ${code}`);
  return (h * 3600 + m * 60 + s) * FPS + f;
};

/** frame → "HH:MM:SS:FF" (for labels and debugging) */
export const toTc = (frame: number): string => {
  const f = frame % FPS;
  const total = Math.floor(frame / FPS);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}:${pad(f)}`;
};
