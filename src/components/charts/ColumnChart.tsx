import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import { ColumnHeader } from "../primitives/ColumnHeader";
import type { HeroData } from "./HeroNumber";
import { GradientText } from "../primitives/Rich";

/**
 * G05f — Column chart (light): hero total on the left, one column per breakdown item on the right.
 * True scale (gridlines every 5), parts must add up to the total. Labels: "\n" = line break.
 */
const CH = { x0: 1060, x1: 1760, base: 820, top: 330 };
const COLORS: [string, string][] = [
  [MOC.teal, "#14566B"],
  [MOC.cyanDeep, "#1AA6DA"],
  [MOC.cyan, MOC.cyanLight],
];

export const ColumnChart: React.FC<{ data: HeroData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const parts = data.breakdown;
  if (!parts) throw new Error(`ColumnChart "${data.title}" needs breakdown`);
  const sum = parts.reduce((s, b) => s + b.value, 0);
  if (sum !== data.value) throw new Error(`ColumnChart "${data.title}": ${sum} ≠ ${data.value}`);
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });

  const max = Math.ceil(Math.max(...parts.map((p) => p.value)) / 5) * 5; // 21 → 25
  const y = (v: number) => CH.base - ((CH.base - CH.top) * v) / max;
  const slot = (CH.x1 - CH.x0) / parts.length;
  const barW = 130;
  const n = e(data.valueAt, MOTION.numberCount);
  const grid = e(10, 24);

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      <div style={{ position: "absolute", left: 190, top: 230, width: 720 }}>
        <ColumnHeader title={data.title} pill={data.period} width={680} />
        <div
          style={{
            marginTop: 20,
            display: "flex",
            alignItems: "baseline",
            gap: 22,
            opacity: Math.min(1, n * 3),
            filter: n < 1 ? `blur(${(1 - n) * 10}px)` : undefined,
          }}
        >
          <GradientText style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 220, lineHeight: 1.05 }}>
            {kh(Math.round(n * data.value))}
          </GradientText>
          <span style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: 56, color: MOC.ink }}>{data.unit}</span>
        </div>
      </div>

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: max / 5 + 1 }, (_, i) => {
          const v = i * 5;
          return (
            <g key={i} opacity={grid}>
              <line
                x1={CH.x0 - 10}
                y1={y(v)}
                x2={CH.x0 - 10 + (CH.x1 - CH.x0 + 20) * grid}
                y2={y(v)}
                stroke={i === 0 ? MOC.inkSoft : MOC.track}
                strokeWidth={i === 0 ? 2 : 1.5}
                strokeDasharray={i === 0 ? undefined : "6 8"}
              />
              <text x={CH.x0 - 26} y={y(v) + 9} textAnchor="end" fontFamily={FONT.body} fontSize={24} fill={MOC.inkSoft}>
                {kh(v)}
              </text>
            </g>
          );
        })}
        <defs>
          {COLORS.map(([a, b], i) => (
            <linearGradient key={i} id={`col${i}`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor={a} />
              <stop offset="100%" stopColor={b} />
            </linearGradient>
          ))}
        </defs>
        {parts.map((p, i) => {
          const g = spring({ frame: frame - p.at, fps, config: { damping: 18, stiffness: 110 } });
          const h = (CH.base - y(p.value)) * Math.min(1, g);
          const cx = CH.x0 + slot * i + slot / 2;
          return (
            <g key={i}>
              <rect x={cx - barW / 2} y={CH.base - h} width={barW} height={h} rx={14} fill={`url(#col${i % COLORS.length})`} />
              <text
                x={cx}
                y={CH.base - h - 20}
                textAnchor="middle"
                fontFamily={FONT.headline}
                fontWeight={700}
                fontSize={64}
                fill={MOC.ink}
                opacity={e(p.at + 4, 10)}
              >
                {kh(Math.round(Math.min(1, g) * p.value))}
              </text>
            </g>
          );
        })}
      </svg>
      {parts.map((p, i) => {
        const cx = CH.x0 + slot * i + slot / 2;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx - slot / 2,
              top: CH.base + 18,
              width: slot,
              textAlign: "center",
              opacity: e(p.at, 12),
              fontFamily: FONT.body,
              fontWeight: 500,
              fontSize: 26,
              color: MOC.inkSoft,
              lineHeight: 1.5,
            }}
          >
            {p.label.split("\n").map((l, k) => (
              <div key={k} style={{ whiteSpace: "nowrap" }}>
                {l}
              </div>
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
