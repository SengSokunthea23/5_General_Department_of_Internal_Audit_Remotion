import React from "react";
import { Loop, OffthreadVideo, Sequence, staticFile } from "remotion";
import { LOGO_SWEEP } from "../../config/video";

/**
 * MOC logo with its light sweep (from Header Logo Light Sweep.mov), placed where the footage watermark is.
 * - The sweep phase follows ABSOLUTE video time (startFrame = the card's first frame), so the light moves
 *   continuously across cards instead of restarting at every card.
 * - emblemOnly: shows the round emblem without the white text (for light backgrounds, where white text vanishes).
 */
export const LogoSweep: React.FC<{ startFrame: number; emblemOnly?: boolean }> = ({ startFrame, emblemOnly = false }) => {
  const { x, y, width, height, loopFrames, emblemHeight } = LOGO_SWEEP;
  const phase = ((startFrame % loopFrames) + loopFrames) % loopFrames;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        clipPath: emblemOnly ? `inset(0 0 ${height - emblemHeight}px 0)` : undefined,
      }}
    >
      {/* negative `from` shifts the loop so that video frame = (startFrame + local frame) mod loopFrames */}
      <Sequence from={-phase} layout="none">
        <Loop durationInFrames={loopFrames} layout="none">
          <OffthreadVideo src={staticFile(LOGO_SWEEP.src)} transparent muted style={{ width, height, display: "block" }} />
        </Loop>
      </Sequence>
    </div>
  );
};
