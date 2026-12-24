import React from "react";
import {
  BigNumber,
  BrandBackground,
  ColumnChart,
  DirectionStep,
  GaugeStat,
  HeroNumber,
  InfoCard,
  LogoSweep,
  OrgDiagram,
  ProcessCount,
  ProcessLine,
  ProcessSplit,
  SectionTitle,
  Statistic,
  StatusTiles,
  WaffleStat,
} from "../components";
import { SHOW_LOGO_SWEEP } from "../config/video";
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
  processsplit: { x: 1500, y: 560, r: 420 },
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
    case "processsplit":
      return <ProcessSplit data={scene.data} dur={dur} fadeOut={scene.transitionOut !== "cut"} />;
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
      return <DirectionStep data={scene.data} dur={dur} fadeOut={scene.transitionOut !== "cut" && scene.transitionOut !== "push"} />;
  }
};

/** One full-screen MOC scene card (background + graphic + in/out transition). */
export const SceneCard: React.FC<{ scene: Scene }> = ({ scene }) => {
  const dur = scene.to - scene.from;
  return (
    <>
      <CardTransition dur={dur} in={scene.transitionIn} out={scene.transitionOut}>
        <BrandBackground variant={scene.background} globe={GLOBE[scene.kind]} />
        <Graphic scene={scene} dur={dur} />
      </CardTransition>
      {/* MOC logo with light sweep — OUTSIDE the transition, so it stays fixed top-right like a watermark
          while the card rises / slides / pushes (client 2026-12-10). Emblem only on light cards (its text is white). */}
      {SHOW_LOGO_SWEEP && <LogoSweep startFrame={scene.from} emblemOnly={scene.background === "light"} />}
    </>
  );
};
