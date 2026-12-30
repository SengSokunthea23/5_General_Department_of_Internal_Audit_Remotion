import React from "react";
import { Composition, Folder } from "remotion";
import { GdiaBroll, type GdiaBrollProps } from "./compositions/GdiaBroll";
import { Scaled } from "./compositions/Scaled";
import { ScenePreview } from "./compositions/ScenePreview";
import { DEFAULT_VOLUME, DURATION_IN_FRAMES, FPS, HEIGHT, PREVIEW_PAD_FRAMES, WIDTH } from "./config/video";
import { SCENES } from "./data/scenes";

const GdiaOverlay2K: React.FC = () => (
  <Scaled outWidth={2560}>
    <GdiaBroll showOverlays volume={0} showFootage={false} />
  </Scaled>
);

const defaultProps: GdiaBrollProps = { showOverlays: true, volume: DEFAULT_VOLUME };

export const RemotionRoot: React.FC = () => (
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
    {/* graphics only on a transparent background — render as ProRes 4444 (see README) */}
    <Composition
      id="GDIA-Overlay"
      component={GdiaBroll}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ showOverlays: true, volume: 0, showFootage: false }}
    />
    {/* the same overlay at 2K (2560×1440) — npm run render:overlay:2k */}
    <Composition
      id="GDIA-Overlay-2K"
      component={GdiaOverlay2K}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={2560}
      height={1440}
    />
    {/* one composition per scene, for scene-by-scene review */}
    <Folder name="Scenes">
      {SCENES.map((scene) => (
        <Composition
          key={scene.id}
          id={scene.id}
          component={ScenePreview}
          durationInFrames={scene.to - scene.from + PREVIEW_PAD_FRAMES * 2}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{ scene, pad: PREVIEW_PAD_FRAMES, volume: DEFAULT_VOLUME }}
        />
      ))}
    </Folder>
  </>
);
