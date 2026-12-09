import React from "react";
import { Composition, Folder } from "remotion";
import { ScenePreview } from "./compositions/SceneCard";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./config";
import { SCENES } from "./data/scenes";
import { GdiaBroll, GdiaBrollProps } from "./GdiaBroll";

/** −1 dB on the original mix (source true peak 0.0 dBFS → ≈ −1 dBTP). */
const defaultProps: GdiaBrollProps = { showOverlays: true, volume: 0.89 };

/** footage shown before/after each scene in the review compositions */
const PAD = 3 * FPS;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GDIA-Broll"
        component={GdiaBroll}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      {/* one composition per scene, for scene-by-scene review */}
      <Folder name="Scenes">
        {SCENES.map((scene) => (
          <Composition
            key={scene.id}
            id={scene.id}
            component={ScenePreview}
            durationInFrames={scene.to - scene.from + PAD * 2}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{ scene, pad: PAD, volume: 0.89 }}
          />
        ))}
      </Folder>
    </>
  );
};
