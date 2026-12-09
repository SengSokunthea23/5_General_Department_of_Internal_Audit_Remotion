import React from "react";
import { Composition } from "remotion";
import { GdiaBroll, GdiaBrollProps } from "./GdiaBroll";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./config";

const defaultProps: GdiaBrollProps = { showOverlays: true, volume: 1 };

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="GDIA-Broll"
      component={GdiaBroll}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={defaultProps}
    />
  );
};
