import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { BigNumber } from "../components/moc/BigNumber";
import { BrandBackground } from "../components/moc/BrandBackground";
import { ColumnChart } from "../components/moc/ColumnChart";
import { GaugeStat } from "../components/moc/GaugeStat";
import { ProcessLine } from "../components/moc/ProcessLine";
import { StatusTiles } from "../components/moc/StatusTiles";
import { WaffleStat } from "../components/moc/WaffleStat";
import { DirectionStep } from "../components/moc/DirectionStep";
import { HeroNumber } from "../components/moc/HeroNumber";
import { InfoCard } from "../components/moc/InfoCard";
import { OrgDiagram } from "../components/moc/OrgDiagram";
import { ProcessCount } from "../components/moc/ProcessCount";
import { SectionTitle } from "../components/moc/SectionTitle";
import { Statistic } from "../components/moc/Statistic";
import { SOURCE_VIDEO } from "../config";
import type { Scene } from "../data/scenes";
import { CardTransition } from "../transitions/CardTransition";

const GLOBE: Record<Scene["kind"], { x: number; y: number; r: number }> = {
  section: { x: 1560, y: 540, r: 520 },
  statistic: { x: 560, y: 560, r: 400 },
  waffle: { x: 1340, y: 540, r: 520 },
  tiles: { x: 960, y: 640, r: 560 },
  hero: { x: 560, y: 540, r: 420 },
  bignumber: { x: 960, y: 700, r: 560 },
  gauge: { x: 1390, y: 650, r: 420 },
  columns: { x: 1400, y: 560, r: 460 },
  info: { x: 560, y: 500, r: 380 },
  org: { x: 960, y: 560, r: 470 },
  process: { x: 560, y: 540, r: 400 },
  processline: { x: 1500, y: 300, r: 360 },
  direction: { x: 415, y: 470, r: 330 },
};

const Graphic: React.FC<{ scene: Scene; dur: number }> = ({ scene, dur }) => {
  switch (scene.kind) {
    case "section":
      return <SectionTitle data={scene.data} dur={dur} fadeOut={scene.transitionOut !== "push"} />;
    case "statistic":
      return <Statistic data={scene.data} dur={dur} />;
    case "waffle":
      return <WaffleStat data={scene.data} dur={dur} />;
    case "tiles":
      return <StatusTiles data={scene.data} dur={dur} />;
    case "bignumber":
      return <BigNumber data={scene.data} dur={dur} />;
    case "gauge":
      return <GaugeStat data={scene.data} dur={dur} />;
    case "columns":
      return <ColumnChart data={scene.data} dur={dur} />;
    case "processline":
      return <ProcessLine data={scene.data} dur={dur} />;
    case "hero":
      return <HeroNumber data={scene.data} dur={dur} />;
    case "info":
      return <InfoCard data={scene.data} dur={dur} />;
    case "org":
      return <OrgDiagram data={scene.data} dur={dur} />;
    case "process":
      return <ProcessCount data={scene.data} dur={dur} />;
    case "direction":
      return <DirectionStep data={scene.data} dur={dur} />;
  }
};

/** One full-screen MOC scene card (background + graphic + in/out transition). */
export const SceneCard: React.FC<{ scene: Scene }> = ({ scene }) => {
  const dur = scene.to - scene.from;
  return (
    <CardTransition dur={dur} in={scene.transitionIn} out={scene.transitionOut}>
      <BrandBackground variant={scene.background} globe={GLOBE[scene.kind]} />
      <Graphic scene={scene} dur={dur} />
    </CardTransition>
  );
};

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
