import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { SOURCE_VIDEO } from "../config/video";
import { SCENES } from "../data/scenes";
import { SceneLayer } from "../scenes/SceneLayer";

/**
 * GDIA-Broll — main composition.
 *  V1  original footage + original audio (the only audio source, per client)
 *  V2  full-screen MOC scene cards from src/data/scenes.ts
 *
 * With showFootage: false (composition GDIA-Overlay) only V2 is rendered, on a transparent background,
 * for use as an alpha overlay in an editor (ProRes 4444).
 */
export type GdiaBrollProps = {
  showOverlays: boolean;
  /** 0.89 ≈ −1 dB (see DEFAULT_VOLUME) */
  volume: number;
  /** false → graphics only, transparent background (overlay export) */
  showFootage?: boolean;
};

export const GdiaBroll: React.FC<GdiaBrollProps> = ({ showOverlays, volume, showFootage = true }) => (
  <AbsoluteFill style={{ backgroundColor: showFootage ? "black" : "transparent" }}>
    {showFootage && <OffthreadVideo src={staticFile(SOURCE_VIDEO)} volume={volume} />}
    {showOverlays && <SceneLayer scenes={SCENES} />}
  </AbsoluteFill>
);
