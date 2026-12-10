import React from "react";
import { Sequence } from "remotion";
import type { Scene } from "../data/scenes";
import { SceneCard } from "./SceneCard";

/** All scenes at their source times — used by the main composition. */
export const SceneLayer: React.FC<{ scenes: Scene[] }> = ({ scenes }) => (
  <>
    {scenes.map((s) => (
      <Sequence key={s.id} from={s.from} durationInFrames={s.to - s.from} name={s.id} layout="none">
        <SceneCard scene={s} />
      </Sequence>
    ))}
  </>
);
