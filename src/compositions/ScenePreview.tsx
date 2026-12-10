import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { SOURCE_VIDEO } from "../config/video";
import type { Scene } from "../data/scenes";
import { SceneCard } from "../scenes/SceneCard";

/** Single-scene review: original footage with `pad` frames before/after, card on top at its source time. */
export const ScenePreview: React.FC<{ scene: Scene; pad: number; volume: number }> = ({ scene, pad, volume }) => {
  const segStart = Math.max(0, scene.from - pad);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo src={staticFile(SOURCE_VIDEO)} trimBefore={segStart} volume={volume} />
      <Sequence from={scene.from - segStart} durationInFrames={scene.to - scene.from} name={scene.id} layout="none">
        <SceneCard scene={scene} />
      </Sequence>
    </AbsoluteFill>
  );
};
