import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { SceneLayer } from "./compositions/SceneCard";
import { SOURCE_VIDEO } from "./config";
import { SCENES } from "./data/scenes";

/**
 * GDIA-Broll — MOC premium edit (v2, 2026-12-09).
 *  V1  original footage + original audio (the only audio source, per client)
 *  V2  full-screen MOC scene cards from src/data/scenes.ts
 * The v1 card system (FullCard / timeline.ts) is kept in backups/2026-12-09_cards_v1/.
 */
export type GdiaBrollProps = {
  showOverlays: boolean;
  /** 0.89 ≈ −1 dB: source true peak is 0.0 dBFS; this brings it to ≈ −1 dBTP */
  volume: number;
};

export const GdiaBroll: React.FC<GdiaBrollProps> = ({ showOverlays, volume }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo src={staticFile(SOURCE_VIDEO)} volume={volume} />
      {showOverlays && <SceneLayer scenes={SCENES} />}
    </AbsoluteFill>
  );
};
