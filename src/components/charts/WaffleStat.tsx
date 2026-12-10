import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import { ColumnHeader } from "../primitives/ColumnHeader";
import { KhmerReveal } from "../primitives/KhmerReveal";
import { GradientText } from "../primitives/Rich";
import type { StatisticData } from "./Statistic";

/**
 * G05d — Waffle grid (Meta-style unit chart): one tile per item.
 * Tiles appear on the "total" cue, turn cyan on "done", red on "remaining".
 */
const COLS = 6;
const TILE = 112;
const GAP = 18;

export const WaffleStat: React.FC<{ data: StatisticData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { total, done, remaining, cues } = data;
  if (done.value + remaining.value !== total.value)
    throw new Error(`Waffle "${data.title}": ${done.value} + ${remaining.value} ≠ ${total.value}`);
  const pct = Math.round((done.value / total.value) * 100);
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });

  const rows = Math.ceil(total.value / COLS);
  const gridW = COLS * TILE + (COLS - 1) * GAP;
  const gridH = rows * TILE + (rows - 1) * GAP;
  const gx = 1000;
  const gy = 540 - gridH / 2;

  const legend = [
    { at: cues.total, color: MOC.track, label: total.label, value: total.value, valueColor: MOC.ink },
    { at: cues.done, color: MOC.cyan, label: done.label, value: done.value, valueColor: MOC.cyanDeep },
    { at: cues.remaining, color: MOC.red, label: remaining.label, value: remaining.value, valueColor: MOC.red },
  ];

  // ── anticipation (client 2026-12-10): while waiting for the first cue, a skeleton "loading" state
  // (ghost tiles + placeholders with a sweeping shimmer) shows that information is about to appear.
  const waiting = cues.total > 30;
  const sweep = ((frame * 16) % (gridW + 520)) - 260; // shimmer band position, px from the grid's left edge
  const shimmer = (base: string, localX: number) =>
    `linear-gradient(105deg, rgba(255,255,255,0) ${localX - 110}px, rgba(255,255,255,0.85) ${localX}px, rgba(255,255,255,0) ${localX + 110}px), ${base}`;
  const skeletonIn = waiting ? e(16, 16) : 0;
  const placeholder = (width: number, height: number, until: number, offsetX: number, radius = height / 2): React.CSSProperties => ({
    position: "absolute",
    left: 0,
    top: "50%",
    width,
    height,
    marginTop: -height / 2,
    borderRadius: radius,
    background: shimmer(MOC.cyanMist, sweep - offsetX),
    border: "1.5px solid rgba(11,143,196,0.22)",
    opacity: skeletonIn * (1 - e(until - 4, 8)),
  });

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* left: header + calculated percentage + legend */}
      <div style={{ position: "absolute", left: 190, top: 170, width: 720 }}>
        <ColumnHeader title={data.title} pill={data.period} width={720} titleSize={52} />
        <div style={{ marginTop: 18, height: 200, position: "relative" }}>
          {waiting && <div style={placeholder(380, 130, cues.done, 0, 30)} />}
          <div style={{ opacity: e(cues.done, 10) }}>
            <GradientText style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 190, lineHeight: 1.05 }}>
              {kh(Math.round(e(cues.done, 30) * pct))}%
            </GradientText>
          </div>
        </div>
        <div>
          {legend.map((l, i) => (
            <div key={i} style={{ position: "relative" }}>
              {waiting && <div style={placeholder(i === 2 ? 600 : 520 - i * 60, 22, l.at, 40 + i * 30)} />}
              <KhmerReveal at={l.at}>
                <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "6px 0" }}>
                  <span style={{ width: 22, height: 22, borderRadius: 6, background: l.color, flex: "none" }} />
                  <span style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: 32, color: MOC.inkSoft, lineHeight: 1.55 }}>
                    {l.label}
                  </span>
                  <span style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 40, color: l.valueColor, marginLeft: "auto" }}>
                    {kh(l.value)}
                  </span>
                </div>
              </KhmerReveal>
            </div>
          ))}
        </div>
      </div>

      {/* right: ghost tiles (skeleton) — ripple in diagonally, breathe, shimmer, then give way to the real tiles */}
      {waiting &&
        Array.from({ length: total.value }, (_, i) => {
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          const ghostIn = e(14 + (r + c) * 2.5, 14);
          const ghostOut = e(cues.total + i * 1.2 - 2, 8);
          const breathe = 1 + 0.025 * Math.sin((frame / 25) * Math.PI * 1.4 - (r + c) * 0.55);
          return (
            <div
              key={`g${i}`}
              style={{
                position: "absolute",
                left: gx + c * (TILE + GAP),
                top: gy + r * (TILE + GAP),
                width: TILE,
                height: TILE,
                borderRadius: 22,
                background: shimmer(MOC.cyanMist, sweep - c * (TILE + GAP) - r * 46),
                border: "1.5px solid rgba(11,143,196,0.22)",
                opacity: ghostIn * (1 - ghostOut),
                transform: `scale(${(0.85 + 0.15 * ghostIn) * breathe})`,
              }}
            />
          );
        })}

      {/* right: unit grid */}
      {Array.from({ length: total.value }, (_, i) => {
        const r = Math.floor(i / COLS);
        const c = i % COLS;
        const appear = spring({ frame: frame - cues.total - i * 1.2, fps, config: { damping: 15, stiffness: 160 } });
        const isDone = i < done.value;
        const fill = isDone ? e(cues.done + i * 1.4, 10) : e(cues.remaining + (i - done.value) * 3, 10);
        const color = isDone ? `linear-gradient(145deg, ${MOC.cyan}, ${MOC.cyanDeep})` : `linear-gradient(145deg, ${MOC.red}, #B5121A)`;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: gx + c * (TILE + GAP),
              top: gy + r * (TILE + GAP),
              width: TILE,
              height: TILE,
              borderRadius: 22,
              background: MOC.track,
              overflow: "hidden",
              opacity: Math.min(1, appear * 1.3),
              transform: `scale(${0.6 + 0.4 * appear})`,
              boxShadow: fill > 0.5 ? (isDone ? "0 10px 24px rgba(11,143,196,0.28)" : "0 10px 24px rgba(237,29,36,0.25)") : undefined,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: color,
                opacity: fill,
                transform: `scale(${0.5 + 0.5 * fill})`,
                borderRadius: 22,
              }}
            />
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: gx,
          top: gy + gridH + 26,
          width: gridW,
          textAlign: "right",
          fontFamily: FONT.body,
          fontSize: 26,
          color: MOC.inkSoft,
          opacity: e(cues.total + 20, 12),
        }}
      >
        ១ ការ៉េ = ១ អនុសាសន៍
      </div>
    </AbsoluteFill>
  );
};
