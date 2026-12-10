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

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* left: header + calculated percentage + legend */}
      <div style={{ position: "absolute", left: 190, top: 170, width: 720 }}>
        <ColumnHeader title={data.title} pill={data.period} width={720} titleSize={52} />
        <div style={{ marginTop: 18, height: 200, opacity: e(cues.done, 10) }}>
          <GradientText style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 190, lineHeight: 1.05 }}>
            {kh(Math.round(e(cues.done, 30) * pct))}%
          </GradientText>
        </div>
        <div>
          {legend.map((l, i) => (
            <KhmerReveal key={i} at={l.at}>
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
          ))}
        </div>
      </div>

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
