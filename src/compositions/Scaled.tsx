import React from "react";
import { AbsoluteFill } from "remotion";
import { HEIGHT, WIDTH } from "../config/video";

/**
 * Renders a 1920×1080 design at a larger output size (e.g. 2560×1440 = 2K QHD).
 * The browser scales the vector layout before rasterising, so Khmer text and graphics stay sharp —
 * this is not an upscale of a 1080p image. (Remotion's --scale cannot hit exactly 1440 px: 1440/1080 is not
 * representable as a float, and output sizes must be whole pixels.)
 */
export const Scaled: React.FC<{ outWidth: number; children: React.ReactNode }> = ({ outWidth, children }) => (
  <AbsoluteFill style={{ backgroundColor: "transparent" }}>
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: WIDTH,
        height: HEIGHT,
        transform: `scale(${outWidth / WIDTH})`,
        transformOrigin: "0 0",
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);
