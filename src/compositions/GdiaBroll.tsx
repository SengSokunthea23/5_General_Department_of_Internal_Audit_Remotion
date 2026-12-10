import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { SOURCE_VIDEO } from "../config/video";
import { SCENES } from "../data/scenes";
import { SceneLayer } from "../scenes/SceneLayer";

/**
 * GDIA-Broll — main composition.
 *  V1  original footage + original audio (the only audio source, per client)
 *  V2  full-screen MOC scene cards from src/data/scenes.ts
 */
export type GdiaBrollProps = {
  showOverlays: boolean;
  /** 0.89 ≈ −1 dB (see DEFAULT_VOLUME) */
  volume: number;
};

export const GdiaBroll: React.FC<GdiaBrollProps> = ({ showOverlays, volume }) => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <OffthreadVideo src={staticFile(SOURCE_VIDEO)} volume={volume} />
    {showOverlays && <SceneLayer scenes={SCENES} />}
  </AbsoluteFill>
);
